import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";

export interface ContactSubmissionInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  userAgent?: string | null;
}

export interface StoredContactSubmission {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  userAgent: string | null;
  createdAt: string;
}

export type StorageBackend = "turso" | "local-sqlite" | "unconfigured-serverless";

let cachedClient: Client | null = null;
let cachedBackend: StorageBackend | null = null;
let schemaReadyPromise: Promise<void> | null = null;

function resolveClient(): { client: Client | null; backend: StorageBackend } {
  if (cachedBackend) {
    return { client: cachedClient, backend: cachedBackend };
  }

  const remoteUrl = process.env.TURSO_DATABASE_URL?.trim();
  const remoteToken = process.env.TURSO_AUTH_TOKEN?.trim();

  if (remoteUrl) {
    cachedClient = createClient({
      url: remoteUrl,
      authToken: remoteToken || undefined,
    });
    cachedBackend = "turso";
    return { client: cachedClient, backend: cachedBackend };
  }

  // Vercel / read-only serverless environments cannot persist local SQLite files across invocations
  if (process.env.VERCEL === "1" || process.env.VERCEL === "true") {
    cachedClient = null;
    cachedBackend = "unconfigured-serverless";
    return { client: null, backend: cachedBackend };
  }

  const dataDir = path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  const dbFilePath = path.join(dataDir, "contact.db");
  // Normalize Windows backslashes for LibSQL file: URI
  const fileUrl = `file:${dbFilePath.replace(/\\/g, "/")}`;

  cachedClient = createClient({ url: fileUrl });
  cachedBackend = "local-sqlite";
  return { client: cachedClient, backend: cachedBackend };
}

async function ensureSchema(client: Client): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = client
      .execute(
        `CREATE TABLE IF NOT EXISTS contact_submissions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          subject TEXT NOT NULL,
          message TEXT NOT NULL,
          user_agent TEXT,
          created_at TEXT NOT NULL
        )`
      )
      .then(() => undefined)
      .catch((err) => {
        schemaReadyPromise = null;
        throw err;
      });
  }
  await schemaReadyPromise;
}

export async function saveContactSubmission(
  input: ContactSubmissionInput
): Promise<{
  saved: boolean;
  id: number | null;
  backend: StorageBackend;
  createdAt: string;
}> {
  const createdAt = new Date().toISOString();
  const { client, backend } = resolveClient();

  if (!client) {
    return { saved: false, id: null, backend, createdAt };
  }

  await ensureSchema(client);

  const result = await client.execute({
    sql: `INSERT INTO contact_submissions (name, email, subject, message, user_agent, created_at)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [
      input.name,
      input.email,
      input.subject,
      input.message,
      input.userAgent ?? null,
      createdAt,
    ],
  });

  const numericId =
    typeof result.lastInsertRowid === "bigint"
      ? Number(result.lastInsertRowid)
      : typeof result.lastInsertRowid === "number"
        ? result.lastInsertRowid
        : null;

  return { saved: true, id: numericId, backend, createdAt };
}

export async function listContactSubmissions(
  limit = 100
): Promise<{ backend: StorageBackend; rows: StoredContactSubmission[] }> {
  const { client, backend } = resolveClient();
  if (!client) {
    return { backend, rows: [] };
  }

  await ensureSchema(client);

  const safeLimit = Math.max(1, Math.min(250, Math.floor(limit)));
  const result = await client.execute({
    sql: `SELECT id, name, email, subject, message, user_agent, created_at
          FROM contact_submissions
          ORDER BY id DESC
          LIMIT ?`,
    args: [safeLimit],
  });

  const rows: StoredContactSubmission[] = result.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    subject: String(r.subject),
    message: String(r.message),
    userAgent: r.user_agent == null ? null : String(r.user_agent),
    createdAt: String(r.created_at),
  }));

  return { backend, rows };
}
