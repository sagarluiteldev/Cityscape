import { OFFER_DATA, SITE_INFO } from "../../data/apartment";
import { Button } from "../ui/Button";
import { Caption } from "../ui/Caption";
import "./sections.css";

export function OfferSection() {
  return (
    <section className="cs-offer surface-dark">
      <div className="section-container">
        <div className="cs-offer__card">
          <img
            src={OFFER_DATA.backgroundImage.src}
            alt={OFFER_DATA.backgroundImage.alt}
            className="cs-offer__bg reveal-scale-bg"
            draggable={false}
          />
          <div className="cs-offer__overlay" aria-hidden="true" />

          <div className="cs-offer__inner">
            <div className="cs-offer__head">
              <div className="reveal-fade">
                <Caption text={OFFER_DATA.caption} theme="light" />
              </div>
              <h2 className="cs-offer__title text-h2 reveal-words">
                {OFFER_DATA.heading}
              </h2>
            </div>

            <div className="reveal-fade">
              <Button
                label={OFFER_DATA.ctaLabel}
                href={SITE_INFO.airbnbUrl}
                variant="primary-light"
                newTab
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
