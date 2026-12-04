import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Send,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { EASE } from "@/animations/variants";
import { Counter } from "@/components/Counter";
import { Heatmap } from "@/components/Heatmap";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { leetcode } from "@/data/leetcode";

const secondaryStats: {
  icon: LucideIcon;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}[] = [
  { icon: Trophy, label: "Global rank", value: leetcode.rank, prefix: "#" },
  { icon: Send, label: "Submissions · 1 yr", value: leetcode.submissionsPastYear },
  { icon: CalendarCheck, label: "Active days", value: leetcode.activeDays },
  { icon: Flame, label: "Max streak", value: leetcode.maxStreak, suffix: "d" },
];

const mediumPlusPercent = Math.round(
  ((leetcode.difficulty[1].solved + leetcode.difficulty[2].solved) / leetcode.total) * 100,
);

const languageMax = Math.max(...leetcode.languages.map((language) => language.solved));

export const Coding = () => {
  const reduce = useReducedMotion();

  return (
    <section id="coding" className="section-pad relative overflow-hidden">
      <div className="shell">
        <SectionHeading
          eyebrow="06 — Coding"
          title={
            <>
              238 problems. <span className="text-muted">Verified, not estimated.</span>
            </>
          }
          description="A live snapshot pulled from the LeetCode API on 4 December 2026. Contest rating is deliberately absent because none is available on the profile."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="card-surface relative h-full overflow-hidden p-6 sm:p-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-[70px]" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="tech-label">Problems solved</p>
                  <p className="mt-2 font-mono text-[10px] text-muted/70">All difficulties</p>
                </div>
                <span className="rounded-full border border-success/20 bg-success/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-success">
                  Verified
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between gap-5">
                <div>
                  <Counter
                    value={leetcode.total}
                    className="font-display text-[4.5rem] font-semibold leading-none tracking-tight text-primary sm:text-[5rem]"
                  />
                  <p className="mt-3 max-w-[13rem] text-xs leading-relaxed text-muted">
                    Solved in Java, C++, MySQL and Python. Consistency over intensity.
                  </p>
                </div>

                <div className="relative hidden h-32 w-32 shrink-0 sm:block">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="7" />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="url(#lc-ring)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={326.7}
                      initial={{ strokeDashoffset: 326.7 }}
                      whileInView={{
                        strokeDashoffset: 326.7 * (1 - mediumPlusPercent / 100),
                      }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
                    />
                    <defs>
                      <linearGradient id="lc-ring" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#38bdf8" />
                        <stop offset="1" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 grid place-items-center text-center">
                    <div>
                      <p className="font-display text-lg font-semibold text-primary">
                        {mediumPlusPercent}%
                      </p>
                      <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Medium+</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-5">
                {leetcode.difficulty.map((item) => (
                  <div key={item.label}>
                    <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      {item.label}
                    </p>
                    <p className="mt-1.5 font-display text-xl font-semibold text-primary">
                      {item.solved}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {secondaryStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.04} className="h-full">
                <div className="group card-surface h-full p-5 transition-colors duration-300 hover:border-accent/20">
                  <div className="flex items-center justify-between">
                    <stat.icon
                      size={16}
                      className="text-accent/70 transition-transform duration-300 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/60">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-2xl font-semibold text-primary sm:text-[1.85rem]">
                    <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] text-muted">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="lg:col-span-12">
            <div className="card-surface p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="tech-label">Difficulty distribution</p>
                <p className="font-mono text-[10px] text-muted/70">
                  {leetcode.difficulty.map((item) => `${item.label} ${item.solved}`).join(" · ")}
                </p>
              </div>
              <div className="mt-6 space-y-4">
                {leetcode.difficulty.map((item, index) => {
                  const percent = Math.round((item.solved / leetcode.total) * 100);
                  return (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-medium text-primary/85">{item.label}</span>
                        <span className="font-mono text-[10px] text-muted">
                          {item.solved} · {percent}%
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: item.color }}
                          initial={{ width: reduce ? `${percent}%` : "0%" }}
                          whileInView={{ width: `${percent}%` }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1.1, ease: EASE, delay: 0.15 + index * 0.12 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8">
            <div className="card-surface h-full p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="tech-label">Submission activity</p>
                <p className="font-mono text-[10px] text-muted/70">Last 12 months</p>
              </div>
              <div className="mt-5">
                <Heatmap />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-4">
            <div className="card-surface h-full p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <p className="tech-label">Language split</p>
                <span className="font-mono text-[10px] text-muted/70">
                  {leetcode.languages.length} langs
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {leetcode.languages.map((language, index) => (
                  <div key={language.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-primary/85">{language.name}</span>
                      <span className="font-mono text-[10px] text-muted">{language.solved}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-violet"
                        initial={{ width: reduce ? `${(language.solved / languageMax) * 100}%` : "0%" }}
                        whileInView={{ width: `${(language.solved / languageMax) * 100}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 1, ease: EASE, delay: 0.1 + index * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[10.5px] leading-relaxed text-muted/60">
                Counts reflect submissions accepted per language and can exceed unique problems.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <div className="card-surface h-full p-6 sm:p-7">
              <p className="tech-label">Achievement badges</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {leetcode.badges.map((badge) => (
                  <li
                    key={badge.name}
                    className="group flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-accent/25"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/20 bg-accent/[0.06]">
                      <Award
                        size={18}
                        className="text-accent transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-medium leading-snug text-primary">{badge.name}</p>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                        {badge.year}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <div className="card-surface flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="tech-label">Snapshot integrity</p>
                <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted">
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>
                    Verified from the public LeetCode GraphQL API on{" "}
                    <span className="text-primary/85">{leetcode.verifiedOn}</span>. Rank and streak
                    are point-in-time values and will drift.
                  </span>
                </p>
                <p className="mt-3 text-[11px] leading-relaxed text-muted/60">
                  {leetcode.maxStreakNote}. No contest rating is shown because none is available.
                </p>
              </div>
              <a
                href={leetcode.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-6 w-full justify-between"
              >
                View LeetCode profile
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
