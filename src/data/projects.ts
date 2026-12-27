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
    repositoryUrl: undefined,
    repositoryNote:
      "Verify and insert the exact GitHub repository URL in src/data/projects.ts before publishing.",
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
    subtitle: "AI Forensic Intelligence",
    category: "AI / Computer Vision / Forensic Intelligence",
    status: "Concept & Pipeline",
    statusNote:
      "Combines a law-enforcement forensic concept with an implemented FAISS-powered identity search pipeline.",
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
    repositoryUrl: undefined,
    repositoryNote:
      "Verify and insert the exact GitHub repository URL in src/data/projects.ts before publishing.",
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
    repositoryUrl: undefined,
    repositoryNote:
      "Team workspace detected locally at Deebiga21/MEMORA — confirm preferred repository URL before linking.",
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
    id: "byte2beat",
    slug: "byte2beat",
    index: "04",
    title: "BYTE2BEAT",
    subtitle: "Cardiovascular Disease Risk Predictor",
    category: "Healthcare ML / Data Science",
    status: "Implemented",
    statusNote:
      "Verified Streamlit ML application paired with a reproducible hyperparameter-search script.",
    summary:
      "Built a Streamlit application that predicts cardiovascular disease risk from patient data.",
    problemStatement:
      "Translating tabular clinical indicators into transparent, reproducible cardiovascular risk assessments requires systematic model tuning and an accessible interface.",
    solution:
      "Developed a Streamlit web interface for patient-data risk prediction alongside a dedicated hyperparameter-search script that saves the best-performing model, records tuning results, and generates a tuning performance plot.",
    contribution:
      "Implemented the Streamlit prediction application and the hyperparameter-search script outputting the best saved model, tuning results, and evaluation plot.",
    technologies: ["Python", "Streamlit", "Machine Learning", "scikit-learn"],
    features: [
      "Interactive Streamlit web interface for patient-data input",
      "Cardiovascular disease risk prediction",
      "Automated hyperparameter-search script",
      "Saved best model artifact, tuning results log, and tuning plot",
    ],
    implementedScope: [
      "Streamlit risk prediction application",
      "Hyperparameter-search script saving best model, results, and tuning plot",
    ],
    repositoryUrl: undefined,
    repositoryNote:
      "Verify and insert the exact GitHub repository URL in src/data/projects.ts before publishing.",
    demoUrl: undefined,
    images: [],
    visualTheme: "byte2beat",
    highlights: [
      { label: "INTERFACE", value: "Streamlit" },
      { label: "TUNING", value: "Auto-Search" },
      { label: "OUTPUT", value: "Model + Plot" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
