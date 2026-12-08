import { ArrowUpRightIcon } from "../icons/SvgIcons";
import "./ui.css";

interface ImageButtonProps {
  label: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  newTab?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ImageButton({
  label,
  href,
  imageSrc,
  imageAlt,
  newTab = true,
  onClick,
  className = "",
}: ImageButtonProps) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={`cs-img-btn ${className}`.trim()}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        className="cs-img-btn__bg"
        draggable={false}
      />
      <div className="cs-img-btn__scrim" aria-hidden="true" />
      <div className="cs-img-btn__content">
        <span className="text-body-lg">{label}</span>
        <span className="cs-img-btn__arrows" aria-hidden="true">
          <span className="cs-img-btn__arrow cs-img-btn__arrow--out">
            <ArrowUpRightIcon size={24} />
          </span>
          <span className="cs-img-btn__arrow cs-img-btn__arrow--in">
            <ArrowUpRightIcon size={24} />
          </span>
        </span>
      </div>
    </a>
  );
}
