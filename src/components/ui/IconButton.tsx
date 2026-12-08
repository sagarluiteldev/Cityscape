import type { ReactNode } from "react";
import "./ui.css";

interface IconButtonProps {
  href: string;
  label: string;
  icon: ReactNode;
  size?: "lg" | "md" | "sm";
  newTab?: boolean;
  className?: string;
}

export function IconButton({
  href,
  label,
  icon,
  size = "md",
  newTab = false,
  className = "",
}: IconButtonProps) {
  return (
    <a
      href={href}
      aria-label={label}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`cs-icon-btn cs-icon-btn--${size} ${className}`.trim()}
    >
      {icon}
    </a>
  );
}
