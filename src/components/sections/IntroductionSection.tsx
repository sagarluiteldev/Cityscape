import { INTRO_DATA } from "../../data/apartment";
import { AppIcon } from "../icons/SvgIcons";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { Caption } from "../ui/Caption";
import "./sections.css";

export function IntroductionSection() {
  return (
    <section id="introduction" className="cs-intro surface-dark">
      <div className="cs-intro__bg-wrap" aria-hidden="true">
        <img
          src={INTRO_DATA.backgroundImage.src}
          alt={INTRO_DATA.backgroundImage.alt}
          className="cs-intro__bg-img parallax-intro-bg"
          draggable={false}
        />
        <div className="cs-intro__scrim" />
      </div>

      <div
        className="section-container"
        style={{ height: "100%", flex: "1 0 0", zIndex: 2 }}
      >
        <div className="cs-intro__inner">
          <div className="cs-intro__top">
            <div className="reveal-fade">
              <Caption text={INTRO_DATA.caption} theme="light" />
            </div>
            <h2 className="cs-intro__heading text-h2 reveal-words">
              {INTRO_DATA.heading}
            </h2>
          </div>

          <div className="cs-intro__bottom-grid">
            <div className="cs-intro-stats reveal-fade">
              {INTRO_DATA.metrics.map((metric, idx) => (
                <div key={metric.description} className="cs-intro-stat">
                  <div className="cs-intro-stat__left">
                    <AnimatedCounter
                      end={metric.value}
                      suffix={metric.suffix}
                      delayMs={200 + idx * 120}
                      className="cs-intro-stat__value text-display-lg"
                    />
                    <p className="cs-intro-stat__desc text-body-md">
                      {metric.description}
                    </p>
                  </div>
                  <div className="cs-intro-stat__icon">
                    <AppIcon name={metric.icon} size={24} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
