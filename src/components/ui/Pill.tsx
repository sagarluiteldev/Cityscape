import { ArrowUpRightIcon, MapPinIcon } from "../icons/SvgIcons";
import "./ui.css";

interface PillProps {
  text: string;
  href: string;
  newTab?: boolean;
  className?: string;
}

export function Pill({
  text,
  href,
  newTab = true,
  className = "",
}: PillProps) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`cs-pill ${className}`.trim()}
    >
      <MapPinIcon size={14} />
      <span className="text-micro">{text}</span>
      <span className="cs-pill__arrow" aria-hidden="true">
        <ArrowUpRightIcon size={14} />
      </span>
    </a>
  );
}
