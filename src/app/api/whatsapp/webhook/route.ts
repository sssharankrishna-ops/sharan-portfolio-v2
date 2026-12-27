import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  isDefaultIntroMessage,
  SHARAN_AI_WELCOME_MESSAGE,
} from "@/lib/whatsapp-config";
import {
  appendConversationMessage,
  claimWebhookEvent,
  getOrCreateConversation,
  getRecentConversationHistory,
  logOpportunityNotification,
  markConversationWelcomed,
  markOpportunityNotified,
} from "@/lib/whatsapp-db";
import {
  detectOpportunity,
  generateAssistantReply,
} from "@/lib/sharan-ai";
import {
  notifySharanOfOpportunity,
  sendWhatsAppText,
  verifyMetaSignature,
} from "@/lib/whatsapp-client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface MetaInboundMessage {
  id?: string;
  from?: string;
  type?: string;
  text?: { body?: string };
}

interface MetaWebhookPayload {
  object?: string;
  entry?: Array<{
    changes?: Array<{
      value?: {
        messages?: MetaInboundMessage[];
      };
    }>;
  }>;
}

function safeTokenEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Meta WhatsApp Cloud API webhook verification handshake.
 */
export async function GET(req: NextRequest) {
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN?.trim();
  const mode = req.nextUrl.searchParams.get("hub.mode");
  const token = req.nextUrl.searchParams.get("hub.verify_token") ?? "";
  const challenge = req.nextUrl.searchParams.get("hub.challenge") ?? "";

  if (!verifyToken) {
    return NextResponse.json(
      { ok: false, error: "WHATSAPP_VERIFY_TOKEN is not configured." },
      { status: 503 }
    );
  }

  if (mode === "subscribe" && safeTokenEquals(token, verifyToken)) {
    return new NextResponse(challenge, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }

  return NextResponse.json({ ok: false, error: "Verification failed." }, { status: 403 });
}

/**
 * Meta WhatsApp Cloud API inbound message handler.
 * - Deduplicates repeated webhook deliveries via `whatsapp_processed_events`.
 * - Recognises the portfolio's default pre-filled intro message and sends
 *   Sharan AI's welcome response ONLY ONCE per new conversation.
 * - Maintains full conversation history and answers subsequent questions using
 *   the verified portfolio knowledge base (Gemini when configured, deterministic
 *   fallback otherwise).
 * - Detects professional opportunities and notifies Sharan when configured.
 */
export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-hub-signature-256");

  if (!verifyMetaSignature(rawBody, signature)) {
    return NextResponse.json({ ok: false, error: "Invalid signature." }, { status: 401 });
  }

  let payload: MetaWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as MetaWebhookPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const messages: MetaInboundMessage[] = [];
  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      for (const msg of change.value?.messages ?? []) {
        messages.push(msg);
      }
    }
  }

  // Delivery / read status callbacks contain no inbound messages
  if (messages.length === 0) {
    return NextResponse.json({ ok: true, processed: 0, ignored: "no_messages" });
  }

  const results: Array<{
    messageId: string;
    action: "welcome" | "ai_reply" | "duplicate" | "ignored_non_text";
    outboundSent?: boolean;
    opportunityDetected?: boolean;
  }> = [];

  for (const msg of messages) {
    const messageId = msg.id?.trim();
    const senderPhone = msg.from?.replace(/\D/g, "").trim();

    if (!messageId || !senderPhone) {
      results.push({ messageId: messageId ?? "unknown", action: "ignored_non_text" });
      continue;
    }

    // Atomic idempotency guard prevents duplicate replies on Meta retries
    const claimed = await claimWebhookEvent(messageId, senderPhone);
    if (!claimed) {
      results.push({ messageId, action: "duplicate" });
      continue;
    }

    if (msg.type !== "text" || !msg.text?.body?.trim()) {
      results.push({ messageId, action: "ignored_non_text" });
      continue;
    }

    const incomingText = msg.text.body.trim();
    const conversation = await getOrCreateConversation(senderPhone);
    const isIntroTrigger = isDefaultIntroMessage(incomingText);

    // Send exact welcome response ONLY ONCE when a new conversation begins with the default message
    if (!conversation.welcomed && isIntroTrigger) {
      await markConversationWelcomed(senderPhone);
      await appendConversationMessage({
        phone: senderPhone,
        role: "user",
        content: incomingText,
        waMessageId: messageId,
      });

      const sendResult = await sendWhatsAppText(senderPhone, SHARAN_AI_WELCOME_MESSAGE);
      await appendConversationMessage({
        phone: senderPhone,
        role: "assistant",
        content: SHARAN_AI_WELCOME_MESSAGE,
      });

      results.push({
        messageId,
        action: "welcome",
        outboundSent: sendResult.sent,
        opportunityDetected: false,
      });
      continue;
    }

    // Subsequent message (or repeat default message after welcome was already sent):
    // Maintain context & let Sharan AI handle the conversation
    const history = await getRecentConversationHistory(senderPhone, 12);
    const reply = await generateAssistantReply({ incomingText, history });

    await appendConversationMessage({
      phone: senderPhone,
      role: "user",
      content: incomingText,
      waMessageId: messageId,
    });

    const sendResult = await sendWhatsAppText(senderPhone, reply);
    await appendConversationMessage({
      phone: senderPhone,
      role: "assistant",
      content: reply,
    });

    // Ensure welcome flag is set once the assistant engages
    if (!conversation.welcomed) {
      await markConversationWelcomed(senderPhone);
    }

    // Detect professional opportunities on genuine follow-up messages and notify Sharan once per conversation
    const opportunity = isIntroTrigger
      ? { detected: false, category: null, summary: "" }
      : detectOpportunity(incomingText);
    if (opportunity.detected && !conversation.opportunityNotified && opportunity.category) {
      const delivered = await notifySharanOfOpportunity({
        senderPhone,
        category: opportunity.category,
        summary: opportunity.summary,
        lastMessage: incomingText,
      });
      await logOpportunityNotification({
        phone: senderPhone,
        category: opportunity.category,
        summary: opportunity.summary,
        lastMessage: incomingText,
        delivered,
      });
      await markOpportunityNotified(senderPhone);
    }

    results.push({
      messageId,
      action: "ai_reply",
      outboundSent: sendResult.sent,
      opportunityDetected: opportunity.detected,
    });
  }

  return NextResponse.json({
    ok: true,
    processed: results.length,
    results,
  });
}
