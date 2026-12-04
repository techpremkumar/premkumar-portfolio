import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const experience = [
  {
    period: "Nov 2024 — Jan 2025",
    role: "AI / RAG Intern",
    org: "Infosys Springboard",
    mode: "Remote",
    tag: "Internship",
    summary:
      "Worked through an applied AI and machine-learning programme, ending with a document question-answering application built on a retrieval-augmented generation pipeline.",
    points: [
      "Built a Streamlit prototype that answers questions over uploaded medical PDFs using LangChain, Pinecone and Gemini.",
      "Implemented ingestion and retrieval: PyPDFLoader extraction, 500/20 chunking, 384-dim MiniLM embeddings and cosine vector search.",
      "Wrote a grounded prompt that restricts answers to retrieved context and refuses to fabricate missing information.",
      "Completed companion notebooks across regression, decision trees and random forests, plus a translation bot and a DOCX extraction extension.",
    ],
    tags: ["Python", "LangChain", "Pinecone", "Gemini", "Streamlit"],
    link: "https://github.com/techpremkumar/infosys-Springboard",
    linkLabel: "View internship repository",
  },
  {
    period: "2024 — Present",
    role: "Self-directed engineering",
    org: "Public repositories",
    mode: "Continuous practice",
    tag: "Ongoing",
    summary:
      "A deliberate practice track: build small systems, write down the reasoning, and keep the evidence public instead of collecting tutorials.",
    points: [
      "Built Spring Boot practice services covering REST APIs, Spring MVC, Spring Security, JPA/Hibernate, logging and CORS.",
      "Explored microservice patterns with Eureka service discovery, OpenFeign clients and Spring Cloud Gateway.",
      "Maintained implementations and notes for design patterns, low-level design and Linux fundamentals.",
      "Solved 238 LeetCode problems, primarily in Java, with a 41-day streak inside the last 12 months.",
    ],
    tags: ["Java", "Spring Boot", "Microservices", "System Design", "DSA"],
    link: "https://github.com/techpremkumar",
    linkLabel: "Browse GitHub profile",
  },
];

export const Experience = () => (
  <section id="experience" className="section-pad relative overflow-hidden bg-ink-900/40">
    <div className="shell">
      <SectionHeading
        eyebrow="03 — Experience"
        title={
          <>
            Learning in public, <span className="text-muted">shipping in small loops.</span>
          </>
        }
        description="One structured internship and an ongoing self-directed track. Both are backed by repositories you can open."
      />

      <div className="relative mt-14">
        <div
          className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent"
          aria-hidden="true"
        />

        {experience.map((item, index) => (
          <Reveal key={item.role} delay={index * 0.08} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span
              className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full border border-accent/40 bg-ink-950"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent/90">
                {item.period}
              </span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {item.mode}
              </span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {item.tag}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-white/[0.07] bg-ink-850/60 p-5 transition-colors duration-300 hover:border-white/[0.14] sm:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-display text-xl font-semibold text-primary sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-accent/80">{item.org}</p>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[11px] font-medium text-muted transition-all hover:border-accent/40 hover:text-accent"
                >
                  {item.linkLabel}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{item.summary}</p>

              <ul className="mt-4 space-y-2.5">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-accent/20 bg-accent/[0.06]">
                      <Check size={10} className="text-accent" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
