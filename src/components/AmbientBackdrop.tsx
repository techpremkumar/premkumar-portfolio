interface AmbientBackdropProps {
  variant?: "hero" | "section";
  className?: string;
}

export const AmbientBackdrop = ({ variant = "section", className = "" }: AmbientBackdropProps) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
    <div
      className={`absolute inset-0 grid-lines ${variant === "hero" ? "grid-fade opacity-70 animate-grid-pan" : "opacity-[0.22]"}`}
      style={
        variant === "section"
          ? {
              maskImage: "radial-gradient(ellipse 60% 50% at 50% 0%, #000 10%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 50% at 50% 0%, #000 10%, transparent 75%)",
            }
          : undefined
      }
    />
    <div
      className={`absolute rounded-full bg-accent/[0.09] blur-[120px] ${
        variant === "hero"
          ? "-top-40 left-[8%] h-[30rem] w-[30rem] sm:h-[38rem] sm:w-[38rem]"
          : "-top-24 right-[12%] h-[22rem] w-[22rem]"
      }`}
    />
    <div
      className={`absolute rounded-full bg-violet/[0.08] blur-[120px] ${
        variant === "hero"
          ? "bottom-[-10rem] right-[4%] h-[26rem] w-[26rem]"
          : "bottom-0 left-[4%] h-[20rem] w-[20rem]"
      }`}
    />
  </div>
);
