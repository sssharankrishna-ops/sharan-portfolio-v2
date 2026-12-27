import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    description: "Core languages used across coursework, competitive programming, and software projects.",
    items: [
      { name: "Python", projectSlugs: ["focusguard", "kaaval", "memora", "byte2beat"] },
      { name: "Java" },
      { name: "C++" },
      { name: "SQL", projectSlugs: ["focusguard"] },
      { name: "JavaScript", projectSlugs: ["focusguard", "memora"] },
    ],
  },
  {
    id: "ml-ai",
    index: "02",
    title: "Machine Learning / AI",
    description: "Applied modeling, vision pipelines, and LLM integration libraries.",
    items: [
      { name: "scikit-learn", projectSlugs: ["byte2beat"] },
      { name: "OpenCV", projectSlugs: ["focusguard", "kaaval"] },
      { name: "NumPy", projectSlugs: ["memora", "byte2beat"] },
      { name: "Pandas", projectSlugs: ["byte2beat"] },
      { name: "LLM APIs" },
      { name: "Prompt Engineering" },
    ],
  },
  {
    id: "frameworks",
    index: "03",
    title: "Frameworks",
    description: "Web, API, and rapid data-application frameworks.",
    items: [
      { name: "React", projectSlugs: ["focusguard", "memora"] },
      { name: "FastAPI", projectSlugs: ["focusguard"] },
      { name: "Streamlit", projectSlugs: ["byte2beat"] },
    ],
  },
  {
    id: "data-tools",
    index: "04",
    title: "Data & Tools",
    description: "Databases, developer tooling, and microcontroller platforms.",
    items: [
      { name: "Jupyter" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "SQLite", projectSlugs: ["focusguard"] },
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "ESP32" },
      { name: "Arduino" },
    ],
  },
  {
    id: "concepts",
    index: "05",
    title: "Core Concepts",
    description: "Foundational machine learning, vision, and model evaluation concepts.",
    items: [
      { name: "Supervised Learning", projectSlugs: ["byte2beat"] },
      { name: "Computer Vision Basics", projectSlugs: ["focusguard", "kaaval"] },
      { name: "Facial Recognition", projectSlugs: ["kaaval"] },
      { name: "Model Evaluation", projectSlugs: ["byte2beat"] },
      { name: "Precision", projectSlugs: ["byte2beat"] },
      { name: "Recall", projectSlugs: ["byte2beat"] },
      { name: "F1 Score", projectSlugs: ["byte2beat"] },
    ],
  },
];
