import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MAX_MAILTO_LENGTH = 1900;

export interface MailtoResult {
  url: string;
  bodyTruncated: boolean;
}

/**
 * Formats an RFC 6068 compliant mailto URL using percent-encoding (%20 for spaces,
 * %0D%0A for CRLF line endings) instead of URLSearchParams (+ encoding), which many
 * desktop and mobile email clients render literally as "+" characters.
 */
export function buildMailtoUrl(params: {
  to: string;
  subject?: string;
  body?: string;
}): MailtoResult {
  const parts: string[] = [];
  let bodyTruncated = false;

  const cleanTo = params.to.replace(/[\r\n]/g, "").trim();
  const base = `mailto:${cleanTo}`;

  if (params.subject) {
    const cleanSubject = params.subject.replace(/[\r\n]+/g, " ").trim();
    parts.push(`subject=${encodeURIComponent(cleanSubject)}`);
  }

  const prefix = parts.length > 0 ? `${base}?${parts.join("&")}&` : `${base}?`;
  if (!params.body) {
    return {
      url: parts.length > 0 ? `${base}?${parts.join("&")}` : base,
      bodyTruncated: false,
    };
  }

  const normalizedBody = params.body.replace(/\r?\n/g, "\r\n").trim();
  const encodedBody = encodeURIComponent(normalizedBody);
  const fullUrl = `${prefix}body=${encodedBody}`;

  if (fullUrl.length <= MAX_MAILTO_LENGTH) {
    return { url: fullUrl, bodyTruncated: false };
  }

  // Safely truncate raw text so percent-encoded sequences are never split mid-byte
  bodyTruncated = true;
  const suffixText = "\r\n\r\n[Message shortened for email draft — full text saved]";
  const budget = Math.max(80, MAX_MAILTO_LENGTH - prefix.length - encodeURIComponent(suffixText).length);
  let slice = normalizedBody;
  while (slice.length > 0 && encodeURIComponent(slice).length > budget) {
    slice = slice.slice(0, Math.floor(slice.length * 0.85));
  }
  const safeBody = `${slice.trimEnd()}${suffixText}`;
  return {
    url: `${prefix}body=${encodeURIComponent(safeBody)}`,
    bodyTruncated,
  };
}

export function formatMailtoUrl(params: {
  to: string;
  subject?: string;
  body?: string;
}): string {
  return buildMailtoUrl(params).url;
}

export type EmailProvider = "gmail" | "outlook" | "default";

export interface EmailComposeLinks {
  detectedProvider: EmailProvider;
  gmailUrl: string;
  outlookUrl: string;
  mailtoUrl: string;
  bodyTruncated: boolean;
}

export function detectEmailProvider(senderEmail: string): EmailProvider {
  const domain = senderEmail.trim().toLowerCase().split("@")[1] ?? "";
  if (domain === "gmail.com" || domain === "googlemail.com") {
    return "gmail";
  }
  if (
    domain.startsWith("hotmail.") ||
    domain.startsWith("outlook.") ||
    domain.startsWith("live.") ||
    domain === "msn.com"
  ) {
    return "outlook";
  }
  return "default";
}

export function buildEmailComposeUrls(params: {
  to: string;
  subject: string;
  body: string;
  senderEmail: string;
}): EmailComposeLinks {
  const cleanTo = params.to.replace(/[\r\n]/g, "").trim();
  const cleanSubject = params.subject.replace(/[\r\n]+/g, " ").trim();
  const normalizedBody = params.body.replace(/\r?\n/g, "\r\n").trim();

  const { url: mailtoUrl, bodyTruncated } = buildMailtoUrl({
    to: cleanTo,
    subject: cleanSubject,
    body: normalizedBody,
  });

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    cleanTo
  )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(normalizedBody)}`;

  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    cleanTo
  )}&subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(normalizedBody)}`;

  return {
    detectedProvider: detectEmailProvider(params.senderEmail),
    gmailUrl,
    outlookUrl,
    mailtoUrl,
    bodyTruncated,
  };
}
