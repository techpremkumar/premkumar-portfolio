export type SkillStatus = "shipped" | "practised" | "learning";

export interface Skill {
  name: string;
  category: string;
  status: SkillStatus;
  note?: string;
}

export const skillStatusMeta: Record<SkillStatus, { label: string; description: string }> = {
  shipped: {
    label: "Shipped",
    description: "Used in a public repository or the verified internship project.",
  },
  practised: {
    label: "Practised",
    description: "Applied in public practice repositories and coursework.",
  },
  learning: {
    label: "Learning",
    description: "Actively studying — not presented as production experience.",
  },
};

export const skillCategories = [
  { id: "all", label: "All" },
  { id: "programming", label: "Programming" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "ai", label: "AI" },
  { id: "databases", label: "Databases" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "analytics", label: "Data Analytics" },
  { id: "fundamentals", label: "Fundamentals" },
];

export const skills: Skill[] = [
  // Programming
  { name: "Java", category: "programming", status: "shipped", note: "Primary language" },
  { name: "Python", category: "programming", status: "shipped", note: "RAG + ML notebooks" },
  { name: "C", category: "programming", status: "practised", note: "Coursework" },
  { name: "C++", category: "programming", status: "practised", note: "LeetCode" },
  { name: "JavaScript", category: "programming", status: "practised" },
  { name: "SQL", category: "programming", status: "shipped", note: "Dashboards + practice" },

  // Backend
  { name: "Core Java", category: "backend", status: "shipped" },
  { name: "JDBC", category: "backend", status: "practised" },
  { name: "Hibernate", category: "backend", status: "practised" },
  { name: "Spring Framework", category: "backend", status: "practised" },
  { name: "Spring Boot", category: "backend", status: "shipped", note: "Public practice services" },
  { name: "Spring MVC", category: "backend", status: "practised" },
  { name: "Spring Security", category: "backend", status: "practised" },
  { name: "REST APIs", category: "backend", status: "shipped" },
  { name: "Maven", category: "backend", status: "shipped" },
  { name: "Microservices", category: "backend", status: "practised", note: "Eureka · Gateway · Feign" },

  // Frontend
  { name: "HTML", category: "frontend", status: "shipped" },
  { name: "CSS", category: "frontend", status: "shipped" },
  { name: "JavaScript", category: "frontend", status: "practised" },
  { name: "React", category: "frontend", status: "learning" },

  // AI
  { name: "LangChain", category: "ai", status: "shipped", note: "Infosys internship" },
  { name: "RAG", category: "ai", status: "shipped", note: "Infosys internship" },
  { name: "Gemini", category: "ai", status: "shipped", note: "gemini-pro" },
  { name: "Embeddings", category: "ai", status: "shipped", note: "MiniLM · 384-dim" },
  { name: "Vector Databases", category: "ai", status: "shipped", note: "Pinecone" },
  { name: "Spring AI", category: "ai", status: "learning" },
  { name: "Ollama", category: "ai", status: "learning" },
  { name: "AI Agents", category: "ai", status: "learning" },
  { name: "MCP", category: "ai", status: "learning" },
  { name: "pgvector", category: "ai", status: "learning" },

  // Databases
  { name: "PostgreSQL", category: "databases", status: "learning", note: "Systems focus" },
  { name: "MySQL", category: "databases", status: "practised" },
  { name: "Redis", category: "databases", status: "learning" },
  { name: "MongoDB", category: "databases", status: "practised" },

  // Cloud & DevOps
  { name: "AWS", category: "cloud", status: "learning" },
  { name: "Docker", category: "cloud", status: "learning" },
  { name: "Linux", category: "cloud", status: "practised", note: "Commands + shell" },
  { name: "Ansible", category: "cloud", status: "learning" },
  { name: "Terraform", category: "cloud", status: "learning" },
  { name: "Jenkins", category: "cloud", status: "learning" },
  { name: "Git", category: "cloud", status: "shipped" },
  { name: "GitHub", category: "cloud", status: "shipped" },

  // Analytics
  { name: "Power BI", category: "analytics", status: "shipped", note: "2 dashboards" },
  { name: "Excel", category: "analytics", status: "shipped" },
  { name: "Pandas", category: "analytics", status: "practised" },
  { name: "Scikit-learn", category: "analytics", status: "practised", note: "ML notebooks" },

  // Fundamentals
  { name: "DSA", category: "fundamentals", status: "practised", note: "238 problems" },
  { name: "OOP", category: "fundamentals", status: "shipped" },
  { name: "SOLID", category: "fundamentals", status: "learning" },
  { name: "Design Patterns", category: "fundamentals", status: "practised" },
  { name: "LLD", category: "fundamentals", status: "learning" },
  { name: "HLD", category: "fundamentals", status: "learning" },
  { name: "Distributed Systems", category: "fundamentals", status: "learning" },
  { name: "Database Design", category: "fundamentals", status: "practised" },
  { name: "Authentication & Authorization", category: "fundamentals", status: "practised" },
];
