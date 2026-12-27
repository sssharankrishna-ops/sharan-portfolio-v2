import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  listContactSubmissions,
  saveContactSubmission,
} from "@/lib/contact-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort in-memory rate limit (6 submissions / 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = rateBuckets.get(ip) ?? [];
  const active = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (active.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, active);
    return true;
  }
  active.push(now);
  rateBuckets.set(ip, active);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "local";
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}

function constantTimeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  let payload: Record<string, unknown>;
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam trap — silently succeed without storing
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      saved: false,
      id: null,
      backend: "filtered",
    });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions recently. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const name = stripHeaderControls(typeof payload.name === "string" ? payload.name : "");
  const email = stripHeaderControls(typeof payload.email === "string" ? payload.email : "");
  const subject = stripHeaderControls(
    typeof payload.subject === "string" ? payload.subject : ""
  );
  const message =
    typeof payload.message === "string" ? payload.message.replace(/\r\n/g, "\n").trim() : "";

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Please enter your name (2–120 characters).";
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 180) {
    fieldErrors.subject = "Please add a short subject (3–180 characters).";
  }
  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = "Message should be between 10 and 4,000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Validation failed.", fieldErrors },
      { status: 400 }
    );
  }

  try {
    const userAgent = req.headers.get("user-agent")?.slice(0, 280) ?? null;
    const savedResult = await saveContactSubmission({
      name,
      email,
      subject,
      message,
      userAgent,
    });

    return NextResponse.json(
      {
        ok: true,
        saved: savedResult.saved,
        id: savedResult.id,
        backend: savedResult.backend,
        createdAt: savedResult.createdAt,
      },
      { status: savedResult.saved ? 201 : 200 }
    );
  } catch (err) {
    console.error("[api/contact] Failed to persist contact submission:", err);
    return NextResponse.json(
      {
        ok: false,
        saved: false,
        error: "Database temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const configuredToken = process.env.CONTACT_ADMIN_TOKEN?.trim();
  if (!configuredToken) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Reading stored inquiries is disabled until CONTACT_ADMIN_TOKEN is configured.",
      },
      { status: 403 }
    );
  }

  const authHeader = req.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";

  if (!token || !constantTimeEquals(token, configuredToken)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const limitParam = Number(req.nextUrl.searchParams.get("limit") ?? "100");
    const result = await listContactSubmissions(Number.isFinite(limitParam) ? limitParam : 100);
    return NextResponse.json({
      ok: true,
      backend: result.backend,
      count: result.rows.length,
      submissions: result.rows,
    });
  } catch (err) {
    console.error("[api/contact] Failed to read contact submissions:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to read submissions." },
      { status: 500 }
    );
  }
}
