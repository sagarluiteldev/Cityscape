import { FEATURES_DATA } from "../../data/apartment";
import { AppIcon } from "../icons/SvgIcons";
import { Caption } from "../ui/Caption";
import { SectionHeading } from "../ui/SectionHeading";
import "./sections.css";

export function FeaturesSection() {
  return (
    <section id="features" className="cs-features">
      <div className="section-container">
        <div className="cs-features__content">
          <div className="cs-features__info">
            <SectionHeading
              caption={FEATURES_DATA.caption}
              title={FEATURES_DATA.heading}
              layout="centered"
            />

            <div className="cs-overviews-grid">
              {FEATURES_DATA.overviews.map((item) => (
                <div key={item.title} className="cs-overview-card reveal-fade">
                  <div className="cs-overview-card__left">
                    <p className="text-display-md">{item.value}</p>
                    <div className="cs-overview-card__meta">
                      <h3 className="text-h3">{item.title}</h3>
                      <p className="cs-overview-card__desc text-body-xs">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="cs-overview-card__icon-wrap">
                    <AppIcon name={item.icon} size={16} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cs-amenities">
            <div className="reveal-fade">
              <Caption text={FEATURES_DATA.amenitiesCaption} theme="dark" />
            </div>

            <div className="cs-amenities__grid">
              <div className="cs-amenities__col cs-amenities__col--left reveal-fade">
                {FEATURES_DATA.leftColumnAmenities.map((amenity) => (
                  <div key={amenity.title} className="cs-amenity-card">
                    <h3 className="text-h3">{amenity.title}</h3>
                    <AppIcon name={amenity.icon} size={28} />
                  </div>
                ))}
              </div>

              <div className="cs-amenities__col cs-amenities__col--featured reveal-fade">
                <div className="cs-amenity-card cs-amenity-card--featured">
                  <AppIcon name={FEATURES_DATA.featuredAmenity.icon} size={28} />
                  <h3 className="cs-amenity-card__title text-h3">
                    {FEATURES_DATA.featuredAmenity.title}
                  </h3>
                </div>
              </div>

              <div className="cs-amenities__col cs-amenities__col--right reveal-fade">
                {FEATURES_DATA.rightColumnAmenities.map((amenity) => (
                  <div key={amenity.title} className="cs-amenity-card">
                    <h3 className="text-h3">{amenity.title}</h3>
                    <AppIcon name={amenity.icon} size={28} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
