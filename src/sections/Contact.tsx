import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { EASE } from "@/animations/variants";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const roles = [
  "Java Developer",
  "Java Full Stack Developer",
  "Backend Engineer",
  "Software Development Engineer",
  "AI Engineering",
];

export const Contact = () => {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "opened" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 20)
      next.message = "Please add a little more detail (at least 20 characters).";
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Premkumar,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    );
    try {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("opened");
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" aria-hidden="true" />
      <div className="shell">
        <SectionHeading
          eyebrow="08 — Contact"
          title={
            <>
              Let&apos;s build something <span className="text-gradient">reliable.</span>
            </>
          }
          description="Open to software engineering roles and conversations where backend depth and practical AI meet."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-white/[0.07] bg-ink-850/60 p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/[0.06] px-3 py-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-success/90">
                    Available
                  </span>
                </span>

                <h3 className="mt-6 font-display text-2xl font-semibold leading-snug text-primary sm:text-[1.7rem]">
                  A role, a system, or a problem worth solving?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  The fastest route is email. I read everything and reply when there is something
                  concrete to discuss.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[12.5px] font-semibold text-ink-950 transition-colors hover:bg-accent-soft"
                  >
                    <Mail size={14} aria-hidden="true" />
                    {profile.email}
                    <ArrowUpRight
                      size={13}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2.5 text-[11.5px] text-muted transition-colors hover:border-white/25 hover:text-primary"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="mt-6">
                  <p className="tech-label">Roles I&apos;m targeting</p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {roles.map((role) => (
                      <li
                        key={role}
                        className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[9.5px] text-muted"
                      >
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href={profile.resumeUrl || profile.resumeRequestUrl}
                  {...(profile.resumeUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-primary transition-colors hover:border-accent/30 hover:bg-accent/[0.04]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText size={15} className="text-accent" aria-hidden="true" />
                    {profile.resumeUrl ? "View resume" : "Request resume"}
                  </span>
                  <ArrowUpRight size={14} className="text-muted" aria-hidden="true" />
                </a>
                <SocialLinks links={profile.socials} size="sm" />
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                  {profile.location}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="card-surface h-full p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="tech-label">Start a conversation</p>
                  <h3 className="mt-2 font-display text-xl font-medium text-primary">
                    Send a message
                  </h3>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-accent">
                  <Send size={15} aria-hidden="true" />
                </span>
              </div>

              <form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-[11.5px] font-medium text-primary/80">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-primary placeholder:text-muted/50 transition-colors focus:outline-none ${
                        errors.name ? "border-red-400/50" : "border-line focus:border-accent/50"
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name ? (
                      <p id="name-error" className="mt-1.5 text-[11px] text-red-400">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-[11.5px] font-medium text-primary/80">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-primary placeholder:text-muted/50 transition-colors focus:outline-none ${
                        errors.email ? "border-red-400/50" : "border-line focus:border-accent/50"
                      }`}
                      placeholder="you@company.com"
                    />
                    {errors.email ? (
                      <p id="email-error" className="mt-1.5 text-[11px] text-red-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-[11.5px] font-medium text-primary/80">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : "message-hint"}
                    className={`w-full resize-none rounded-xl border bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-primary placeholder:text-muted/50 transition-colors focus:outline-none ${
                      errors.message ? "border-red-400/50" : "border-line focus:border-accent/50"
                    }`}
                    placeholder="What are you building, and where could I help?"
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-1.5 text-[11px] text-red-400">
                      {errors.message}
                    </p>
                  ) : (
                    <p id="message-hint" className="mt-1.5 text-[10.5px] text-muted">
                      At least 20 characters. This form opens your email client — nothing is stored
                      on a server.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="btn-primary group w-full sm:w-auto">
                    Open email draft
                    <Send
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <p className="text-[10.5px] leading-relaxed text-muted sm:max-w-[15rem] sm:text-right">
                    Or email directly at{" "}
                    <a href={`mailto:${profile.email}`} className="text-accent/80 hover:text-accent">
                      {profile.email}
                    </a>
                  </p>
                </div>

                <div aria-live="polite" className="min-h-[1.25rem]">
                  <AnimatePresence mode="wait">
                    {status === "opened" ? (
                      <motion.p
                        key="opened"
                        initial={{ opacity: 0, y: reduce ? 0 : 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="inline-flex items-center gap-2 text-[11.5px] text-success"
                      >
                        <Check size={13} aria-hidden="true" />
                        Email draft opened. If nothing happened, use the direct address above.
                      </motion.p>
                    ) : null}
                    {status === "error" ? (
                      <motion.p
                        key="error"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-[11.5px] text-red-400"
                      >
                        Could not open your email client. Please use the direct address.
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
