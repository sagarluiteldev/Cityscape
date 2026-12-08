import { GALLERY_DATA, SITE_INFO, type GalleryItem } from "../../data/apartment";
import { SectionHeading } from "../ui/SectionHeading";
import "./sections.css";

function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <div
      className={`cs-gallery-card cs-gallery-card--${item.layoutVariant} reveal-card-scale`}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="cs-gallery-card__img reveal-scale-img"
        draggable={false}
      />
      <div className="cs-gallery-card__scrim" aria-hidden="true" />
      <div className="cs-gallery-card__info">
        <p className="text-micro">{item.number}</p>
        <h3 className="text-h3">{item.label}</h3>
      </div>
    </div>
  );
}

export function GallerySection() {
  const leftItems = GALLERY_DATA.items.slice(0, 3);
  const midItems = GALLERY_DATA.items.slice(3, 6);
  const rightItems = GALLERY_DATA.items.slice(6, 9);

  return (
    <section id="gallery" className="cs-gallery">
      <div className="section-container">
        <div className="cs-gallery__content">
          <SectionHeading
            caption={GALLERY_DATA.caption}
            title={GALLERY_DATA.heading}
            layout="centered"
            ctaLabel={GALLERY_DATA.ctaLabel}
            ctaHref={SITE_INFO.airbnbUrl}
          />

          <div className="cs-gallery__grid">
            <div className="cs-gallery__col-left">
              {leftItems.map((item) => (
                <GalleryCard key={item.number} item={item} />
              ))}
            </div>

            <div className="cs-gallery__right-wrap">
              <div className="cs-gallery__col-mid">
                {midItems.map((item) => (
                  <GalleryCard key={item.number} item={item} />
                ))}
              </div>
              <div className="cs-gallery__col-right">
                {rightItems.map((item) => (
                  <GalleryCard key={item.number} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
