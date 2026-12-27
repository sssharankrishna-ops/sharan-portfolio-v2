import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";

export interface WhatsAppConversationRecord {
  phone: string;
  welcomed: boolean;
  opportunityNotified: boolean;
  lastMessageAt: string;
  createdAt: string;
}

export interface WhatsAppHistoryMessage {
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

let cachedClient: Client | null = null;
let initialized = false;
let schemaPromise: Promise<void> | null = null;

// In-memory fallback solely for unconfigured read-only serverless previews
const memProcessedIds = new Set<string>();
const memConversations = new Map<string, WhatsAppConversationRecord>();
const memMessages = new Map<string, WhatsAppHistoryMessage[]>();

function resolveDbClient(): Client | null {
  if (initialized) return cachedClient;
  initialized = true;

  const remoteUrl = process.env.TURSO_DATABASE_URL?.trim();
  const remoteToken = process.env.TURSO_AUTH_TOKEN?.trim();

  if (remoteUrl) {
    cachedClient = createClient({
      url: remoteUrl,
      authToken: remoteToken || undefined,
    });
    return cachedClient;
  }

  if (process.env.VERCEL === "1" || process.env.VERCEL === "true") {
    cachedClient = null;
    return null;
  }

  const dataDir = path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  const dbFilePath = path.join(dataDir, "contact.db");
  cachedClient = createClient({
    url: `file:${dbFilePath.replace(/\\/g, "/")}`,
  });
  return cachedClient;
}

async function ensureWhatsAppSchema(client: Client): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      await client.execute(
        `CREATE TABLE IF NOT EXISTS whatsapp_processed_events (
          message_id TEXT PRIMARY KEY,
          sender_phone TEXT NOT NULL,
          created_at TEXT NOT NULL
        )`
      );
      await client.execute(
        `CREATE TABLE IF NOT EXISTS whatsapp_conversations (
          phone TEXT PRIMARY KEY,
          welcomed INTEGER NOT NULL DEFAULT 0,
          opportunity_notified INTEGER NOT NULL DEFAULT 0,
          last_message_at TEXT NOT NULL,
          created_at TEXT NOT NULL
        )`
      );
      await client.execute(
        `CREATE TABLE IF NOT EXISTS whatsapp_messages (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          phone TEXT NOT NULL,
          role TEXT NOT NULL,
          content TEXT NOT NULL,
          wa_message_id TEXT,
          created_at TEXT NOT NULL
        )`
      );
      await client.execute(
        `CREATE INDEX IF NOT EXISTS idx_wa_messages_phone_id
         ON whatsapp_messages (phone, id DESC)`
      );
      await client.execute(
        `CREATE TABLE IF NOT EXISTS whatsapp_notifications (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          phone TEXT NOT NULL,
          category TEXT NOT NULL,
          summary TEXT NOT NULL,
          last_message TEXT NOT NULL,
          delivered INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL
        )`
      );
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  await schemaPromise;
}

/**
 * Atomically marks a Meta webhook message ID as processed.
 * Returns `true` if this is the first time seeing it, `false` for duplicates.
 */
export async function claimWebhookEvent(
  messageId: string,
  senderPhone: string
): Promise<boolean> {
  const now = new Date().toISOString();
  const client = resolveDbClient();

  if (!client) {
    if (memProcessedIds.has(messageId)) return false;
    memProcessedIds.add(messageId);
    return true;
  }

  await ensureWhatsAppSchema(client);
  const res = await client.execute({
    sql: `INSERT OR IGNORE INTO whatsapp_processed_events (message_id, sender_phone, created_at)
          VALUES (?, ?, ?)`,
    args: [messageId, senderPhone, now],
  });

  return res.rowsAffected > 0;
}

export async function getOrCreateConversation(
  phone: string
): Promise<WhatsAppConversationRecord> {
  const now = new Date().toISOString();
  const client = resolveDbClient();

  if (!client) {
    const existing = memConversations.get(phone);
    if (existing) return existing;
    const fresh: WhatsAppConversationRecord = {
      phone,
      welcomed: false,
      opportunityNotified: false,
      lastMessageAt: now,
      createdAt: now,
    };
    memConversations.set(phone, fresh);
    return fresh;
  }

  await ensureWhatsAppSchema(client);
  await client.execute({
    sql: `INSERT OR IGNORE INTO whatsapp_conversations (phone, welcomed, opportunity_notified, last_message_at, created_at)
          VALUES (?, 0, 0, ?, ?)`,
    args: [phone, now, now],
  });

  const res = await client.execute({
    sql: `SELECT phone, welcomed, opportunity_notified, last_message_at, created_at
          FROM whatsapp_conversations WHERE phone = ?`,
    args: [phone],
  });

  const row = res.rows[0];
  return {
    phone: String(row.phone),
    welcomed: Number(row.welcomed) === 1,
    opportunityNotified: Number(row.opportunity_notified) === 1,
    lastMessageAt: String(row.last_message_at),
    createdAt: String(row.created_at),
  };
}

export async function markConversationWelcomed(phone: string): Promise<void> {
  const now = new Date().toISOString();
  const client = resolveDbClient();

  if (!client) {
    const existing = memConversations.get(phone);
    if (existing) {
      existing.welcomed = true;
      existing.lastMessageAt = now;
    }
    return;
  }

  await ensureWhatsAppSchema(client);
  await client.execute({
    sql: `UPDATE whatsapp_conversations
          SET welcomed = 1, last_message_at = ?
          WHERE phone = ?`,
    args: [now, phone],
  });
}

export async function markOpportunityNotified(phone: string): Promise<void> {
  const now = new Date().toISOString();
  const client = resolveDbClient();

  if (!client) {
    const existing = memConversations.get(phone);
    if (existing) {
      existing.opportunityNotified = true;
      existing.lastMessageAt = now;
    }
    return;
  }

  await ensureWhatsAppSchema(client);
  await client.execute({
    sql: `UPDATE whatsapp_conversations
          SET opportunity_notified = 1, last_message_at = ?
          WHERE phone = ?`,
    args: [now, phone],
  });
}

export async function appendConversationMessage(params: {
  phone: string;
  role: "user" | "assistant";
  content: string;
  waMessageId?: string | null;
}): Promise<void> {
  const now = new Date().toISOString();
  const client = resolveDbClient();

  if (!client) {
    const list = memMessages.get(params.phone) ?? [];
    list.push({ role: params.role, content: params.content, createdAt: now });
    memMessages.set(params.phone, list.slice(-24));
    const conv = memConversations.get(params.phone);
    if (conv) conv.lastMessageAt = now;
    return;
  }

  await ensureWhatsAppSchema(client);
  await client.execute({
    sql: `INSERT INTO whatsapp_messages (phone, role, content, wa_message_id, created_at)
          VALUES (?, ?, ?, ?, ?)`,
    args: [
      params.phone,
      params.role,
      params.content,
      params.waMessageId ?? null,
      now,
    ],
  });
  await client.execute({
    sql: `UPDATE whatsapp_conversations SET last_message_at = ? WHERE phone = ?`,
    args: [now, params.phone],
  });
}

export async function getRecentConversationHistory(
  phone: string,
  limit = 12
): Promise<WhatsAppHistoryMessage[]> {
  const safeLimit = Math.max(1, Math.min(30, Math.floor(limit)));
  const client = resolveDbClient();

  if (!client) {
    return (memMessages.get(phone) ?? []).slice(-safeLimit);
  }

  await ensureWhatsAppSchema(client);
  const res = await client.execute({
    sql: `SELECT role, content, created_at
          FROM whatsapp_messages
          WHERE phone = ?
          ORDER BY id DESC
          LIMIT ?`,
    args: [phone, safeLimit],
  });

  return res.rows
    .map((r) => ({
      role: String(r.role) === "assistant" ? ("assistant" as const) : ("user" as const),
      content: String(r.content),
      createdAt: String(r.created_at),
    }))
    .reverse();
}

export async function logOpportunityNotification(params: {
  phone: string;
  category: string;
  summary: string;
  lastMessage: string;
  delivered: boolean;
}): Promise<void> {
  const now = new Date().toISOString();
  const client = resolveDbClient();
  if (!client) return;

  await ensureWhatsAppSchema(client);
  await client.execute({
    sql: `INSERT INTO whatsapp_notifications (phone, category, summary, last_message, delivered, created_at)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [
      params.phone,
      params.category,
      params.summary,
      params.lastMessage,
      params.delivered ? 1 : 0,
      now,
    ],
  });
}
