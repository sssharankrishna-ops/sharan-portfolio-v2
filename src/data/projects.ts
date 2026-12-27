import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "focusguard",
    slug: "focusguard",
    index: "01",
    title: "FOCUSGUARD",
    subtitle: "Real-Time Driver Safety System",
    category: "Computer Vision / AI Safety",
    status: "Implemented",
    statusNote:
      "Verified full-stack computer-vision prototype with FastAPI/WebSocket backend, SQLite logging, and React dashboard.",
    summary:
      "Built a computer-vision system that uses a phone camera or webcam to detect drowsiness, distraction, yawning, head movement and phone use.",
    problemStatement:
      "Driver fatigue, momentary distraction, and phone usage significantly elevate road safety risks, yet dedicated in-cabin monitoring hardware is often inaccessible outside newer vehicles.",
    solution:
      "Engineered a real-time monitoring pipeline using standard phone or laptop webcams, paired with progressive alerting, WebSocket event streaming, persistent SQLite incident logs, and a responsive React monitoring dashboard.",
    contribution:
      "Designed and implemented the computer-vision detection pipeline, progressive alert logic, FastAPI/WebSocket backend service, SQLite incident storage, and React monitoring interface.",
    technologies: ["Python", "OpenCV", "FastAPI", "React", "WebSocket", "SQLite"],
    features: [
      "Real-time webcam or phone-camera input stream",
      "Drowsiness, yawning, distraction, head movement, and phone-use detection",
      "Progressive multi-stage safety alerts",
      "FastAPI and WebSocket backend for low-latency event streaming",
      "SQLite incident logging for session history",
      "React monitoring dashboard",
    ],
    implementedScope: [
      "OpenCV vision pipeline for drowsiness, yawning, distraction, head movement, and phone use",
      "Progressive alert mechanism",
      "FastAPI / WebSocket backend",
      "SQLite incident logging",
      "React dashboard",
    ],
    repositoryUrl: "https://github.com/sssharankrishna-ops/FocusGuard",
    demoUrl: undefined,
    images: [],
    visualTheme: "focusguard",
    highlights: [
      { label: "PIPELINE", value: "CV + WS" },
      { label: "STORAGE", value: "SQLite" },
      { label: "SIGNALS", value: "5 Cues" },
    ],
  },
  {
    id: "kaaval",
    slug: "kaaval",
    index: "02",
    title: "KAAVAL",
    subtitle: "AI Forensic Intelligence (State Winner, Track 2)",
    category: "AI / Computer Vision / Forensic Intelligence",
    status: "Concept & Pipeline",
    statusNote:
      "State Winner (Track 2, KAAVAL Hackathon 2026) — combines a law-enforcement forensic concept with an implemented FAISS-powered identity search pipeline.",
    summary:
      "Designed a law-enforcement concept combining facial image reconstruction for degraded images, StyleGAN-based age progression and deep facial embeddings for identity matching.",
    problemStatement:
      "Investigators working with missing-person cases or degraded CCTV imagery often face low-resolution frames, aging gaps, and slow manual review across large video repositories.",
    solution:
      "Conceptualised an end-to-end forensic intelligence architecture integrating facial reconstruction, StyleGAN-based age progression, and deep facial embeddings, accompanied by a FAISS-powered search pipeline to locate persons of interest in CCTV footage.",
    contribution:
      "Designed the forensic system concept and built the FAISS-powered embedding search pipeline for matching persons of interest across CCTV frames.",
    technologies: ["Python", "Computer Vision", "StyleGAN", "FAISS"],
    features: [
      "Law-enforcement concept for degraded facial image reconstruction",
      "StyleGAN-based age progression design",
      "Deep facial embeddings for identity matching",
      "FAISS-powered vector search pipeline across CCTV footage",
    ],
    implementedScope: [
      "FAISS-powered vector search pipeline for locating persons of interest in CCTV footage",
      "System architecture design combining reconstruction, age progression, and facial embeddings",
    ],
    conceptualScope: [
      "Full production law-enforcement deployment",
      "Degraded facial image reconstruction and StyleGAN age-progression stages presented as designed forensic concept components",
    ],
    repositoryUrl: "https://github.com/sssharankrishna-ops/Kaaval-Hackathon",
    demoUrl: undefined,
    images: [],
    visualTheme: "kaaval",
    highlights: [
      { label: "INDEXING", value: "FAISS" },
      { label: "MODELING", value: "StyleGAN" },
      { label: "DOMAIN", value: "Forensics" },
    ],
  },
  {
    id: "memora",
    slug: "memora",
    index: "03",
    title: "MEMORA",
    subtitle: "Interactive Associative Memory Lab",
    category: "AI Research / Interactive Simulation",
    status: "Research Lab",
    statusNote:
      "Interactive laboratory exploring fast-weight associative memory, interference, and test-time adaptation concepts linked to BDH and BDH-CQ.",
    summary:
      "Built an interactive lab demonstrating fast-weight associative memory and test-time adaptation without retraining base model parameters.",
    problemStatement:
      "Modern neural memory research—such as fast weights, test-time adaptation, and interference-driven forgetting—is difficult to build intuition for from equations alone.",
    solution:
      "Created a visual, interactive laboratory allowing learners to store and query associations, observe how fast weights adapt at test time, measure interference between conflicting memories, and connect those dynamics to BDH and BDH-CQ.",
    contribution:
      "Built the interactive experimentation experience illustrating association storage, content-addressed retrieval, memory interference, and connections to BDH and BDH-CQ.",
    technologies: ["Python", "React", "TypeScript"],
    features: [
      "Fast-weight associative memory storage and retrieval",
      "Test-time adaptation without retraining base parameters",
      "Live visualization of memory interference and forgetting",
      "Conceptual connection to BDH and BDH-CQ architectures",
    ],
    implementedScope: [
      "Interactive browser lab for storing, querying, and updating associations",
      "Visualisation of interference and forgetting dynamics",
      "Educational connection to BDH and BDH-CQ",
    ],
    repositoryUrl: "https://github.com/sssharankrishna-ops/Memory-wires-",
    repositoryNote: "Prototype repository linked (Memory-wires-).",
    demoUrl: undefined,
    images: [],
    visualTheme: "memora",
    highlights: [
      { label: "ADAPTATION", value: "Test-Time" },
      { label: "MECHANISM", value: "Fast Weights" },
      { label: "REFERENCE", value: "BDH / CQ" },
    ],
  },
  {
    id: "lifegraph-ai",
    slug: "lifegraph-ai",
    index: "04",
    title: "LIFEGRAPH AI",
    subtitle: "Household Financial Dependency & Protection Intelligence",
    category: "Full-Stack AI / FinTech Intelligence",
    status: "Implemented",
    statusNote:
      "Full-stack React, Express, Firebase Firestore, and server-side Gemini API platform with deterministic gap simulation and DPDP-aligned consent architecture.",
    summary:
      "Built a household financial dependency intelligence platform combining FamilyGraph modeling, insurance protection gap analysis, disruption scenario simulation, and grounded AI advisor reporting.",
    problemStatement:
      "Families often hold disconnected income sources, loans, goals, and insurance policies without a clear view of how household members financially depend on one another or where protection gaps emerge under disruption scenarios.",
    solution:
      "Engineered a role-based platform modeling households as directed dependency graphs (FamilyGraph) paired with CoverMap policy tracking, deterministic LifeSim/GapEngine scenario simulations, versioned Protection Resilience Scores (0–100), and server-side Gemini API explanations grounded in computed outputs.",
    contribution:
      "Architected the full-stack application using React 19, TypeScript, Express, Firebase Firestore with strict role-isolated security rules, Recharts analytics, Zod validation, DPDP-aligned consent records, and server-side Gemini integration.",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "Firebase",
      "Gemini API",
      "Recharts",
      "Zod",
    ],
    features: [
      "FamilyGraph: directed financial dependency modeling across household members",
      "CoverMap: existing life/health policy registry and protection gap tracking",
      "LifeSim & GapEngine: deterministic disruption scenario simulation",
      "Versioned Protection Resilience Score (0–100) across 4 weighted pillars",
      "Server-side Gemini API insights grounded in verified calculations",
      "Customer, advisor, and admin role isolation with consent & append-only audit logs",
    ],
    implementedScope: [
      "React 19 + TypeScript + Tailwind CSS frontend with Recharts visualizations",
      "Express server backend with server-side Gemini API integration",
      "Firebase Firestore multi-entity schema & security rules blueprint",
      "DPDP-aligned consent preference tracking and LifeTrack reassessment milestones",
    ],
    repositoryUrl: "https://github.com/sssharankrishna-ops/LIFEGRAPH-AI",
    repositoryNote:
      "Private GitHub repository — access requires collaborator permission.",
    demoUrl: undefined,
    images: [],
    visualTheme: "lifegraph",
    highlights: [
      { label: "MODELING", value: "FamilyGraph" },
      { label: "AI ENGINE", value: "Gemini API" },
      { label: "DATA LAYER", value: "Firestore" },
    ],
  },
  {
    id: "curveguard-ai",
    slug: "curveguard-ai",
    index: "05",
    title: "CURVEGUARD AI",
    subtitle: "Predictive Blind-Curve Collision Intelligence",
    category: "Computer Vision / Predictive Road Safety",
    status: "Prototype",
    statusNote:
      "CurveGuard AI 2.1 — offline video-based research prototype for predictive blind-curve analysis (not intended for live driving decisions).",
    summary:
      "Built a video-based road safety intelligence prototype that studies vehicle motion, road geometry, and occlusion around blind curves to surface explainable collision risk before incidents occur.",
    problemStatement:
      "Conventional traffic cameras detect violations after the fact rather than analyzing how vehicle trajectories, limited sightlines, and road geometry interact around blind curves.",
    solution:
      "Developed an 8-view Streamlit and computer-vision research platform integrating Kalman tracking, trajectory forecasting, perspective ground calibration, blind-region conflict mapping, what-if speed simulation, occlusion/visibility monitoring, and SQLite near-miss clustering.",
    contribution:
      "Built the modular Python pipeline covering road geometry calibration, Kalman-based forecasting, risk reasoning with explainable alerts, what-if avoidance simulation, SQLite event storage, Streamlit command centre, and automated unit/integration tests.",
    technologies: [
      "Python",
      "PyTorch",
      "OpenCV",
      "YOLOv8",
      "Streamlit",
      "SQLite",
      "pytest",
    ],
    features: [
      "Command Centre with synthetic blind-curve crossing & What-if speed simulator",
      "Road Geometry Studio with 4-corner bird's-eye perspective calibration",
      "Kalman tracker & multi-model timestamped trajectory forecaster",
      "Visibility, blur, uncertainty, and occlusion analyzer",
      "Explainable Alert Centre with time-gap and conditional stopping estimates",
      "SQLite near-miss repository, episode CSV export, and blackspot clustering",
    ],
    implementedScope: [
      "Modular geometry, prediction, intelligence, simulation, advisory, and analytics packages",
      "8-view Streamlit dashboard supporting recordings, webcam input, and synthetic demos",
      "SQLite event repository and pytest unit/UI/video verification suite",
    ],
    conceptualScope: [
      "Offline research prototype only — documented limitations include overhead view detector failure and non-validated risk ratings",
      "Requires local verification on physical camera angles before any evaluation",
    ],
    repositoryUrl: "https://github.com/sssharankrishna-ops/Curve-Guard---AI",
    demoUrl: undefined,
    images: [],
    visualTheme: "curveguard",
    highlights: [
      { label: "TRACKING", value: "Kalman + CV" },
      { label: "INTERFACE", value: "8 Views" },
      { label: "STORAGE", value: "SQLite" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
