import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { EASE } from "@/animations/variants";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/data/profile";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const isHome = location.pathname === "/";
  const sectionActive = useActiveSection(
    [...navItems.map((item) => item.id)],
    isHome,
  );
  const active = isHome
    ? sectionActive
    : location.pathname.startsWith("/work")
      ? "projects"
      : "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const goTo = (event: MouseEvent, id: string) => {
    event.preventDefault();
    setOpen(false);
    if (!isHome) {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-expo ${
          scrolled || open
            ? "border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-3"
            onClick={(event) => {
              if (isHome) {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
              }
            }}
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-line bg-ink-800 text-sm font-semibold tracking-tight transition-colors duration-300 group-hover:border-accent/40">
              <span className="text-gradient-accent">PV</span>
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-medium text-primary">Premkumar V</span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Java · Backend · AI
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-line bg-ink-900/50 p-1 backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => goTo(event, item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-muted hover:text-primary"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full border border-accent/20 bg-accent/[0.09]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-xs font-medium text-primary transition-all duration-300 hover:border-accent/40 hover:bg-accent/[0.08] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.03] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <motion.span
                className="absolute h-px w-4 bg-primary"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
              <motion.span
                className="absolute h-px w-4 bg-primary"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-ink-950/95 px-6 pb-10 pt-20 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-20" aria-hidden="true" />
            <nav aria-label="Mobile" className="relative flex flex-1 flex-col justify-center">
              <ul className="space-y-1">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.04 + index * 0.045 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => goTo(event, item.id)}
                      className="group flex items-baseline justify-between border-b border-white/[0.06] py-2.5"
                    >
                      <span className="font-display text-[1.5rem] font-medium tracking-tight text-primary transition-colors group-hover:text-accent sm:text-3xl">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-muted">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="relative flex flex-col gap-4 border-t border-white/[0.06] pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {profile.availability}
              </p>
              <SocialLinks links={profile.socials} size="sm" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
