import { BrainCircuit, Compass, MapPin, Network, Server } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const focusIcons = [Server, BrainCircuit, Network];

export const About = () => (
  <section id="about" className="section-pad relative overflow-hidden">
    <div className="shell">
      <SectionHeading
        eyebrow="02 — About"
        title={
          <>
            Backend first. <span className="text-muted">AI aware.</span>
          </>
        }
        description="A short account of how I work, what I'm building, and where I'm directing my energy next."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:mx-0">
            <div
              className="absolute -inset-3 rounded-[2.1rem] border border-white/[0.07]"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.8rem] border border-line bg-ink-800">
              <img
                src="/images/prem.jpg"
                alt="Portrait of Premkumar V in a charcoal suit"
                width={1000}
                height={1250}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-expo hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-ink-950/80 p-4 backdrop-blur-md">
                <p className="font-display text-lg font-medium text-primary">{profile.name}</p>
                <p className="mt-0.5 text-xs text-muted">{profile.specialization}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/80">
                  <MapPin size={11} aria-hidden="true" />
                  {profile.location}
                </p>
              </div>
            </div>
            <div className="absolute -right-2 top-5 rounded-xl border border-accent/25 bg-ink-900/95 px-3.5 py-2 shadow-xl backdrop-blur sm:-right-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                B.Tech · AI &amp; DS
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-muted">2022 — 2026</p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xl leading-relaxed text-primary/90 sm:text-[1.35rem] sm:leading-relaxed">
              {profile.about.lead}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{profile.about.body}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{profile.about.closing}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-9 grid grid-cols-3 gap-3">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 text-center sm:text-left"
                >
                  <dt className="order-2 mt-1 text-[11px] leading-snug text-muted">{stat.label}</dt>
                  <dd className="order-1 font-display text-2xl font-semibold text-primary sm:text-[1.75rem]">
                    {stat.value}
                  </dd>
                  <dd className="order-3 mt-1.5 hidden font-mono text-[9px] text-muted sm:block">{stat.hint}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {profile.focusAreas.map((area, index) => {
              const Icon = focusIcons[index] ?? Server;
              return (
                <Reveal key={area.title} delay={0.05 * index}>
                  <div className="group h-full rounded-2xl border border-white/[0.07] bg-ink-850/60 p-4 transition-all duration-300 hover:border-accent/25 hover:bg-ink-800/80">
                    <Icon
                      size={18}
                      className="text-accent/80 transition-transform duration-300 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-display text-sm font-medium text-primary">{area.title}</h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{area.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <Compass size={12} aria-hidden="true" />
                Currently exploring
              </span>
              {profile.currentlyExploring.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
