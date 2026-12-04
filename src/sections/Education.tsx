import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { education } from "@/data/education";

export const Education = () => (
  <section id="education" className="section-pad relative overflow-hidden bg-ink-900/40">
    <div className="shell">
      <SectionHeading
        eyebrow="07 — Education"
        title={
          <>
            The formal part <span className="text-muted">of the foundation.</span>
          </>
        }
        description="Computer science fundamentals, machine learning and data systems — followed by a deliberate self-directed engineering track."
      />

      <div className="mt-14 space-y-3">
        {education.map((entry, index) => (
          <Reveal key={entry.level} delay={index * 0.05}>
            <article className="group card-surface flex flex-col gap-5 p-5 transition-colors duration-300 hover:border-accent/20 sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-center gap-4 sm:w-[38%]">
                <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/[0.08] bg-white p-1.5">
                  <img
                    src={entry.logo}
                    alt={`${entry.institution} logo`}
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent/80">
                    {entry.level}
                  </p>
                  <h3 className="mt-1 font-display text-[15px] font-medium leading-snug text-primary">
                    {entry.institution}
                  </h3>
                  <p className="mt-1 text-[11.5px] text-muted">{entry.location}</p>
                </div>
              </div>

              <div className="flex-1 border-t border-white/[0.06] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <p className="text-sm text-primary/85">{entry.programme}</p>
                {entry.note ? (
                  <p className="mt-1 max-w-lg text-[11.5px] leading-relaxed text-muted">{entry.note}</p>
                ) : null}
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
                  {entry.period}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4 sm:w-40 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div className="text-right">
                  <p className="font-display text-xl font-semibold text-primary">{entry.result}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {entry.resultLabel}
                  </p>
                </div>
                <GraduationCap
                  size={17}
                  className="text-muted/50 transition-colors duration-300 group-hover:text-accent/70 sm:mb-1"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-dashed border-white/[0.1] p-5 sm:flex-row sm:items-center">
          <p className="text-[12px] leading-relaxed text-muted">
            Academic scores are published as supplied. The CGPA is subject to the latest official
            result from the institution.
          </p>
          <a
            href="https://www.panimalar.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-accent transition-colors hover:text-accent-soft"
          >
            College website
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);
