import { useEffect, useRef } from "react";
import { PRICING_DATA } from "../../data/apartment";
import "./sections.css";

interface ImagesTickerProps {
  grayscale?: boolean;
  speedPxPerSec?: number;
  className?: string;
}

export function ImagesTicker({
  grayscale = false,
  speedPxPerSec = 100,
  className = "",
}: ImagesTickerProps) {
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
  }, [speedPxPerSec]);

  const doubledPhotos = [...PRICING_DATA.photos, ...PRICING_DATA.photos];

  return (
    <div
      className={`cs-photos-marquee ${
        grayscale ? "cs-notfound__marquee" : ""
      } ${className}`.trim()}
      aria-label="Apartment interior photo strip"
    >
      <div className="cs-marquee-slot">
        <div className="cs-marquee-3d-wrap cs-marquee-3d-wrap--top reveal-marquee-top">
          <div className="cs-marquee-viewport">
            <div ref={trackRef} className="cs-marquee-row marquee-track-left">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  ref={dup === 0 ? groupRef : undefined}
                  className="cs-marquee-group"
                  aria-hidden={dup === 1}
                >
                  {doubledPhotos.map((photo, index) => (
                    <div
                      key={`${dup}-${index}`}
                      className={`cs-marquee-photo cs-marquee-photo--${photo.ratio}`}
                    >
                      <img src={photo.src} alt={photo.alt} draggable={false} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
