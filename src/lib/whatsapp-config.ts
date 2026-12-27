import { whatsappConfig } from "@/data/social";

/**
 * Exact default introductory message sent by every visitor clicking the
 * portfolio's WhatsApp button (single source of truth in src/data/social.ts).
 */
export const DEFAULT_INTRO_MESSAGE = whatsappConfig.message;

/**
 * Exact automatic welcome response sent ONCE when a new conversation begins
 * with the portfolio's default introductory message.
 */
export const SHARAN_AI_WELCOME_MESSAGE = `Hi! 👋 Thanks for visiting Sharan's portfolio and reaching out.

I'm Sharan's AI assistant. I'm here to help you learn more about Sharan's technical background, projects and collaboration opportunities.

What would you like to discuss?

1. Internship or job opportunities
2. Project collaboration
3. Hackathons and competitions
4. Technical skills and projects
5. Other professional enquiries

Feel free to type your question directly. I'll help you with the details!`;

function normalizeForMatch(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u2018\u2019\u201C\u201D]/g, "'")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const NORMALIZED_INTRO = normalizeForMatch(DEFAULT_INTRO_MESSAGE);

/**
 * Recognises the portfolio's default pre-filled message even with minor
 * whitespace, line-break, casing, or punctuation differences.
 */
export function isDefaultIntroMessage(text: string): boolean {
  const normalized = normalizeForMatch(text);
  if (!normalized) return false;
  return normalized === NORMALIZED_INTRO;
}
