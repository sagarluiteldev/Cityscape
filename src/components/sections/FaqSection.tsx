import { useId, useState } from "react";
import { FAQ_DATA, SITE_INFO } from "../../data/apartment";
import { ArrowDownIcon } from "../icons/SvgIcons";
import { SectionHeading } from "../ui/SectionHeading";
import "./sections.css";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="cs-faq">
      <div className="section-container">
        <div className="cs-faq__grid">
          <SectionHeading
            caption={FAQ_DATA.caption}
            title={FAQ_DATA.heading}
            layout="stacked-left"
            ctaLabel={FAQ_DATA.ctaLabel}
            ctaHref={SITE_INFO.airbnbUrl}
          />

          <div className="cs-faq__list">
            {FAQ_DATA.items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const triggerId = `${baseId}-trigger-${index}`;

              return (
                <div
                  key={item.question}
                  className={`cs-faq-item reveal-flip-x-pos ${
                    isOpen ? "cs-faq-item--open" : ""
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="cs-faq-item__trigger"
                    onClick={() => toggleItem(index)}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="cs-faq-item__thumb"
                      draggable={false}
                    />
                    <span className="cs-faq-item__question text-body-lg">
                      {item.question}
                    </span>
                    <span className="cs-faq-item__chevron" aria-hidden="true">
                      <ArrowDownIcon size={24} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="cs-faq-item__panel"
                  >
                    <div className="cs-faq-item__panel-inner">
                      <p className="cs-faq-item__answer text-body-lg">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
