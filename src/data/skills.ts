import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    description: "Core languages used across coursework, competitive programming, and software projects.",
    items: [
      { name: "Python", projectSlugs: ["focusguard", "kaaval", "memora", "curveguard-ai"] },
      { name: "Java" },
      { name: "C++" },
      { name: "SQL", projectSlugs: ["focusguard", "curveguard-ai"] },
      { name: "JavaScript", projectSlugs: ["focusguard", "memora", "lifegraph-ai"] },
    ],
  },
  {
    id: "ml-ai",
    index: "02",
    title: "Machine Learning / AI",
    description: "Applied modeling, vision pipelines, and LLM integration libraries.",
    items: [
      { name: "scikit-learn" },
      { name: "OpenCV", projectSlugs: ["focusguard", "kaaval", "curveguard-ai"] },
      { name: "NumPy", projectSlugs: ["memora", "curveguard-ai"] },
      { name: "Pandas" },
      { name: "LLM APIs", projectSlugs: ["lifegraph-ai"] },
      { name: "Prompt Engineering", projectSlugs: ["lifegraph-ai"] },
    ],
  },
  {
    id: "frameworks",
    index: "03",
    title: "Frameworks",
    description: "Web, API, and rapid data-application frameworks.",
    items: [
      { name: "React", projectSlugs: ["focusguard", "memora", "lifegraph-ai"] },
      { name: "FastAPI", projectSlugs: ["focusguard"] },
      { name: "Streamlit", projectSlugs: ["curveguard-ai"] },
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
      { name: "SQLite", projectSlugs: ["focusguard", "curveguard-ai"] },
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
      { name: "Supervised Learning" },
      { name: "Computer Vision Basics", projectSlugs: ["focusguard", "kaaval", "curveguard-ai"] },
      { name: "Facial Recognition", projectSlugs: ["kaaval"] },
      { name: "Model Evaluation", projectSlugs: ["curveguard-ai"] },
      { name: "Precision" },
      { name: "Recall" },
      { name: "F1 Score" },
    ],
  },
];
