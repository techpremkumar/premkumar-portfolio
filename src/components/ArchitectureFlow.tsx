import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";
import { EASE } from "@/animations/variants";
import type { ArchitectureNode, Project } from "@/data/projects";
import { StatusPill } from "./StatusPill";

interface ArchitectureFlowProps {
  project: Project;
}

const accentText = {
  cyan: "text-accent",
  violet: "text-violet-soft",
  blue: "text-[#93c5fd]",
};

const accentBorder = {
  cyan: "border-accent/40 bg-accent/[0.07]",
  violet: "border-violet/40 bg-violet/[0.08]",
  blue: "border-[#60a5fa]/40 bg-[#60a5fa]/[0.07]",
};

export const ArchitectureFlow = ({ project }: ArchitectureFlowProps) => {
  const [selected, setSelected] = useState<ArchitectureNode>(project.architecture[0]);
  const reduce = useReducedMotion();
  const step = project.architecture.findIndex((node) => node.id === selected.id) + 1;

  return (
    <div className="card-surface overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="tech-label">Architecture</span>
          <span className="h-px w-6 bg-white/15" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {project.architecture.length} nodes
          </span>
        </div>
        <StatusPill status={project.status} label={project.statusLabel} />
      </div>

      <div className="p-5 sm:p-7">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {project.architecture.map((node, index) => {
            const isActive = node.id === selected.id;
            return (
              <li key={node.id} className="relative">
                <button
                  type="button"
                  onClick={() => setSelected(node)}
                  aria-pressed={isActive}
                  className={`group relative flex h-full w-full flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all duration-300 ease-expo ${
                    isActive
                      ? `${accentBorder[project.accent]} shadow-[0_0_30px_-12px_rgba(56,189,248,0.35)]`
                      : "border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-[0.18em] ${
                      isActive ? accentText[project.accent] : "text-muted"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[15px] font-medium leading-snug text-primary">
                    {node.label}
                  </span>
                  <span className="font-mono text-[10px] leading-relaxed text-muted">
                    {node.technical}
                  </span>
                  <ArrowRight
                    size={13}
                    className={`mt-auto pt-2 transition-all duration-300 ${
                      isActive
                        ? `translate-x-0.5 opacity-100 ${accentText[project.accent]}`
                        : "opacity-0 group-hover:translate-x-0.5 group-hover:opacity-60"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 min-h-[132px] rounded-2xl border border-white/[0.06] bg-ink-900/60 p-5 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${accentText[project.accent]}`}>
                  Step {String(step).padStart(2, "0")} / {String(project.architecture.length).padStart(2, "0")}
                </span>
                <ChevronRight size={12} className="text-muted" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {selected.technical}
                </span>
              </div>
              <h4 className="mt-3 font-display text-lg font-medium text-primary">{selected.label}</h4>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
                {selected.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {project.sideComponents?.length ? (
          <div className="mt-7">
            <p className="tech-label">Supporting components</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {project.sideComponents.map((component) => (
                <div
                  key={component.label}
                  className="rounded-xl border border-dashed border-white/[0.1] bg-white/[0.015] p-3.5 transition-colors duration-300 hover:border-white/25"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                    {component.label}
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                    {component.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {project.status !== "verified" ? (
          <p className="mt-6 flex items-start gap-2 rounded-xl border border-warning/15 bg-warning/[0.04] p-3.5 text-[12px] leading-relaxed text-warning/90">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" aria-hidden="true" />
            This diagram documents intended architecture. No implementation, test evidence or
            performance figure is claimed for this project yet.
          </p>
        ) : null}
      </div>
    </div>
  );
};
