import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { experiences } from "@/data/experience";
import { codingProfile } from "@/data/coding";
import { skillCategories } from "@/data/skills";
import { certifications } from "@/data/certifications";
import { communityMemberships, education, languages } from "@/data/education";
import type { WhatsAppHistoryMessage } from "@/lib/whatsapp-db";

export type OpportunityCategory =
  | "internship_or_job"
  | "collaboration"
  | "hackathon"
  | "general_business"
  | null;

export interface OpportunitySignal {
  detected: boolean;
  category: OpportunityCategory;
  summary: string;
}

/**
 * Builds Sharan AI's verified knowledge base directly from the portfolio's
 * centralized typed data modules (single source of truth, zero stale stats).
 */
export function buildVerifiedKnowledgeBase(): string {
  const edu = education[0];
  const projectLines = projects
    .map(
      (p) =>
        `- ${p.title} (${p.subtitle}) [${p.status}]: ${p.summary} Tech: ${p.technologies.join(", ")}.` +
        (p.repositoryUrl ? ` Repo: ${p.repositoryUrl}` : "")
    )
    .join("\n");

  const experienceLines = experiences
    .map(
      (e) =>
        `- ${e.role} at ${e.company} (${e.duration}, ${e.location}): ${e.highlights.join(" ")}`
    )
    .join("\n");

  const achievementLines = achievements
    .map(
      (a) =>
        `- ${a.title}: ${a.position}${a.prize ? ` (${a.prize})` : ""}${a.year ? `, ${a.year}` : ""} — ${a.description}`
    )
    .join("\n");

  const skillLines = skillCategories
    .map((c) => `- ${c.title}: ${c.items.map((i) => i.name).join(", ")}`)
    .join("\n");

  const certLines = certifications
    .map((c) => `- ${c.title} — ${c.issuer} (${c.year})`)
    .join("\n");

  const memberLines = communityMemberships
    .map((m) => `- ${m.organization} (${m.role})`)
    .join("\n");

  const langLines = languages
    .map((l) => `${l.language} (${l.level})`)
    .join(", ");

  return [
    `NAME: ${profile.shortName}`,
    `LOCATION: ${profile.location}`,
    `EMAIL: ${profile.email}`,
    `GITHUB: ${profile.github}`,
    `LINKEDIN: ${profile.linkedin}`,
    `EDUCATION: ${edu.degree}, ${edu.institution} (${edu.university}), ${edu.period}, ${edu.currentYear}, CGPA: ${edu.cgpa}`,
    `POSITIONING: ${profile.positioningStatement}`,
    `EXPERIENCE:\n${experienceLines}`,
    `PROJECTS:\n${projectLines}`,
    `ACHIEVEMENTS (2× State Hackathon Winner):\n${achievementLines}`,
    `COMPETITIVE PROGRAMMING: LeetCode — ${codingProfile.problemsSolved} problems solved, ${codingProfile.contestRating} contest rating.`,
    `TECHNICAL SKILLS:\n${skillLines}`,
    `CERTIFICATIONS:\n${certLines}`,
    `COMMUNITY MEMBERSHIPS:\n${memberLines}`,
    `LANGUAGES: ${langLines}`,
  ].join("\n\n");
}

const SYSTEM_PROMPT = `You are Sharan AI, the concise, professional, honest WhatsApp assistant for Sharan Krishna S S.

Rules:
- Answer strictly using the VERIFIED PORTFOLIO KNOWLEDGE BASE below.
- Never fabricate skills, metrics, dates, links, job titles, or older LeetCode figures. (Use ONLY 600 problems solved and 1802 contest rating.)
- Do not repeat the full initial welcome menu again — the visitor already received it.
- Keep WhatsApp replies crisp, warm, readable, and under 160 words unless the user explicitly asks for full detail.
- When a visitor mentions an internship, job, hiring, paid project, collaboration, or hackathon team, acknowledge it enthusiastically, ask one concise clarifying question (role/timeline/details), and let them know Sharan will be notified and follow up personally.

VERIFIED PORTFOLIO KNOWLEDGE BASE:
${buildVerifiedKnowledgeBase()}`;

/**
 * Identifies high-intent professional opportunities so Sharan can be alerted.
 */
export function detectOpportunity(text: string): OpportunitySignal {
  const lower = text.trim().toLowerCase();

  if (
    lower === "1" ||
    /\b(intern|internship|job|hiring|hire|role|opening|position|recruiter|full[- ]?time|placement|interview|offer|resume)\b/.test(
      lower
    )
  ) {
    return {
      detected: true,
      category: "internship_or_job",
      summary: "Visitor inquired about an internship or job opportunity.",
    };
  }

  if (
    lower === "2" ||
    /\b(collaborat|project together|build together|partner|freelance|startup|co[- ]?founder|contribute)\b/.test(
      lower
    )
  ) {
    return {
      detected: true,
      category: "collaboration",
      summary: "Visitor inquired about project collaboration.",
    };
  }

  if (
    lower === "3" ||
    /\b(hackathon|competition|team up|judge|contest|sih|kaaval)\b/.test(lower)
  ) {
    return {
      detected: true,
      category: "hackathon",
      summary: "Visitor reached out regarding a hackathon or competition.",
    };
  }

  if (
    /\b(speak|talk|call|meeting|schedule|commission|contract|consulting|proposal|opportunity)\b/.test(
      lower
    )
  ) {
    return {
      detected: true,
      category: "general_business",
      summary: "Visitor expressed a professional inquiry or request to meet.",
    };
  }

  return { detected: false, category: null, summary: "" };
}

/**
 * Deterministic fallback responder grounded in verified portfolio data.
 * Used when GEMINI_API_KEY is unset or if the upstream LLM request fails.
 */
function buildDeterministicReply(text: string): string {
  const trimmed = text.trim();
  const lower = trimmed.toLowerCase();

  if (trimmed === "1" || /\b(intern|internship|job|hiring|hire|role|recruiter)\b/.test(lower)) {
    return `Great to hear from you! Sharan is a second-year B.E. CSE student at Chennai Institute of Technology (CGPA ${education[0].cgpa}, graduating 2029) and interned at YsecIT Softwares India Private Limited (May–July 2026, Bangalore).

He is interested in AI/ML, Software Engineering, Full-Stack, and Computer Vision roles. Could you share the role details, timeline, or organization? I'll make sure Sharan is notified and follows up personally.`;
  }

  if (trimmed === "2" || /\b(collaborat|partner|freelance|build together)\b/.test(lower)) {
    return `Sharan enjoys collaborating on applied AI, computer vision, full-stack, and research-oriented builds (like FocusGuard, KAAVAL, MEMORA, LIFEGRAPH AI, and CurveGuard AI).

What are you planning to build, and what role or timeline do you have in mind? I'll flag this for Sharan so he can reply directly.`;
  }

  if (trimmed === "3" || /\b(hackathon|competition|prize|award|naidu|citcos)\b/.test(lower)) {
    return `Sharan is a 2× State Hackathon Winner:
• Next G.D. Naidu Challenge 2026 — 4th Place (₹50,000 prize)
• KAAVAL Hackathon 2026 — State Winner (Track 2)
• CITCOS Hackathon — 3rd Prize
• KAAVAL Hackathon — 7th Place (Track 1)

He also solves algorithmic problems actively on LeetCode (${codingProfile.problemsSolved} solved, ${codingProfile.contestRating} contest rating). Are you reaching out about an upcoming hackathon or judging inquiry?`;
  }

  if (trimmed === "4" || /\b(skill|stack|tech|project|focusguard|kaaval|memora|lifegraph|curveguard)\b/.test(lower)) {
    return `Here is a quick snapshot of Sharan's core stack & featured builds:

• Languages: Python, Java, C++, SQL, JavaScript
• AI/ML & Frameworks: scikit-learn, OpenCV, NumPy, Pandas, LLM APIs, React, FastAPI, Streamlit
• Featured Projects:
  - FocusGuard (Real-time driver safety CV + FastAPI/WS + React)
  - KAAVAL (AI forensic intelligence, State Winner Track 2)
  - MEMORA (Interactive fast-weight associative memory lab)
  - LIFEGRAPH AI (Household financial dependency & Gemini API platform)
  - CurveGuard AI (Blind-curve collision intelligence research prototype)

Which project or skill would you like deeper details on?`;
  }

  if (trimmed === "5" || /\b(contact|email|linkedin|github|resume|other)\b/.test(lower)) {
    return `Of course! Here are Sharan's verified links:
• Email: ${profile.email}
• LinkedIn: ${profile.linkedin}
• GitHub: ${profile.github}

Feel free to share what you'd like to discuss here and I'll pass the details along to Sharan.`;
  }

  if (/\b(leetcode|dsa|coding|rating|cp)\b/.test(lower)) {
    return `On LeetCode, Sharan has solved ${codingProfile.problemsSolved} problems with a contest rating of ${codingProfile.contestRating}.`;
  }

  if (/\b(education|college|cgpa|university|degree|year)\b/.test(lower)) {
    const edu = education[0];
    return `Sharan is pursuing ${edu.degree} at ${edu.institution} (${edu.university}, ${edu.period}). He is currently in his ${edu.currentYear} with a CGPA of ${edu.cgpa}.`;
  }

  if (/\b(cert|certificate|cisco|tata|scaler|guvi)\b/.test(lower)) {
    return `Sharan holds 6 verified 2025 certifications:\n${certifications
      .map((c) => `• ${c.title} (${c.issuer})`)
      .join("\n")}`;
  }

  if (/\b(language|speak|tamil|hindi|mandarin|english)\b/.test(lower)) {
    return `Sharan's languages: ${languages.map((l) => `${l.language} (${l.level})`).join(", ")}.`;
  }

  if (/\b(experience|ysecit|company|work)\b/.test(lower)) {
    const exp = experiences[0];
    return `Experience: ${exp.role} at ${exp.company} (${exp.duration}, ${exp.location}). ${exp.highlights.join(" ")}`;
  }

  return `Thanks for sharing that! I can help with details on Sharan's:
1. Internship or job opportunities
2. Project collaboration
3. Hackathons & achievements (2× State Winner)
4. Technical skills & projects (FocusGuard, KAAVAL, MEMORA, LIFEGRAPH AI, CurveGuard AI)
5. Direct contact details (${profile.email})

Could you share a bit more about what you'd like to know or discuss?`;
}

/**
 * Generates a context-aware Sharan AI reply using Gemini (when configured)
 * with an automatic grounded deterministic fallback.
 */
export async function generateAssistantReply(params: {
  incomingText: string;
  history: WhatsAppHistoryMessage[];
}): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return buildDeterministicReply(params.incomingText);
  }

  const contents = [
    ...params.history.slice(-10).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    {
      role: "user",
      parts: [{ text: params.incomingText }],
    },
  ];

  try {
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 320,
        },
      }),
    });

    if (!res.ok) {
      return buildDeterministicReply(params.incomingText);
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? "")
      .join("")
      .trim();

    return text || buildDeterministicReply(params.incomingText);
  } catch {
    return buildDeterministicReply(params.incomingText);
  }
}
