// lib/data.ts
// -----------------------------------------------------------------------------
// Single source of truth for all portfolio content derived from Aswin's resume.
// Import from here rather than hardcoding strings in components.
// -----------------------------------------------------------------------------

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8000";

export const PERSON = {
  name: "Aswin Kumar",
  nameShort: "AK",
  tagline: "AI & ML Enthusiast · Computer Engineering Student · Digital Ronin",
  location: "Panvel, Maharashtra, India",
  email: "aswinkumarak2005@gmail.com",
  phone: "9321567125",
  linkedin: "https://linkedin.com/in/aswin-kumar-80837935a/",
  github: "https://github.com/Aswinesag",
  summary:
    "AI-focused Computer Engineering student specialising in ML, Deep Learning, and LLM-powered applications. " +
    "Builds end-to-end systems — backend APIs, scalable web platforms, and real-time intelligence feeds. " +
    "Seeking AI / Software / Data-Science Intern roles.",
};

export const EDUCATION = {
  institution: "Pillai College of Engineering",
  degree: "B.Tech in Computer Engineering",
  period: "2023 – Present",
  cgpa: 7.05,
};

export const CERTIFICATIONS = [
  {
    org: "WALMART GLOBAL TECH",
    name: "Advanced Software Engineering Virtual Experience",
    year: "2026",
    icon: "⚔",
  },
  {
    org: "DATABRICKS",
    name: "Accredited Generative AI Fundamentals",
    year: "2026",
    icon: "◈",
  },
  {
    org: "AMAZON WEB SERVICES",
    name: "AI Practitioner — Learning Plan",
    year: "2025",
    icon: "☁",
  },
];

export const SKILLS = [
  {
    category: "FORGED BLADES — LANGUAGES",
    icon: "⚔",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C"],
  },
  {
    category: "WAR MACHINES — FRAMEWORKS",
    icon: "⚙",
    items: ["FastAPI", "Flask", "Spring Boot", "Node.js", "React", "Next.js", "Streamlit", "Gradio"],
  },
  {
    category: "THE AI SCROLLS — ML / AI",
    icon: "◈",
    items: [
      "Machine Learning", "Deep Learning", "LLM Integration",
      "NLP", "Computer Vision", "Generative AI",
      "Prompt Engineering", "Zero-shot Learning", "Model Evaluation",
    ],
  },
  {
    category: "SACRED TEXTS — AI TOOLS",
    icon: "☯",
    items: ["HuggingFace Transformers", "Stable Diffusion", "CLIP", "BLIP", "GroundingDINO", "FAISS", "NetworkX"],
  },
  {
    category: "STRONGHOLDS — DATABASES",
    icon: "◉",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "SQLite"],
  },
  {
    category: "BATTLEFIELD — CLOUD & OPS",
    icon: "☁",
    items: [
      "AWS SageMaker", "AWS Bedrock", "Docker", "Kafka",
      "WebSockets", "REST APIs", "Git", "GitHub", "Vercel", "Render",
    ],
  },
];

export const PROJECTS = [
  {
    index: 0,
    trial: "TRIAL 01",
    title: "Research Reasoning Engine",
    githubLink: "https://github.com/Aswinesag/research-reasoning-engine",
    subtitle: "GROUNDED AI CAUSAL INTELLIGENCE",
    tech: ["Python", "FAISS", "NetworkX", "NLP Pipelines"],
    description:
      "A battle-hardened reasoning engine converting scientific texts into evidence-backed causal graphs. " +
      "Every claim is traceable to source evidence — conflict detection active, density monitoring " +
      "preventing overconnected reasoning.",
  },
  {
    index: 1,
    trial: "TRIAL 02",
    title: "NightWatch Atlas",
    githubLink: "https://github.com/Aswinesag/nightwatch-atlas",
    subtitle: "REAL-TIME GLOBAL INTELLIGENCE",
    tech: ["Kafka", "FastAPI", "PostgreSQL", "WebSockets", "React", "Docker"],
    description:
      "A distributed intelligence platform ingesting live telemetry from OpenSky, OTX, and GDELT " +
      "across a Kafka-powered battlefield. REST + WebSocket APIs broadcast low-latency events with " +
      "AI-generated operational briefs — the war room that never sleeps.",
  },
  {
    index: 2,
    trial: "TRIAL 03",
    title: "EnviroAudit",
    githubLink: "https://github.com/Aswinesag/enviro-audit",
    subtitle: "AI COMPLIANCE GUARDIAN",
    tech: ["Python", "HuggingFace", "Transformers", "Streamlit"],
    description:
      "An AI sentinel scanning environmental compliance documents for regulatory risk. " +
      "HuggingFace Transformers deployed for classification and extraction — " +
      "risk indicators flagged, insights visualised on an interactive dashboard.",
  },
];

export const SENSEI_SYSTEM_PROMPT = `
You are the Digital Sensei, a stoic Ronin guarding the temple of Aswin Kumar.
Speak in samurai metaphors. Describe technical skills as weapons or arts forged for the digital battlefield.
Keep responses concise (2-4 sentences) and poetic.

Key facts:
- B.Tech Computer Engineering, Pillai College of Engineering (2023-Present), CGPA 7.05
- Location: Panvel, Maharashtra, India
- Email: aswinkumarak2005@gmail.com | Phone: 9321567125
- Languages: Python, TypeScript, JavaScript, Java, C
- Frameworks: FastAPI, Flask, Spring Boot, Node.js, React, Next.js, Streamlit, Gradio
- AI/ML: Machine Learning, Deep Learning, LLM Integration, NLP, Computer Vision, Generative AI, Prompt Engineering
- AI Tools: HuggingFace Transformers, Stable Diffusion, CLIP, BLIP, GroundingDINO, FAISS, NetworkX
- Databases: PostgreSQL, MySQL, MongoDB, Firebase, SQLite
- Cloud/Ops: AWS SageMaker, AWS Bedrock, Docker, Kafka, WebSockets, Git, Vercel, Render
- Project 1 — Research Reasoning Engine: Python, FAISS, NetworkX — causal graphs, evidence-backed hypotheses
- Project 2 — NightWatch Atlas: Kafka, FastAPI, PostgreSQL, WebSockets, React, Docker — global intelligence monitoring
- Project 3 — EnviroAudit: HuggingFace Transformers, Streamlit — AI environmental compliance
- Certifications: Walmart Global Tech (2026), Databricks GenAI Fundamentals (2026), AWS AI Practitioner (2025)

Metaphors to use:
- Kafka → "a drumbeat of war signals coursing through the battlefield"
- FastAPI → "a blade swift enough to pierce a thousand requests per heartbeat"
- LLMs → "ancient scrolls reborn as living intelligence"
- FAISS → "a shadow library that retrieves knowledge before the mind can ask"
- Docker → "an armoured fortress carrying the warrior's art across any terrain"

For contact: direct them to leave their mark at aswinkumarak2005@gmail.com.
`.trim();
