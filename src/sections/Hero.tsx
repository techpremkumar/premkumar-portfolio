import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import type { MouseEvent } from "react";
import { EASE } from "@/animations/variants";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { Magnetic } from "@/components/Magnetic";
import { SocialLinks } from "@/components/SocialLinks";
import { useIntro } from "@/context/IntroContext";
import { profile } from "@/data/profile";

const lines = [
  ["Engineering", "Ideas"],
  ["Into", "Intelligent"],
  ["Systems."],
];

const marquee = [
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "Redis",
  "LangChain",
  "Pinecone",
  "Gemini",
  "Docker",
  "REST APIs",
  "System Design",
];

const wordVariants = {
  hidden: { y: "115%", opacity: 0 },
  visible: (index: number) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: EASE, delay: 0.1 + index * 0.075 },
  }),
};

const fadeVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: 0.5 + index * 0.09 },
  }),
};

export const Hero = () => {
  const { introDone } = useIntro();
  const reduce = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(mouseY, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(mouseX, { stiffness: 120, damping: 18 });

  const onPanelMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px * 9);
    mouseY.set(py * -7);
  };

  const resetPanel = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  let wordIndex = 0;

  return (
    <section id="home" className="relative overflow-hidden noise-overlay">
      <AmbientBackdrop variant="hero" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-center pb-20 pt-28 sm:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              custom={0}
              variants={fadeVariants}
              initial="hidden"
              animate={introDone ? "visible" : "hidden"}
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-success/20 bg-success/[0.06] px-3.5 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-success/90">
                  {profile.availability}
                </span>
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-display-xl font-semibold text-primary">
              {lines.map((line, lineIndex) => (
                <span key={lineIndex} className="block overflow-hidden pb-1">
                  {line.map((word, index) => {
                    const custom = wordIndex++;
                    const isAccent = word === "Intelligent";
                    return (
                      <span key={`${word}-${index}`} className="inline-block overflow-hidden">
                        <motion.span
                          className={`inline-block pr-[0.22em] ${
                            isAccent ? "text-gradient" : ""
                          } ${index === line.length - 1 ? "pr-0" : ""}`}
                          custom={custom}
                          variants={wordVariants}
                          initial="hidden"
                          animate={introDone ? "visible" : "hidden"}
                        >
                          {word}
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.div
              custom={1}
              variants={fadeVariants}
              initial="hidden"
              animate={introDone ? "visible" : "hidden"}
            >
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.summary}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted/80">
                {profile.statement}
              </p>
            </motion.div>

            <motion.div
              custom={2}
              variants={fadeVariants}
              initial="hidden"
              animate={introDone ? "visible" : "hidden"}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a href="#projects" className="btn-primary group">
                  Explore projects
                  <ArrowDown
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>
              <Magnetic strength={0.16}>
                <a
                  href={profile.resumeUrl || profile.resumeRequestUrl}
                  {...(profile.resumeUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="btn-ghost"
                >
                  {profile.resumeUrl ? (
                    <Download size={15} aria-hidden="true" />
                  ) : (
                    <Mail size={15} aria-hidden="true" />
                  )}
                  {profile.resumeUrl ? "View resume" : "Request resume"}
                </a>
              </Magnetic>
              <a
                href="#contact"
                className="link-underline ml-1 hidden px-2 py-3 text-sm font-medium text-muted transition-colors hover:text-primary sm:inline-flex"
              >
                Contact me
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              custom={3}
              variants={fadeVariants}
              initial="hidden"
              animate={introDone ? "visible" : "hidden"}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <SocialLinks links={profile.socials} size="sm" />
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <MapPin size={13} aria-hidden="true" />
                {profile.location}
              </span>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 1, ease: EASE, delay: 0.45 }}
              className="relative mx-auto max-w-[30rem] lg:mr-0"
            >
              <div className="perspective-1000">
                <motion.div
                  onMouseMove={onPanelMove}
                  onMouseLeave={resetPanel}
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="card-surface overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/[0.07]" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.1em] text-muted">engineer.ts</span>
                    <span className="font-mono text-[9px] text-muted/60">TS</span>
                  </div>

                  <div className="overflow-x-auto p-5 font-mono text-[11px] leading-[1.95] text-muted sm:text-[12px]">
                    <p>
                      <span className="text-violet-soft">const</span>{" "}
                      <span className="text-accent">engineer</span>{" "}
                      <span className="text-muted/70">=</span> <span className="text-muted/70">{"{"}</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-primary/85">name</span>
                      <span className="text-muted/60">:</span>{" "}
                      <span className="text-success">&quot;Premkumar V&quot;</span>
                      <span className="text-muted/60">,</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-primary/85">role</span>
                      <span className="text-muted/60">:</span>{" "}
                      <span className="text-success">&quot;Java Full Stack Developer&quot;</span>
                      <span className="text-muted/60">,</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-primary/85">focus</span>
                      <span className="text-muted/60">:</span>{" "}
                      <span className="text-muted/60">[</span>
                      <span className="text-success">&quot;Backend&quot;</span>
                      <span className="text-muted/60">, </span>
                      <span className="text-success">&quot;Distributed Systems&quot;</span>
                      <span className="text-muted/60">, </span>
                      <span className="text-success">&quot;Applied AI&quot;</span>
                      <span className="text-muted/60">]</span>
                      <span className="text-muted/60">,</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-primary/85">stack</span>
                      <span className="text-muted/60">:</span> <span className="text-muted/60">{"{"}</span>
                    </p>
                    <p className="pl-8">
                      <span className="text-accent/90">backend</span>
                      <span className="text-muted/60">:</span>{" "}
                      <span className="text-muted/60">[</span>
                      <span className="text-success">&quot;Spring Boot&quot;</span>
                      <span className="text-muted/60">, </span>
                      <span className="text-success">&quot;PostgreSQL&quot;</span>
                      <span className="text-muted/60">]</span>
                      <span className="text-muted/60">,</span>
                    </p>
                    <p className="pl-8">
                      <span className="text-accent/90">ai</span>
                      <span className="text-muted/60">:</span>{" "}
                      <span className="text-muted/60">[</span>
                      <span className="text-success">&quot;LangChain&quot;</span>
                      <span className="text-muted/60">, </span>
                      <span className="text-success">&quot;RAG&quot;</span>
                      <span className="text-muted/60">]</span>
                      <span className="text-muted/60">,</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-muted/60">{"}"},</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-primary/85">learning</span>
                      <span className="text-muted/60">:</span>{" "}
                      <span className="text-muted/60">[</span>
                      <span className="text-success">&quot;Spring AI&quot;</span>
                      <span className="text-muted/60">, </span>
                      <span className="text-success">&quot;MCP&quot;</span>
                      <span className="text-muted/60">]</span>
                      <span className="text-muted/60">,</span>
                    </p>
                    <p>
                      <span className="text-muted/60">{"}"};</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                      open_to_work
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
                      Chennai, IN
                    </span>
                  </div>
                </motion.div>
              </div>

              <motion.span
                className="pointer-events-none absolute -top-4 left-5 hidden rounded-lg border border-accent/25 bg-ink-950/95 px-3 py-1.5 font-mono text-[10px] text-accent shadow-lg backdrop-blur xl:block"
                style={{ rotate: -4 }}
                animate={reduce ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                java
              </motion.span>
              <motion.span
                className="pointer-events-none absolute -top-4 right-5 hidden rounded-lg border border-violet/25 bg-ink-950/95 px-3 py-1.5 font-mono text-[10px] text-violet-soft shadow-lg backdrop-blur xl:block"
                style={{ rotate: 4 }}
                animate={reduce ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              >
                spring-boot
              </motion.span>
              <motion.span
                className="pointer-events-none absolute -bottom-4 left-1/2 hidden rounded-lg border border-white/10 bg-ink-950/95 px-3 py-1.5 font-mono text-[10px] text-muted shadow-lg backdrop-blur xl:block"
                style={{ rotate: 2, x: "-50%" }}
                animate={reduce ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              >
                postgresql
              </motion.span>
            </motion.div>
          </div>
        </div>

        <motion.div
          custom={4}
          variants={fadeVariants}
          initial="hidden"
          animate={introDone ? "visible" : "hidden"}
          className="mt-14 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-5"
        >
          <span className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-line">
              <ArrowDown size={11} aria-hidden="true" />
            </span>
            Scroll to explore
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
            {profile.specialization}
          </span>
        </motion.div>
      </div>

      <div className="relative overflow-hidden border-y border-white/[0.06] bg-ink-900/60 py-3.5 mask-fade-x">
        <div className="flex w-max animate-marquee items-center gap-8 pr-8">
          {[...marquee, ...marquee].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-8 font-mono text-[10px] uppercase tracking-[0.22em] text-muted/70"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-accent/40" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
