import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { EASE } from "@/animations/variants";

interface PreloaderProps {
  onComplete: () => void;
}

const letters = "PREMKUMAR".split("");

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(onComplete, reduce ? 620 : 1850);
    return () => window.clearTimeout(timer);
  }, [onComplete, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-ink-950"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: reduce ? 0.2 : 0.85, ease: EASE }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.35]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[110px]" aria-hidden="true" />

      <div className="relative flex items-baseline overflow-hidden px-6">
        {letters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            className="block font-display text-[clamp(1.9rem,7.5vw,4.6rem)] font-semibold leading-none tracking-[-0.03em] text-primary"
            initial={reduce ? { opacity: 0 } : { y: "115%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reduce ? 0.2 : 0.85,
              ease: EASE,
              delay: reduce ? 0 : 0.06 + index * 0.045,
            }}
          >
            {letter}
          </motion.span>
        ))}
        <motion.span
          className="ml-3 block font-display text-[clamp(1.9rem,7.5vw,4.6rem)] font-semibold leading-none text-accent"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: reduce ? 0 : 0.55 }}
        >
          V
        </motion.span>
      </div>

      <div className="relative mt-10 h-px w-52 overflow-hidden bg-white/10">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-accent to-violet"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: reduce ? 0.2 : 1.5, ease: EASE, delay: reduce ? 0 : 0.25 }}
        />
      </div>

      <div className="absolute inset-x-0 bottom-8 flex items-center justify-between px-6 sm:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
          Portfolio / 2026
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted animate-blink">
          Loading
        </span>
      </div>
    </motion.div>
  );
};
