import { NOT_FOUND_DATA } from "../data/apartment";
import { Navbar } from "../components/layout/Navbar";
import { Button } from "../components/ui/Button";
import { ImagesTicker } from "../components/sections/ImagesTicker";
import "../components/sections/sections.css";

export function NotFoundPage() {
  return (
    <main className="page-main">
      <Navbar variant="internal" />

      <div className="cs-notfound">
        <div className="cs-notfound__center">
          <div className="cs-notfound__copy">
            <h1 className="text-h1 hero-reveal-title">{NOT_FOUND_DATA.title}</h1>
            <p className="cs-notfound__desc text-body-sm hero-reveal-proof">
              {NOT_FOUND_DATA.description}
            </p>
          </div>
          <div className="hero-reveal-cta">
            <Button
              label={NOT_FOUND_DATA.ctaLabel}
              href="/"
              variant="primary-dark"
              newTab={false}
            />
          </div>
        </div>

        <ImagesTicker grayscale />
      </div>
    </main>
  );
}
