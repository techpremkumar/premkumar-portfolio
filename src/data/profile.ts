export type SocialIcon = "github" | "linkedin" | "leetcode" | "mail";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export const profile = {
  name: "Premkumar V",
  firstName: "Premkumar",
  initials: "PV",
  role: "Java Full Stack Developer",
  specialization: "AI Engineering · Backend Systems",
  headline: "Engineering Ideas Into Intelligent Systems.",
  statement: "Building Backend Systems. Exploring AI. Engineering Real Solutions.",
  summary:
    "I'm Premkumar V — a Java Full Stack Developer passionate about backend engineering, distributed systems and practical AI applications.",
  intro:
    "I enjoy building reliable backend applications, exploring AI-powered solutions and understanding how large-scale software systems work.",
  location: "Chennai, Tamil Nadu, India",
  email: "vengateshprem14@gmail.com",
  // The previous Drive link no longer resolves. Leave empty until a verified
  // public URL is supplied; the UI falls back to a resume-request email.
  resumeUrl: "",
  resumeRequestUrl:
    "mailto:vengateshprem14@gmail.com?subject=Resume%20request%20%E2%80%94%20Premkumar%20V",
  availability: "Open to SDE, Java backend and AI engineering roles",
  educationShort: "B.Tech AI & Data Science · Panimalar Engineering College · 2022–2026",
  socials: [
    { label: "GitHub", href: "https://github.com/techpremkumar", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/premkumarvdev/",
      icon: "linkedin",
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/Premkumar1810/",
      icon: "leetcode",
    },
    { label: "Email", href: "mailto:vengateshprem14@gmail.com", icon: "mail" },
  ] satisfies SocialLink[],
  about: {
    lead:
      "I'm an Artificial Intelligence and Data Science engineer from Panimalar Engineering College, Chennai. My work sits where backend engineering meets applied AI — Java services, relational data modelling, REST APIs and retrieval-augmented pipelines.",
    body:
      "I care about the unglamorous parts of software: clear boundaries, predictable behaviour and code another engineer can pick up. Most of what I know has been built in public — Spring Boot services, security and microservice practice, system-design notes and a RAG document assistant from my Infosys Springboard internship.",
    closing:
      "Right now I'm deepening my Spring Boot and distributed-systems foundations, exploring MCP-based tooling, and solving data-structure problems consistently in Java.",
  },
  stats: [
    { value: "238", label: "DSA problems solved", hint: "LeetCode, verified Dec 2026" },
    { value: "8.21", label: "CGPA / 10", hint: "B.Tech AI & Data Science" },
    { value: "2026", label: "Graduating", hint: "Panimalar Engineering College" },
  ],
  focusAreas: [
    {
      title: "Backend engineering",
      body: "Java, Spring Boot, REST APIs and relational modelling with an emphasis on correctness.",
    },
    {
      title: "Applied AI",
      body: "RAG pipelines, embeddings and vector retrieval used to ground model output in real documents.",
    },
    {
      title: "Distributed systems",
      body: "Microservice boundaries, messaging, idempotency and the design vocabulary behind reliable services.",
    },
  ],
  currentlyExploring: [
    "Spring AI + Ollama",
    "Model Context Protocol",
    "High-level system design",
    "PostgreSQL performance",
  ],
};
