import { ArrowUpRight, BarChart3, Github, Globe2, ScanLine } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { otherProjects, type OtherProject } from "@/data/otherProjects";
import { projects } from "@/data/projects";

const kindIcon = {
  web: Globe2,
  analytics: BarChart3,
  vision: ScanLine,
};

const OtherProjectCard = ({ project }: { project: OtherProject }) => {
  const Icon = kindIcon[project.kind];

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-850/60 transition-all duration-300 ease-expo hover:-translate-y-1 hover:border-accent/25 hover:bg-ink-800/70">
      <div className="relative h-36 overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_20%_20%,rgba(56,189,248,0.1),transparent_60%)]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top opacity-80 transition-transform duration-700 ease-expo group-hover:scale-105"
          />
        ) : (
          <>
            <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
            <div className="absolute inset-0 grid place-items-center">
              <Icon
                size={34}
                strokeWidth={1.2}
                className="text-accent/60 transition-transform duration-500 group-hover:scale-110"
                aria-hidden="true"
              />
            </div>
            <span className="absolute bottom-3 left-4 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/70">
              {project.kind === "analytics" ? "Dashboard" : project.kind === "vision" ? "Computer vision" : "Frontend"}
            </span>
          </>
        )}
        <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-ink-950/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted backdrop-blur">
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-medium text-primary">{project.title}</h3>
        <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[9.5px] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted transition-colors hover:text-accent"
          >
            <Github size={13} aria-hidden="true" />
            Repository
          </a>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-accent transition-colors hover:text-accent-soft"
            >
              Live demo
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export const FeaturedProjects = () => (
  <section id="projects" className="section-pad relative overflow-hidden">
    <div className="shell">
      <SectionHeading
        eyebrow="04 — Projects"
        title={
          <>
            Three systems. <span className="text-muted">Different depths.</span>
          </>
        }
        description="Each dossier states exactly what is verified, what is in development, and what has not been built yet. No screenshots of imaginary software."
      />

      <div className="mt-14 space-y-7">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={0.04}>
            <ProjectCard project={project} flip={index % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        <p className="text-[11.5px] leading-relaxed text-muted">
          <span className="text-primary/80">Status legend:</span> green means the implementation was
          checked against public source code; amber means the repository is not public yet; violet
          means the project is at design stage. Architecture diagrams for amber and violet projects
          are labelled accordingly.
        </p>
      </Reveal>

      <div className="mt-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-violet/70" aria-hidden="true" />
                <span className="eyebrow text-violet-soft">Archive</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-primary sm:text-3xl">
                Additional work
              </h3>
            </div>
            <a
              href="https://github.com/techpremkumar?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-muted transition-colors hover:text-primary"
            >
              All repositories
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {otherProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.05}>
              <OtherProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
