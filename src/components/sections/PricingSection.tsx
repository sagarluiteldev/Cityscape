import { PRICING_DATA, SITE_INFO } from "../../data/apartment";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { Button } from "../ui/Button";
import { Caption } from "../ui/Caption";
import { ImagesTicker } from "./ImagesTicker";
import "./sections.css";

export function PricingSection() {
  return (
    <section id="pricing" className="cs-pricing">
      <div className="section-container">
        <div className="cs-pricing__info">
          <div className="cs-pricing__head">
            <div className="reveal-fade">
              <Caption text={PRICING_DATA.caption} theme="light" />
            </div>

            <div className="cs-pricing__rate-block">
              <AnimatedCounter
                end={PRICING_DATA.price}
                prefix={PRICING_DATA.prefix}
                suffix={PRICING_DATA.suffix}
                className="text-display-lg"
              />
              <p className="cs-pricing__note text-body-lg reveal-chars">
                {PRICING_DATA.note}
              </p>
            </div>
          </div>

          <div className="reveal-fade">
            <Button
              label={PRICING_DATA.ctaLabel}
              href={SITE_INFO.airbnbUrl}
              variant="primary-light"
              newTab
            />
          </div>
        </div>
      </div>

      <ImagesTicker />
    </section>
  );
}
