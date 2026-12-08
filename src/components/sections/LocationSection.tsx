import { Fragment } from "react";
import { LOCATION_DATA, SITE_INFO } from "../../data/apartment";
import { SectionHeading } from "../ui/SectionHeading";
import "./sections.css";

export function LocationSection() {
  return (
    <section id="location" className="cs-location">
      <div className="section-container">
        <div className="cs-location__inner">
          <div className="cs-location__top">
            <SectionHeading
              caption={LOCATION_DATA.caption}
              title={LOCATION_DATA.heading}
              theme="light"
              layout="centered"
            />

            <div className="cs-location__blocks-grid">
              <div className="cs-location__blocks reveal-fade">
                {LOCATION_DATA.infoBlocks.map((block, index) => (
                  <Fragment key={block.label}>
                    <div className="cs-info-block">
                      <p className="cs-info-block__label text-body-xs">
                        {block.label}
                      </p>
                      <p className="cs-info-block__val text-info-lg">
                        {block.value}
                      </p>
                    </div>
                    {index < LOCATION_DATA.infoBlocks.length - 1 && (
                      <div className="cs-location__divider" />
                    )}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="cs-location__map-wrap reveal-fade">
            <iframe
              title="Apartment location map at 215 Mercer Street, New York"
              src={SITE_INFO.mapsEmbedUrl}
              className="cs-location__map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
