import "./ui.css";

interface CaptionProps {
  text: string;
  theme?: "dark" | "light";
  className?: string;
}

export function Caption({
  text,
  theme = "dark",
  className = "",
}: CaptionProps) {
  return (
    <div className={`cs-caption cs-caption--${theme} ${className}`.trim()}>
      <span className="cs-caption__dot pulse-dot" aria-hidden="true" />
      <span className="cs-caption__text text-body-xs">{text}</span>
    </div>
  );
}
