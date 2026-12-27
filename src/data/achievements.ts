import type { AchievementItem } from "@/types";

export const achievementHeadline = {
  multiplier: 2,
  label: "× State Hackathon Winner",
  subtext:
    "Recognised across competitive engineering hackathons spanning applied AI, forensic computer vision, and full-stack software systems.",
};

export const achievements: AchievementItem[] = [
  {
    id: "gd-naidu-2026",
    title: "Next G.D. Naidu Challenge 2026",
    organization: "State-Level Engineering Challenge",
    position: "4th Place",
    prize: "₹50,000 Prize",
    year: "2026",
    tier: "featured",
    description:
      "Secured 4th place and a ₹50,000 cash prize competing in the Next G.D. Naidu Challenge 2026.",
  },
  {
    id: "kaaval-2026-track2",
    title: "KAAVAL Hackathon 2026",
    organization: "State Hackathon Achievement",
    position: "State Winner — Track 2",
    track: "Track 2",
    year: "2026",
    tier: "featured",
    description:
      "Recognised in Track 2 of KAAVAL Hackathon 2026 with a state-level hackathon achievement.",
  },
  {
    id: "citcos-hackathon",
    title: "CITCOS Hackathon",
    organization: "Chennai Institute of Technology",
    position: "3rd Prize",
    tier: "major",
    description:
      "Earned 3rd Prize for engineering a rapid prototype under competitive hackathon constraints.",
  },
  {
    id: "kaaval-track1",
    title: "KAAVAL Hackathon",
    organization: "Law-Enforcement & AI Innovation Track",
    position: "7th Place — Track 1",
    track: "Track 1",
    tier: "recognition",
    description:
      "Placed 7th in Track 1 of the KAAVAL Hackathon.",
  },
];
