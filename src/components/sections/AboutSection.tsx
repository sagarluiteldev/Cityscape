import { useEffect, useRef } from "react";
import { ABOUT_DATA, type BigPillItem } from "../../data/apartment";
import { AppIcon, PhoneCallIcon } from "../icons/SvgIcons";
import { IconButton } from "../ui/IconButton";
import "./sections.css";

function PillMarqueeRow({
  items,
  direction,
  speedPxPerSec = 75,
}: {
  items: BigPillItem[];
  direction: "left" | "right";
  speedPxPerSec?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const updateDuration = () => {
      const width = group.getBoundingClientRect().width;
      if (width > 0) {
        track.style.setProperty("--marquee-duration", `${width / speedPxPerSec}s`);
      }
    };

    updateDuration();
    const observer = new ResizeObserver(updateDuration);
    observer.observe(group);
    return () => observer.disconnect();
  }, [speedPxPerSec, items.length]);

  // Double items inside each of the 2 seamless halves so 4K/ultrawide screens never see a gap
  const doubledItems = [...items, ...items];

  const isTopFlip = direction === "left";

  return (
    <div className="cs-marquee-slot">
      <div
        className={`cs-marquee-3d-wrap ${
          isTopFlip
            ? "cs-marquee-3d-wrap--top reveal-marquee-top"
            : "cs-marquee-3d-wrap--bottom reveal-marquee-bottom"
        }`}
      >
        <div className="cs-marquee-viewport">
          <div
            ref={trackRef}
            className={`cs-marquee-row ${
              isTopFlip ? "marquee-track-left" : "marquee-track-right"
            }`}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                ref={dup === 0 ? groupRef : undefined}
                className="cs-marquee-group"
                aria-hidden={dup === 1}
              >
                {doubledItems.map((pill, idx) => (
                  <div key={`${dup}-${idx}-${pill.label}`} className="cs-big-pill">
                    <span className="cs-big-pill__icon" aria-hidden="true">
                      <AppIcon name={pill.icon} size={24} />
                    </span>
                    <span className="text-h3">{pill.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  const { host, quote, row1Pills, row2Pills } = ABOUT_DATA;

  return (
    <section id="about" className="cs-about">
      <div className="section-container">
        <div className="cs-about__content">
          <div className="cs-host-card reveal-fade">
            <div className="cs-host-card__left">
              <div className="cs-host-card__avatar-wrap">
                <img
                  src={host.avatar}
                  alt={host.name}
                  className="cs-host-card__avatar"
                  draggable={false}
                />
                <span className="cs-host-card__status-wrap" aria-hidden="true">
                  <span className="cs-host-card__status-dot pulse-dot" />
                </span>
              </div>
              <div>
                <p className="text-body-md">{host.name}</p>
                <p className="cs-host-card__role text-body-xs">{host.role}</p>
              </div>
            </div>

            <IconButton
              href={host.phoneHref}
              label={`Call host ${host.name}`}
              icon={<PhoneCallIcon size={16} />}
              size="sm"
            />
          </div>

          <p className="cs-about__quote text-body-lg reveal-chars">{quote}</p>
        </div>
      </div>

      <div className="cs-big-pills-marquee" aria-label="Apartment highlights">
        <PillMarqueeRow items={row1Pills} direction="left" speedPxPerSec={75} />
        <PillMarqueeRow items={row2Pills} direction="right" speedPxPerSec={75} />
      </div>
    </section>
  );
}
