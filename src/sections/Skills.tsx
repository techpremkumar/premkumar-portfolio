import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  PanelsTopLeft,
  Server,
} from "lucide-react";
import { useMemo, useState } from "react";
import { EASE } from "@/animations/variants";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  skillCategories,
  skillStatusMeta,
  skills,
  type SkillStatus,
} from "@/data/skills";

const categoryIcon = {
  programming: Code2,
  backend: Server,
  frontend: PanelsTopLeft,
  ai: BrainCircuit,
  databases: Database,
  cloud: Cloud,
  analytics: BarChart3,
  fundamentals: Boxes,
} as const;

const statusStyles: Record<SkillStatus, string> = {
  shipped: "border-success/20 bg-success/[0.06] text-success",
  practised: "border-violet/20 bg-violet/[0.07] text-violet-soft",
  learning: "border-warning/20 bg-warning/[0.05] text-warning/90",
};

const statusDot: Record<SkillStatus, string> = {
  shipped: "bg-success",
  practised: "bg-violet-soft",
  learning: "bg-warning",
};

export const Skills = () => {
  const [filter, setFilter] = useState("all");
  const reduce = useReducedMotion();

  const filtered = useMemo(
    () => (filter === "all" ? skills : skills.filter((skill) => skill.category === filter)),
    [filter],
  );

  const summary = useMemo(
    () =>
      skills.reduce(
        (acc, skill) => {
          acc[skill.status] += 1;
          return acc;
        },
        { shipped: 0, practised: 0, learning: 0 },
      ),
    [],
  );

  return (
    <section id="skills" className="section-pad relative overflow-hidden bg-ink-900/40">
      <div className="shell">
        <SectionHeading
          eyebrow="05 — Skills"
          title={
            <>
              A stack with <span className="text-muted">honest labels.</span>
            </>
          }
          description="Shipped means it appears in public source. Practised means coursework or practice repositories. Learning means exactly that — no percentage bars, no invented proficiency."
        />

        <div className="mt-10 flex flex-col gap-5">
          <div
            className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:[mask-image:none] mask-fade-r"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {skillCategories.map((category) => {
              const count =
                category.id === "all"
                  ? skills.length
                  : skills.filter((skill) => skill.category === category.id).length;
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category.id)}
                  className={`relative shrink-0 rounded-full border px-4 py-2 text-[12px] font-medium transition-colors duration-300 ${
                    active
                      ? "border-accent/30 text-primary"
                      : "border-white/[0.07] text-muted hover:border-white/20 hover:text-primary"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="skill-filter"
                      className="absolute inset-0 rounded-full bg-accent/[0.1]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">
                    {category.label}
                    <span className="ml-1.5 font-mono text-[9px] text-muted">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {(Object.keys(skillStatusMeta) as SkillStatus[]).map((status) => (
              <span key={status} className="inline-flex items-center gap-2 text-[11px] text-muted">
                <span className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} aria-hidden="true" />
                <span className="font-medium text-primary/80">{skillStatusMeta[status].label}</span>
                <span className="font-mono text-[10px] text-muted">{summary[status]}</span>
              </span>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const Icon =
                categoryIcon[skill.category as keyof typeof categoryIcon] ?? Code2;
              return (
                <motion.li
                  key={skill.name + skill.category}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-850/60 p-4 transition-colors duration-300 hover:border-accent/25 hover:bg-ink-800/80"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.07] bg-white/[0.03]">
                      <Icon
                        size={16}
                        strokeWidth={1.6}
                        className="text-accent/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${statusStyles[skill.status]}`}
                    >
                      <span className={`h-1 w-1 rounded-full ${statusDot[skill.status]}`} aria-hidden="true" />
                      {skillStatusMeta[skill.status].label}
                    </span>
                  </div>

                  <p className="mt-4 font-display text-[15px] font-medium text-primary">{skill.name}</p>
                  <p className="mt-1 text-[11px] text-muted">
                    {skill.note ??
                      skillCategories.find((category) => category.id === skill.category)?.label}
                  </p>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-6">
          <p className="text-[11px] leading-relaxed text-muted">
            Status labels are a reading aid, not a certification. “Shipped” refers to public
            repository evidence; it does not imply production scale.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
