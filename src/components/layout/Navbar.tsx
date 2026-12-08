import { useEffect, useId, useRef, useState } from "react";
import { NAV_CTA, NAV_LINKS, SITE_INFO } from "../../data/apartment";
import { BuildingsIcon, CaretRightIcon, PhoneCallIcon } from "../icons/SvgIcons";
import { IconButton } from "../ui/IconButton";
import { ImageButton } from "../ui/ImageButton";
import "./layout.css";

interface NavbarProps {
  variant?: "hero" | "internal";
}

export function Navbar({ variant = "hero" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const drawerId = useId();
  const showActions = variant === "hero";

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    window.setTimeout(() => setIsOpen(false), 100);
  };

  return (
    <header
      ref={navRef}
      className={`cs-nav-wrapper ${
        variant === "internal" ? "cs-nav-bar--internal" : ""
      }`}
    >
      <div className="cs-nav-bar">
        <a href="/" className="cs-brand-link" aria-label={SITE_INFO.brand}>
          <BuildingsIcon size={16} />
          <span className="text-body-sm">{SITE_INFO.brand}</span>
        </a>

        {showActions && (
          <div className="cs-nav-actions">
            <IconButton
              href={SITE_INFO.phoneHref}
              label={`Call ${SITE_INFO.phoneDisplay}`}
              icon={<PhoneCallIcon size={16} />}
              size="md"
            />

            <button
              type="button"
              className={`cs-menu-btn ${isOpen ? "cs-menu-btn--open" : ""}`}
              aria-expanded={isOpen}
              aria-controls={drawerId}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <span className="cs-menu-btn__lines" aria-hidden="true">
                <span className="cs-menu-btn__line cs-menu-btn__line--top" />
                <span className="cs-menu-btn__line cs-menu-btn__line--mid" />
                <span className="cs-menu-btn__line cs-menu-btn__line--bot" />
              </span>
            </button>
          </div>
        )}
      </div>

      {showActions && (
        <nav
          id={drawerId}
          aria-label="Primary"
          className={`cs-nav-drawer ${isOpen ? "cs-nav-drawer--open" : ""}`}
          aria-hidden={!isOpen}
        >
          <div className="cs-nav-grid">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="cs-nav-item"
                tabIndex={isOpen ? 0 : -1}
                onClick={handleLinkClick}
              >
                <span className="cs-nav-item__title text-body-md">
                  {item.label}
                </span>
                {item.subtitle && (
                  <span className="cs-nav-item__subtitle text-body-xs">
                    {item.subtitle}
                  </span>
                )}
                <span className="cs-nav-item__caret" aria-hidden="true">
                  <CaretRightIcon size={14} />
                </span>
              </a>
            ))}
          </div>

          <ImageButton
            label={NAV_CTA.label}
            href={NAV_CTA.href}
            imageSrc={NAV_CTA.image}
            imageAlt={NAV_CTA.imageAlt}
            newTab
            onClick={handleLinkClick}
          />
        </nav>
      )}
    </header>
  );
}
