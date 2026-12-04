import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/animations/variants";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

export const Reveal = ({
  children,
  delay = 0,
  y = 26,
  className,
  once = true,
  amount = 0.2,
}: RevealProps) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.75, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
};
