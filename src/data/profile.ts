import type { ProfileData, NavItem } from "@/types";

export const profile: ProfileData = {
  name: "SHARAN KRISHNA S S",
  shortName: "Sharan Krishna S S",
  monogram: "SK.",
  headline: ["Engineering Intelligence.", "Building What's Next."],
  heroSubheading:
    "I'm a Computer Science Engineering student passionate about AI/ML, software engineering and cybersecurity. I enjoy transforming complex problems into intelligent, practical solutions.",
  positioningStatement:
    "A Computer Science and Engineering undergraduate, 2× State Hackathon Winner, and aspiring software and AI engineer passionate about building impactful technology solutions, solving complex problems and applying algorithms, AI and software development to real-world challenges.",
  coreMotto: "I don't just explore technology. I build with it.",
  roles: ["AI/ML DEVELOPER", "SOFTWARE DEVELOPER", "FULL-STACK DEVELOPER"],
  location: "Chennai, Tamil Nadu, India",
  shortLocation: "CHENNAI, INDIA.",
  email: "sssharankrishna@gmail.com",
  github: "https://github.com/sssharankrishna-ops",
  linkedin: "https://linkedin.com/in/sharankrishnass",
  resumePath: "/resume/Sharan_Krishna_Resume.pdf",
  // Set to true after placing Sharan_Krishna_Resume.pdf into public/resume/
  resumeAvailable: false,
  siteUrl: "https://sharan-portfolio-v2.vercel.app",
  seoTitle: "Sharan Krishna S S | AI/ML Developer & Software Engineer",
  seoDescription:
    "Portfolio of Sharan Krishna S S, Computer Science Engineering student at Chennai Institute of Technology, exploring artificial intelligence, machine learning, software engineering, computer vision and cybersecurity.",
  academicSnapshot: {
    degree: "B.E. Computer Science and Engineering",
    institution: "Chennai Institute of Technology",
    university: "Anna University",
    period: "2025–2029",
    year: "Second Year",
    cgpa: "8.71",
  },
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];
