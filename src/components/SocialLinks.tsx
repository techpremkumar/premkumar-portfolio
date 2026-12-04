import { Code2, Github, Linkedin, Mail } from "lucide-react";
import type { SocialIcon, SocialLink } from "@/data/profile";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  mail: Mail,
} satisfies Record<SocialIcon, typeof Github>;

interface SocialLinksProps {
  links: SocialLink[];
  size?: "sm" | "md";
  className?: string;
  labels?: boolean;
}

export const SocialLinks = ({ links, size = "md", className = "", labels = false }: SocialLinksProps) => {
  const dimension = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const iconSize = size === "sm" ? 16 : 18;

  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {links.map((link) => {
        const Icon = iconMap[link.icon];
        const isExternal = link.icon !== "mail";
        return (
          <li key={link.label}>
            <a
              href={link.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={link.label}
              className={`group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/[0.03] text-muted transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/10 hover:text-accent ${
                labels ? "px-4 py-2.5 text-sm" : dimension
              }`}
            >
              <Icon size={iconSize} strokeWidth={1.75} aria-hidden="true" />
              {labels ? <span>{link.label}</span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
};
