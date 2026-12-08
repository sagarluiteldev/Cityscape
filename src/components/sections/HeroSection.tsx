import { HERO_DATA, SITE_INFO } from "../../data/apartment";
import { LaurelLeft, LaurelRight, MapTrifoldIcon, Star2Icon } from "../icons/SvgIcons";
import { Navbar } from "../layout/Navbar";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { Pill } from "../ui/Pill";
import "./sections.css";

export function HeroSection() {
  const { reputation } = HERO_DATA;

  return (
    <section className="cs-hero">
      <div className="section-container cs-hero__container">
        <div className="cs-hero__grid">
          <div className="cs-hero__left">
            <Navbar variant="hero" />

            <div className="cs-hero__center">
              <div className="cs-hero__top-copy">
                <div className="hero-reveal-pill">
                  <Pill text={HERO_DATA.locationPill} href={SITE_INFO.mapsUrl} newTab />
                </div>

                <h1 className="cs-hero__title text-h1 hero-reveal-title">
                  {HERO_DATA.heading}
                </h1>

                <div className="cs-hero__social-proof hero-reveal-proof">
                  <div className="cs-hero__avatars" aria-hidden="true">
                    {HERO_DATA.guestAvatars.map((avatar, index) => (
                      <img
                        key={avatar.src}
                        src={avatar.src}
                        alt={avatar.alt}
                        className={`cs-hero__avatar cs-hero__avatar--${index + 1}`}
                        draggable={false}
                      />
                    ))}
                  </div>
                  <p className="cs-hero__proof-text text-micro">
                    {HERO_DATA.socialProof}
                  </p>
                </div>
              </div>

              <div className="hero-reveal-cta">
                <Button
                  label={HERO_DATA.ctaLabel}
                  href={SITE_INFO.airbnbUrl}
                  variant="primary-dark"
                  newTab
                />
              </div>
            </div>

            <div className="cs-reputation hero-reveal-reputation">
              <div className="cs-reputation__badge">
                <LaurelLeft className="cs-reputation__laurel" />
                <p className="cs-reputation__badge-text text-body-md">
                  Guest
                  <br />
                  favorite
                </p>
                <LaurelRight className="cs-reputation__laurel" />
              </div>

              <div className="cs-reputation__metrics">
                <div className="cs-reputation__metric hidden-mobile">
                  <AnimatedCounter
                    end={reputation.replyRate}
                    suffix={reputation.replySuffix}
                    delayMs={1200}
                    durationMs={2000}
                    className="text-body-lg"
                  />
                  <p className="cs-reputation__label text-body-xs">
                    {reputation.replyLabel}
                  </p>
                </div>

                <div className="cs-reputation__divider hidden-mobile" />

                <div className="cs-reputation__metric">
                  <AnimatedCounter
                    end={reputation.rating}
                    decimals={2}
                    delayMs={1200}
                    durationMs={2000}
                    className="text-body-lg"
                  />
                  <div className="cs-reputation__stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star2Icon key={index} size={12} />
                    ))}
                  </div>
                </div>

                <div className="cs-reputation__divider hidden-mobile" />

                <div className="cs-reputation__metric hidden-mobile">
                  <AnimatedCounter
                    end={reputation.reviews}
                    delayMs={1200}
                    durationMs={2000}
                    className="text-body-lg"
                  />
                  <p className="cs-reputation__label text-body-xs">
                    {reputation.reviewsLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="cs-hero__right">
            <img
              src={HERO_DATA.image.src}
              alt={HERO_DATA.image.alt}
              className="cs-hero__bg-img hero-reveal-media-img"
              draggable={false}
            />

            <div className="cs-hero__map-btn">
              <IconButton
                href={SITE_INFO.mapsUrl}
                label="View location on Google Maps"
                icon={<MapTrifoldIcon size={24} />}
                size="lg"
                newTab
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
