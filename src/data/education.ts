import type {
  EducationItem,
  CommunityMembership,
  LanguageProficiency,
} from "@/types";

export const education: EducationItem[] = [
  {
    id: "cit-be-cse",
    degree: "B.E. Computer Science and Engineering",
    institution: "Chennai Institute of Technology",
    university: "Anna University",
    period: "2025–2029",
    currentYear: "Second Year",
    cgpa: "8.71",
    location: "Chennai, Tamil Nadu, India",
    focusAreas: [
      "Artificial Intelligence & Machine Learning",
      "Computer Vision",
      "Full-Stack Software Engineering",
      "Cybersecurity",
      "Competitive Programming",
    ],
  },
];

export const communityMemberships: CommunityMembership[] = [
  {
    id: "gdg-chennai",
    organization: "Google Developer Group Chennai",
    role: "Member",
    description:
      "Active member engaging with the local developer ecosystem, technical sessions, and builder community.",
  },
  {
    id: "edc-citil",
    organization: "EDC CITIL",
    role: "Member",
    description:
      "Part of the entrepreneurship and innovation community at Chennai Institute of Technology.",
  },
  {
    id: "ncc-cit",
    organization: "National Cadet Corps (NCC), Chennai Institute of Technology",
    role: "Cadet / Member",
    description:
      "Participating in NCC discipline, teamwork, and civic-service activities alongside engineering studies.",
  },
];

export const languages: LanguageProficiency[] = [
  { language: "English", level: "Professional", levelScore: 3 },
  { language: "Tamil", level: "Native", levelScore: 4 },
  { language: "Hindi", level: "Professional", levelScore: 3 },
  { language: "Mandarin", level: "Professional", levelScore: 3 },
];
