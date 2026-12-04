import { ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";
import { ProjectArt } from "./ProjectArt";
import { StatusPill } from "./StatusPill";

interface ProjectCardProps {
  project: Project;
  flip?: boolean;
}

export const ProjectCard = ({ project, flip = false }: ProjectCardProps) => (
  <article className="group relative">
    <div className="card-surface overflow-hidden transition-all duration-500 ease-expo group-hover:border-accent/25 group-hover:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
      <div className="grid lg:grid-cols-12">
        <div className={`relative overflow-hidden lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <div className="h-full min-h-[250px] transition-transform duration-700 ease-expo group-hover:scale-[1.025] sm:min-h-[320px]">
            <ProjectArt project={project} />
          </div>
          <div
            className={`pointer-events-none absolute inset-y-0 hidden w-24 bg-gradient-to-r from-ink-800 to-transparent lg:block ${
              flip ? "left-0 rotate-180" : "right-0"
            }`}
            aria-hidden="true"
          />
        </div>

        <div className="relative flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-5 lg:p-9">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] tracking-[0.2em] text-muted">
                PROJECT / {project.index}
              </span>
              <StatusPill status={project.status} label={project.statusLabel} />
            </div>

            <h3 className="mt-6 font-display text-[clamp(1.65rem,3vw,2.15rem)] font-semibold leading-tight tracking-tight text-primary">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-accent/80">{project.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary}</p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 5).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-muted transition-colors duration-300 group-hover:border-accent/20 group-hover:text-primary/80"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
              Open dossier
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </span>
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} repository on GitHub`}
                className="relative z-20 grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Github size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="rounded-full border border-dashed border-white/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Repo pending
              </span>
            )}
          </div>
        </div>
      </div>
    </div>

    <Link
      to={`/work/${project.slug}`}
      className="absolute inset-0 z-10 rounded-3xl"
      aria-label={`Open the ${project.title} project dossier`}
    >
      <span className="sr-only">Open {project.title} dossier</span>
    </Link>
  </article>
);
