import { Button } from "./Button";
import { Caption } from "./Caption";
import "./ui.css";

interface SectionHeadingProps {
  caption: string;
  title: string;
  theme?: "dark" | "light";
  layout?: "split" | "stacked-left" | "centered";
  ctaLabel?: string;
  ctaHref?: string;
  ctaNewTab?: boolean;
  className?: string;
}

export function SectionHeading({
  caption,
  title,
  theme = "dark",
  layout = "split",
  ctaLabel,
  ctaHref,
  ctaNewTab = true,
  className = "",
}: SectionHeadingProps) {
  const titleColor = theme === "light" ? "var(--color-white)" : "var(--color-black)";

  return (
    <div
      className={`cs-sec-heading cs-sec-heading--${layout} ${className}`.trim()}
    >
      <div className="cs-sec-heading__left">
        <div className="reveal-fade">
          <Caption text={caption} theme={theme} />
        </div>
        <h2
          className="cs-sec-heading__title text-h2 reveal-words"
          style={{ color: titleColor }}
        >
          {title}
        </h2>
      </div>
      {ctaLabel && ctaHref && (
        <div className="reveal-fade">
          <Button
            label={ctaLabel}
            href={ctaHref}
            newTab={ctaNewTab}
            variant={theme === "light" ? "primary-light" : "primary-dark"}
          />
        </div>
      )}
    </div>
  );
}
