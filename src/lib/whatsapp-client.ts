import crypto from "node:crypto";

const GRAPH_API_VERSION = "v21.0";

export function verifyMetaSignature(
  rawBody: string,
  signatureHeader: string | null
): boolean {
  const appSecret = process.env.WHATSAPP_APP_SECRET?.trim();
  // Skip signature verification only when app secret is not configured (e.g. local tests)
  if (!appSecret) return true;
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) return false;

  const expected =
    "sha256=" +
    crypto.createHmac("sha256", appSecret).update(rawBody, "utf8").digest("hex");

  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signatureHeader, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function sendWhatsAppText(
  to: string,
  body: string
): Promise<{ sent: boolean; reason?: string }> {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();

  if (!accessToken || !phoneNumberId) {
    return {
      sent: false,
      reason: "WHATSAPP_ACCESS_TOKEN or WHATSAPP_PHONE_NUMBER_ID not configured",
    };
  }

  const endpoint = `https://graph.facebook.com/${GRAPH_API_VERSION}/${encodeURIComponent(
    phoneNumberId
  )}/messages`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { preview_url: false, body },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("[whatsapp-client] Send failed:", res.status, errText);
      return { sent: false, reason: `HTTP ${res.status}` };
    }

    return { sent: true };
  } catch (err) {
    console.error("[whatsapp-client] Network error sending message:", err);
    return { sent: false, reason: "network_error" };
  }
}

export async function notifySharanOfOpportunity(params: {
  senderPhone: string;
  category: string;
  summary: string;
  lastMessage: string;
}): Promise<boolean> {
  const alertText = [
    `[Sharan AI · Opportunity Alert]`,
    `Category: ${params.category}`,
    `From: +${params.senderPhone}`,
    `Summary: ${params.summary}`,
    `Message: "${params.lastMessage.slice(0, 400)}"`,
  ].join("\n");

  let delivered = false;

  // Optional webhook notification (Slack / Discord / Zapier / custom relay)
  const notifyWebhook = process.env.SHARAN_NOTIFY_WEBHOOK_URL?.trim();
  if (notifyWebhook) {
    try {
      const res = await fetch(notifyWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: alertText, ...params }),
      });
      if (res.ok) delivered = true;
    } catch (err) {
      console.error("[whatsapp-client] Opportunity webhook failed:", err);
    }
  }

  // Optional direct WhatsApp alert to Sharan
  const notifyNumber = process.env.SHARAN_NOTIFY_WHATSAPP_NUMBER
    ?.replace(/\D/g, "")
    .trim();
  if (notifyNumber && notifyNumber !== params.senderPhone.replace(/\D/g, "")) {
    const waRes = await sendWhatsAppText(notifyNumber, alertText);
    if (waRes.sent) delivered = true;
  }

  return delivered;
}
