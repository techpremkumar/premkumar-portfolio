import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { SocialLinks } from "@/components/SocialLinks";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";

export const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-900">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" aria-hidden="true" />
    <div className="shell flex flex-col gap-10 py-12">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
        <div className="max-w-sm">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-ink-800 font-semibold">
              <span className="text-gradient-accent text-xs">PV</span>
            </span>
            <span className="font-display text-lg font-semibold">Premkumar V</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Building reliable backend systems and intelligent software through Java, AI and engineering.
          </p>
          <SocialLinks links={profile.socials} size="sm" className="mt-5" />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2.5 sm:grid-cols-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Contact</span>
          <a href={`mailto:${profile.email}`} className="link-underline text-sm text-primary">
            {profile.email}
          </a>
          <span className="text-sm text-muted">{profile.location}</span>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-muted sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} Premkumar V. Designed and built from scratch.
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 transition-colors hover:border-accent/40 hover:text-primary"
        >
          Back to top
          <ArrowUp size={13} aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
);
