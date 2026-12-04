import type { ProjectStatus } from "@/data/projects";

const tone: Record<ProjectStatus, { dot: string; text: string; border: string; bg: string }> = {
  verified: {
    dot: "bg-success",
    text: "text-success",
    border: "border-success/25",
    bg: "bg-success/[0.07]",
  },
  pending: {
    dot: "bg-warning",
    text: "text-warning",
    border: "border-warning/25",
    bg: "bg-warning/[0.07]",
  },
  design: {
    dot: "bg-violet-soft",
    text: "text-violet-soft",
    border: "border-violet/25",
    bg: "bg-violet/[0.09]",
  },
};

interface StatusPillProps {
  status: ProjectStatus;
  label: string;
  className?: string;
}

export const StatusPill = ({ status, label, className = "" }: StatusPillProps) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${tone[status].border} ${tone[status].bg} ${tone[status].text} ${className}`}
  >
    <span className={`status-dot ${tone[status].dot}`} aria-hidden="true" />
    {label}
  </span>
);
