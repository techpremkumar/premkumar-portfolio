export type ProjectStatus = "verified" | "pending" | "design";

export interface ArchitectureNode {
  id: string;
  label: string;
  technical: string;
  description: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  org: string;
  period: string;
  mode: string;
  status: ProjectStatus;
  statusLabel: string;
  accent: "cyan" | "violet" | "blue";
  summary: string;
  problem: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  architecture: ArchitectureNode[];
  sideComponents?: { label: string; description: string }[];
  implementation: string[];
  limitations: string[];
  stack: string[];
}

export const projects: Project[] = [
  {
    slug: "infosys-springboard",
    index: "01",
    title: "RAG Document Intelligence",
    subtitle: "Healthcare question answering over uploaded PDFs",
    org: "Infosys Springboard",
    period: "Nov 2024 — Jan 2025",
    mode: "Remote internship",
    status: "verified",
    statusLabel: "Verified against source",
    accent: "cyan",
    summary:
      "A Streamlit prototype that turns uploaded medical PDFs into a grounded question-answering assistant using LangChain, Pinecone and Gemini.",
    problem:
      "Generic chat models answer from parametric memory and can invent clinical-sounding detail. The goal was a small, inspectable system that answers only from the documents a user supplies — and admits when the answer is not there.",
    tags: ["Python", "LangChain", "Pinecone", "Gemini", "Streamlit", "RAG"],
    repoUrl: "https://github.com/techpremkumar/infosys-Springboard",
    architecture: [
      {
        id: "upload",
        label: "PDF Upload",
        technical: "Streamlit file_uploader",
        description:
          "The user uploads one or more medical PDFs. Each file is written to a temporary directory so it can be parsed by the loader.",
      },
      {
        id: "extract",
        label: "Text Extraction",
        technical: "PyPDFLoader",
        description:
          "LangChain's PyPDFLoader reads the PDF text layer page by page. Scanned image-only documents are outside this pipeline.",
      },
      {
        id: "chunk",
        label: "Chunking",
        technical: "RecursiveCharacterTextSplitter",
        description:
          "Documents are split into 500-character chunks with 20 characters of overlap, keeping nearby sentences together.",
      },
      {
        id: "embed",
        label: "Embeddings",
        technical: "all-MiniLM-L6-v2",
        description:
          "Sentence Transformers produce 384-dimension vectors for every chunk. The model runs locally through HuggingFaceEmbeddings.",
      },
      {
        id: "pinecone",
        label: "Pinecone",
        technical: "Serverless · cosine",
        description:
          "Vectors are stored in a Pinecone serverless index created with dimension 384 and cosine similarity if it does not already exist.",
      },
      {
        id: "retrieve",
        label: "Retrieval",
        technical: "Vector similarity search",
        description:
          "The question is embedded and matched against stored chunks; the most relevant passages become context for the model.",
      },
      {
        id: "gemini",
        label: "Gemini",
        technical: "gemini-pro · temperature 0.7",
        description:
          "langchain-google-genai sends the retrieved context and question to Gemini with max_tokens=500 and a grounded prompt.",
      },
      {
        id: "answer",
        label: "Grounded Answer",
        technical: "RetrievalQA · stuff chain",
        description:
          "The prompt instructs the model to answer from context, avoid fabrication, and say it does not know when the documents lack the answer.",
      },
    ],
    implementation: [
      "Built a two-pane Streamlit interface: document upload on the left, question input and rendered answer on the right.",
      "Chained PyPDFLoader → RecursiveCharacterTextSplitter → HuggingFaceEmbeddings → Pinecone → RetrievalQA in a single readable script.",
      "Auto-provisioned the Pinecone index with dimension 384 and cosine metric to match the embedding model.",
      "Wrote a grounding prompt that forbids fabrication and forces the model to fall back to 'I don't know' instead of guessing.",
      "Kept all credentials in environment variables through .env files, with an example template committed instead of secrets.",
      "Retained the wider internship record: regression and tree-model notebooks, a translation bot, and a Chrome extension for DOCX text extraction.",
    ],
    limitations: [
      "Educational prototype — not a medical device and not a substitute for professional advice. Answers require independent verification.",
      "Extraction depends on the PDF text layer; there is no OCR step for scanned documents.",
      "The repository README notes that a clean end-to-end run had not been re-verified at documentation time.",
      "The RAG notebook uses a YOLOv9 research paper as sample input; the healthcare framing comes from the Streamlit app's prompt, not a clinical dataset.",
      "No automated tests or CI are present in the repository.",
    ],
    stack: [
      "Python",
      "Streamlit",
      "LangChain",
      "PyPDF",
      "Sentence Transformers",
      "Pinecone",
      "Google Gemini",
      "Jupyter",
    ],
  },
  {
    slug: "payflow",
    index: "02",
    title: "PayFlow",
    subtitle: "Distributed payment processing engine",
    org: "Independent project",
    period: "In development",
    mode: "Backend systems",
    status: "pending",
    statusLabel: "Source verification pending",
    accent: "violet",
    summary:
      "A payment backend designed around idempotent request handling, a double-entry ledger and reliable event delivery. The repository is not public yet, so this dossier documents design intent only.",
    problem:
      "Payment systems fail in expensive ways: a retried request charges twice, a webhook arrives twice, or a ledger drifts out of balance. The design targets those failure modes with database-enforced invariants rather than application-level hope.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Razorpay", "Flyway"],
    architecture: [
      {
        id: "client",
        label: "Client",
        technical: "HTTPS · REST",
        description:
          "A storefront or service initiates a payment. Every mutating request carries an idempotency key.",
      },
      {
        id: "security",
        label: "Security",
        technical: "Spring Security · JWT",
        description:
          "JWT authentication and role-based authorisation guard the payment surface. Planned design.",
      },
      {
        id: "api",
        label: "Payment API",
        technical: "Spring Boot · validation",
        description:
          "The API validates the request, derives a deterministic idempotency key, and delegates to the payment service.",
      },
      {
        id: "idempotency",
        label: "Idempotency",
        technical: "Unique constraint",
        description:
          "Keys are persisted with a uniqueness constraint; a replay returns the stored result instead of creating a second charge. Planned design.",
      },
      {
        id: "service",
        label: "Payment Service",
        technical: "Transactional boundary",
        description:
          "Coordinates lifecycle transitions — created, authorised, captured, failed — inside a single database transaction.",
      },
      {
        id: "postgres",
        label: "PostgreSQL",
        technical: "System of record",
        description:
          "Stores payments, ledger entries and processed events, with constraints protecting the core invariants.",
      },
      {
        id: "ledger",
        label: "Double-entry Ledger",
        technical: "Balanced postings",
        description:
          "Every movement produces matching debit and credit entries so the books can be proven balanced rather than assumed.",
      },
    ],
    sideComponents: [
      {
        label: "Redis",
        description: "Token-bucket rate limiting at the API edge to absorb abusive traffic.",
      },
      {
        label: "Razorpay",
        description: "Payment gateway integration for authorisation and capture.",
      },
      {
        label: "Webhooks",
        description: "Signature verification, then duplicate suppression via processed-event tracking.",
      },
      {
        label: "Outbox",
        description: "Transactional outbox so domain events are published only after commit.",
      },
      {
        label: "Prometheus",
        description: "Metrics for request latency, payment outcomes and queue lag.",
      },
    ],
    implementation: [
      "Design notes only — no public repository, no test evidence and no performance claims are made on this site.",
      "Idempotency keys stored with a unique constraint; replays are expected to return the original response.",
      "A double-entry ledger where every transaction produces balanced debit and credit rows.",
      "A transactional outbox plus a processed-event table to make webhook handling idempotent.",
      "Flyway migrations treated as the single source of truth for schema evolution.",
      "Razorpay webhook signatures verified before any state transition is applied.",
    ],
    limitations: [
      "The source repository is not public yet, so none of the above is presented as shipped.",
      "The technology list reflects the author's planned stack and may change during implementation.",
      "No production traffic, compliance certification, uptime or throughput figures exist for this project.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "Redis",
      "Flyway",
      "Maven",
      "Razorpay",
      "Prometheus",
    ],
  },
  {
    slug: "cloudpilot",
    index: "03",
    title: "CloudPilot",
    subtitle: "AI-powered cloud operations platform",
    org: "Independent project",
    period: "Early development",
    mode: "AI agents · MCP",
    status: "design",
    statusLabel: "In development",
    accent: "blue",
    summary:
      "An exploration of agent orchestration over the Model Context Protocol: a Spring Boot backend that lets an AI agent call authorised cloud tools instead of improvising shell commands.",
    problem:
      "Giving a language model cloud credentials is a security problem. CloudPilot explores a bounded alternative: an agent that can only act through explicitly registered MCP tools, each with its own authorisation boundary.",
    tags: ["Java 21", "Spring Boot", "MCP", "AI Agents", "PostgreSQL", "Docker"],
    architecture: [
      {
        id: "user",
        label: "User",
        technical: "Operator intent",
        description:
          "An engineer describes an operational goal — inspect, diagnose or remediate a cloud resource.",
      },
      {
        id: "frontend",
        label: "Frontend",
        technical: "Conversational UI",
        description:
          "A chat surface shows the agent's plan, the tools it wants to call, and the result of each call.",
      },
      {
        id: "backend",
        label: "Spring Boot",
        technical: "Java 21 · orchestration",
        description:
          "Owns sessions, authorisation and audit logging. The backend — not the model — decides what is permitted.",
      },
      {
        id: "agent",
        label: "AI Agent",
        technical: "Planner · tool selection",
        description:
          "Interprets intent and selects a tool. The agent proposes actions; the platform validates them.",
      },
      {
        id: "client",
        label: "MCP Client",
        technical: "Model Context Protocol",
        description:
          "Speaks MCP to one or more servers, keeping tool contracts explicit and versioned.",
      },
      {
        id: "server",
        label: "MCP Server",
        technical: "Tool registry",
        description:
          "Exposes a narrow, documented set of cloud operations. No arbitrary shell execution is exposed.",
      },
      {
        id: "tools",
        label: "Authorised Tools",
        technical: "Scoped credentials",
        description:
          "Each tool holds the minimum credential scope it needs, and every invocation is attributable to a user.",
      },
      {
        id: "cloud",
        label: "Cloud Services",
        technical: "Provider APIs",
        description:
          "The actual infrastructure the tools operate on, behind an auditable boundary.",
      },
    ],
    implementation: [
      "Early-stage design — no public repository or working implementation is available yet.",
      "Intended flow: user intent → Spring Boot session → agent plan → MCP tool call → audited result.",
      "Security boundary is the core design question: the backend authorises every tool call before it leaves the process.",
      "PostgreSQL is planned for session state, audit trails and tool authorisation records.",
    ],
    limitations: [
      "Concept and scaffold only; features shown are planned, not implemented.",
      "No benchmark, deployment or security audit exists for this project.",
    ],
    stack: ["Java 21", "Spring Boot", "MCP", "AI Agents", "PostgreSQL", "Docker"],
  },
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
