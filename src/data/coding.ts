import type { CodingProfileData } from "@/types";

/**
 * Latest user-confirmed competitive programming statistics.
 * Update values here whenever your LeetCode metrics change.
 */
export const codingProfile: CodingProfileData = {
  platform: "LeetCode",
  handle: undefined, // Add your verified LeetCode handle here
  profileUrl: undefined, // Add your verified LeetCode profile URL (e.g. https://leetcode.com/u/<handle>/)
  profileNote:
    "Add your verified LeetCode profile URL in src/data/coding.ts to enable the direct profile link.",
  problemsSolved: 600,
  contestRating: 1802,
  lastUpdatedNote: "User-confirmed statistics",
  focusAreas: [
    {
      name: "Algorithms & Data Structures",
      description:
        "Consistent problem-solving across core data structures, recursion, dynamic programming, and graph traversal.",
    },
    {
      name: "Timed Contest Execution",
      description:
        "Regular participation in rated contests focused on analytical speed, edge-case discipline, and clean implementation.",
    },
    {
      name: "Engineering Translation",
      description:
        "Applying algorithmic thinking directly to search pipelines, computer-vision workflows, and backend systems.",
    },
  ],
};
