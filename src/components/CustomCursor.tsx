import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const CustomCursor = () => {
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduce = useReducedMotion();
  const enabled = finePointer && !reduce;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 42, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 500, damping: 42, mass: 0.35 });

  const [visible, setVisible] = useState(false);
  const [pointer, setPointer] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      setPointer(Boolean(target?.closest("a, button, [role='button'], input, textarea, select")));
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[300] hidden md:block" aria-hidden="true">
      <motion.div className="absolute" style={{ x: springX, y: springY }}>
        <motion.span
          className="absolute -ml-[3px] -mt-[3px] block h-1.5 w-1.5 rounded-full bg-accent"
          animate={{ scale: pointer ? 0 : pressed ? 0.6 : 1, opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
        <motion.span
          className="absolute -left-[18px] -top-[18px] block h-9 w-9 rounded-full border border-white/35"
          animate={{
            scale: pointer ? 1.7 : pressed ? 0.8 : 1,
            opacity: visible ? 1 : 0,
            borderColor: pointer ? "rgba(56,189,248,0.65)" : "rgba(255,255,255,0.35)",
            backgroundColor: pointer ? "rgba(56,189,248,0.06)" : "rgba(56,189,248,0)",
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
    </div>
  );
};
