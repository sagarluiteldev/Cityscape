import { FOOTER_DATA, SITE_INFO } from "../../data/apartment";
import { Button } from "../ui/Button";
import { Caption } from "../ui/Caption";
import "./layout.css";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="cs-footer surface-dark">
      <div className="section-container">
        <div className="cs-footer__inner">
          <div className="cs-footer__top">
            <div className="cs-footer__heading-col">
              <div className="cs-footer__heading-top">
                <div className="reveal-fade">
                  <Caption text="Your Stay" theme="light" />
                </div>
                <h2 className="text-h2 reveal-words">
                  Always Here for{"\u00a0"}Our Guests
                </h2>
              </div>
              <div className="reveal-fade">
                <Button
                  label="Reserve Now"
                  href={SITE_INFO.airbnbUrl}
                  variant="primary-light"
                  newTab
                />
              </div>
            </div>

            <div className="cs-footer__menus">
              <div className="cs-footer__col cs-footer__col--menu reveal-fade">
                <p className="cs-footer__col-label text-body-md">Menu</p>
                <nav className="cs-footer__links" aria-label="Footer navigation">
                  {FOOTER_DATA.menuLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="cs-footer__link text-body-lg"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="cs-footer__col reveal-fade">
                <p className="cs-footer__col-label text-body-md">Explore</p>
                <div className="cs-footer__links">
                  {FOOTER_DATA.exploreLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cs-footer__link text-body-lg"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="cs-footer__col cs-footer__col--contact reveal-fade">
                <p className="cs-footer__col-label text-body-md">Contact</p>
                <div className="cs-footer__links">
                  {FOOTER_DATA.contactLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="cs-footer__link text-body-lg"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="cs-footer__legal">
            <div className="cs-footer__bar text-micro">
              <p>{SITE_INFO.copyright}</p>
              <button
                type="button"
                className="cs-footer__back-top text-micro"
                onClick={scrollToTop}
              >
                Back to Top
              </button>
            </div>

            <div className="cs-footer__big-logo">
              <img
                src={FOOTER_DATA.bigLogoBgImage.src}
                alt={FOOTER_DATA.bigLogoBgImage.alt}
                className="cs-footer__big-logo-bg reveal-scale-bg"
                draggable={false}
              />
              <div className="cs-footer__big-logo-scrim" aria-hidden="true" />
              <img
                src={FOOTER_DATA.bigLogoSvg}
                alt={SITE_INFO.brand}
                className="cs-footer__big-logo-wordmark"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
