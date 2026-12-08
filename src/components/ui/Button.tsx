import { useEffect, useRef } from "react";
import { ArrowUpRightIcon } from "../icons/SvgIcons";
import "./ui.css";

interface ButtonProps {
  label: string;
  href: string;
  variant?: "primary-dark" | "primary-light" | "secondary-dark" | "secondary-light";
  newTab?: boolean;
  className?: string;
}

export function Button({
  label,
  href,
  variant = "primary-dark",
  newTab = true,
  className = "",
}: ButtonProps) {
  const labelRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = labelRef.current;
    const anchor = wrapRef.current;
    if (!el || !anchor) return;

    const updateWidth = () => {
      anchor.style.setProperty("--label-width", `${el.getBoundingClientRect().width}px`);
    };

    updateWidth();
    if ("fonts" in document) {
      document.fonts.ready.then(updateWidth);
    }

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [label]);

  const isPrimary =
    variant === "primary-dark" || variant === "primary-light";

  return (
    <a
      ref={wrapRef}
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`cs-btn cs-btn--${variant} ${className}`.trim()}
    >
      {isPrimary && (
        <span className="cs-btn__icon-circle" aria-hidden="true">
          <ArrowUpRightIcon size={16} />
        </span>
      )}
      <span
        ref={labelRef}
        className="cs-btn__label-wrap text-body-md"
      >
        {label}
      </span>
    </a>
  );
}
