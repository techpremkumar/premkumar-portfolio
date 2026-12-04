import { motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { EASE } from "@/animations/variants";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { ProjectArt } from "@/components/ProjectArt";
import { StatusPill } from "@/components/StatusPill";
import { projectBySlug, projects } from "@/data/projects";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { NotFoundPage } from "./NotFoundPage";

export const ProjectPage = () => {
  const { slug = "" } = useParams();
  const project = projectBySlug(slug);
  const reduce = useReducedMotion();

  useDocumentMeta({
    title: project
      ? `${project.title} — Premkumar V`
      : "Project not found — Premkumar V",
    description: project?.summary,
  });

  if (!project) return <NotFoundPage />;

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];
  const isVerified = project.status === "verified";

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.08),transparent_65%)]" aria-hidden="true" />

      <div className="shell relative pb-24 pt-28 sm:pt-32">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-primary"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to projects
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Project / {project.index}
              </span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <StatusPill status={project.status} label={project.statusLabel} />
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.2rem,5.4vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-primary">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-accent/85">{project.subtitle}</p>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">{project.summary}</p>

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/[0.07] bg-ink-850/60 p-5">
              <dl className="space-y-3.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Org</dt>
                  <dd className="text-right text-primary/85">{project.org}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Period</dt>
                  <dd className="text-right text-primary/85">{project.period}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Mode</dt>
                  <dd className="text-right text-primary/85">{project.mode}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Status</dt>
                  <dd className="text-right font-mono text-[10px] uppercase tracking-[0.1em] text-primary/85">
                    {project.status}
                  </dd>
                </div>
              </dl>

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github size={15} aria-hidden="true" />
                    View source
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-warning/20 bg-warning/[0.04] px-4 py-3 text-[11.5px] leading-relaxed text-warning/90">
                  Repository not public yet. No implementation claims are made.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-850/40">
          <div className="h-[260px] sm:h-[380px]">
            <ProjectArt project={project} />
          </div>
        </div>

        <div className="mt-20 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-primary">The problem</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.problem}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <p className="tech-label">At a glance</p>
              <ul className="mt-3 space-y-2.5">
                {project.stack.slice(0, 6).map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[12.5px] text-muted">
                    <span className="h-1 w-1 rounded-full bg-accent/60" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <ArchitectureFlow project={project} />
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 p-6">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-full border border-accent/20 bg-accent/[0.06]">
                <Check size={13} className="text-accent" aria-hidden="true" />
              </span>
              <h2 className="font-display text-xl font-semibold text-primary">
                {isVerified ? "Implementation details" : "Design notes"}
              </h2>
            </div>
            {!isVerified ? (
              <p className="mt-3 text-[11.5px] leading-relaxed text-muted/70">
                The following are intended behaviours, not verified code. Treat them as a design
                brief until source is published.
              </p>
            ) : null}
            <ul className="mt-5 space-y-3.5">
              {project.implementation.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                  <Check
                    size={13}
                    className="mt-0.5 shrink-0 text-accent/70"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 p-6">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-full border border-warning/20 bg-warning/[0.05]">
                <AlertTriangle size={13} className="text-warning" aria-hidden="true" />
              </span>
              <h2 className="font-display text-xl font-semibold text-primary">
                Constraints &amp; honesty
              </h2>
            </div>
            <ul className="mt-5 space-y-3.5">
              {project.limitations.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                  <span
                    className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-warning/70"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-white/[0.07] bg-ink-850/40 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="tech-label">Full stack</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost shrink-0"
              >
                Repository
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary">
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
          <Link
            to={`/work/${next.slug}`}
            className="group inline-flex items-center gap-4 text-right"
          >
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Next dossier</p>
              <p className="mt-1 font-display text-lg font-medium text-primary transition-colors group-hover:text-accent">
                {next.title}
              </p>
            </div>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors group-hover:border-accent/40">
              <ArrowRight
                size={16}
                className="text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
