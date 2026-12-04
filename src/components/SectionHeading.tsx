import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) => (
  <Reveal
    className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"} ${className}`}
  >
    <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
      <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
      <span className="eyebrow">{eyebrow}</span>
    </div>
    <h2 className="mt-5 text-display-md font-semibold text-primary">{title}</h2>
    {description ? (
      <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
    ) : null}
  </Reveal>
);
