import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Computes an exact underdamped spring curve matching Framer Motion's
 * `{ type: "spring", duration, bounce }` transition so GSAP reproduces
 * Framer's overshoot/settle curve without clamping `elastic.out`.
 */
function createFramerSpringEase(durationSec: number, bounce: number) {
  const zeta = Math.max(0.05, Math.min(1, 1 - bounce));
  const omega0 = 5.2 / (zeta * durationSec);
  const omegad = omega0 * Math.sqrt(1 - zeta * zeta);
  const endDecay = Math.exp(-zeta * omega0 * durationSec);
  const rawEnd =
    1 -
    endDecay *
      ((zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(omegad * durationSec) +
        Math.cos(omegad * durationSec));

  return (progress: number): number => {
    if (progress <= 0) return 0;
    if (progress >= 1) return 1;
    const t = progress * durationSec;
    const val =
      1 -
      Math.exp(-zeta * omega0 * t) *
        ((zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(omegad * t) +
          Math.cos(omegad * t));
    return val / rawEnd;
  };
}

/**
 * Splits text by normal spaces (" ") while preserving non-breaking spaces ("\u00A0")
 * so word chunks like "in\u00A0New" animate as a single cohesive token matching Framer.
 */
function splitWordsIntoSpans(element: HTMLElement): HTMLElement[] {
  if (element.dataset.splitWords === "true") {
    return Array.from(
      element.querySelectorAll<HTMLElement>("[data-word-span='true']")
    );
  }

  const originalText = element.textContent ?? "";
  element.setAttribute("aria-label", originalText.trim());
  element.dataset.splitWords = "true";

  const tokens = originalText.split(/( +)/);
  const fragment = document.createDocumentFragment();
  const wordSpans: HTMLElement[] = [];

  for (const token of tokens) {
    if (!token) continue;
    if (/^ +$/.test(token)) {
      fragment.appendChild(document.createTextNode(token));
    } else {
      const span = document.createElement("span");
      span.dataset.wordSpan = "true";
      span.setAttribute("aria-hidden", "true");
      span.style.display = "inline-block";
      span.textContent = token;
      fragment.appendChild(span);
      wordSpans.push(span);
    }
  }

  element.textContent = "";
  element.appendChild(fragment);
  return wordSpans;
}

/**
 * Splits text by word chunks while wrapping each character inside a span so
 * character-by-character opacity reveals wrap lines naturally at word boundaries.
 */
function splitCharsIntoSpans(element: HTMLElement): HTMLElement[] {
  if (element.dataset.splitChars === "true") {
    return Array.from(
      element.querySelectorAll<HTMLElement>("[data-char-span='true']")
    );
  }

  const originalText = element.textContent ?? "";
  element.setAttribute("aria-label", originalText.trim());
  element.dataset.splitChars = "true";

  const tokens = originalText.split(/( +)/);
  const fragment = document.createDocumentFragment();
  const charSpans: HTMLElement[] = [];

  for (const token of tokens) {
    if (!token) continue;
    if (/^ +$/.test(token)) {
      fragment.appendChild(document.createTextNode(token));
    } else {
      const wordWrap = document.createElement("span");
      wordWrap.setAttribute("aria-hidden", "true");
      wordWrap.style.display = "inline-block";

      for (const ch of Array.from(token)) {
        const charSpan = document.createElement("span");
        charSpan.dataset.charSpan = "true";
        charSpan.style.display = "inline-block";
        charSpan.textContent = ch;
        wordWrap.appendChild(charSpan);
        charSpans.push(charSpan);
      }

      fragment.appendChild(wordWrap);
    }
  }

  element.textContent = "";
  element.appendChild(fragment);
  return charSpans;
}

export function useRevealAnimations(triggerKey: string) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // === Hero Mount Choreography (Exact Framer timings & transforms) ===
      const heroPill = document.querySelector(".hero-reveal-pill");
      const heroHeading = document.querySelector<HTMLElement>(".hero-reveal-title");
      const heroProof = document.querySelector(".hero-reveal-proof");
      const heroCta = document.querySelector(".hero-reveal-cta");
      const heroMediaBg = document.querySelector(".hero-reveal-media-img");
      const heroReputation = document.querySelector(".hero-reveal-reputation");

      if (heroPill) {
        gsap.fromTo(
          heroPill,
          { opacity: 0.001, y: 20 },
          { opacity: 1, y: 0, duration: 1.1, delay: 0.1, ease: "power3.out" }
        );
      }

      if (heroHeading) {
        const spans = splitWordsIntoSpans(heroHeading);
        gsap.fromTo(
          spans,
          { opacity: 0.001, y: 20, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.15,
            delay: 0.3,
            stagger: 0.1,
            ease: "power3.out",
          }
        );
      }

      if (heroProof) {
        gsap.fromTo(
          heroProof,
          { opacity: 0.001, y: 12 },
          { opacity: 1, y: 0, duration: 1.1, delay: 0.7, ease: "power3.out" }
        );
      }

      if (heroCta) {
        gsap.fromTo(
          heroCta,
          { opacity: 0.001, y: 20 },
          { opacity: 1, y: 0, duration: 1.1, delay: 0.8, ease: "power3.out" }
        );
      }

      if (heroMediaBg) {
        gsap.fromTo(
          heroMediaBg,
          { scale: 1.1 },
          { scale: 1, duration: 1.5, delay: 0, ease: "power2.out" }
        );
      }

      if (heroReputation) {
        gsap.fromTo(
          heroReputation,
          { opacity: 0.001, y: 20 },
          { opacity: 1, y: 0, duration: 1.1, delay: 1.0, ease: "power3.out" }
        );
      }

      // === Word-by-word blur scroll reveals (Sections) ===
      gsap.utils.toArray<HTMLElement>(".reveal-words").forEach((heading) => {
        const spans = splitWordsIntoSpans(heading);
        gsap.fromTo(
          spans,
          { opacity: 0.001, y: 20, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.15,
            delay: 0.25,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      // === Character-by-character opacity scroll reveals (Quotes & Subtitles) ===
      gsap.utils.toArray<HTMLElement>(".reveal-chars").forEach((el) => {
        const chars = splitCharsIntoSpans(el);
        gsap.fromTo(
          chars,
          { opacity: 0.25 },
          {
            opacity: 1,
            duration: 0.45,
            stagger: 0.015,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // === Fade-up blocks ===
      gsap.utils.toArray<HTMLElement>(".reveal-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.001, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              once: true,
            },
          }
        );
      });

      // === Gallery & Review cards: scale(0.9) -> scale(1) ===
      gsap.utils.toArray<HTMLElement>(".reveal-card-scale").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.001, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.6,
            delay: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      // === Inner Gallery photo zoom 1.25 -> 1 ===
      gsap.utils.toArray<HTMLElement>(".reveal-scale-img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.25 },
          {
            scale: 1,
            duration: 2.0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: img,
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      // === Offer & Big Logo background zoom 1.1 -> 1 ===
      gsap.utils.toArray<HTMLElement>(".reveal-scale-bg").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: img,
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      // === 3D Flip reveals (FAQ items rotateX: 90 -> 0, Big Pills rotateX: -90 -> 0) ===
      gsap.utils.toArray<HTMLElement>(".reveal-flip-x-pos").forEach((el) => {
        gsap.fromTo(
          el,
          {
            transformPerspective: 1200,
            rotateX: 90,
            opacity: 0.001,
          },
          {
            transformPerspective: 1200,
            rotateX: 0,
            opacity: 1,
            duration: 1.4,
            delay: 0.2,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      // === Marquee 3D Spring Entrances ===
      // Applied on outer .cs-marquee-3d-wrap inside each unrotated .cs-marquee-slot so inner CSS
      // @keyframes translateX loop never conflicts and ScrollTrigger measures true row height.
      // Row 1 & Pricing gallery hinge from top (-90 -> 0); Row 2 flips opposite from bottom (+90 -> 0).
      const marqueeSpringEase = createFramerSpringEase(3, 0.6);
      const marqueeConfigs: Array<[string, string, number]> = [
        [".reveal-marquee-top", "50% 0%", -90],
        [".reveal-marquee-bottom", "50% 100%", 90],
      ];

      for (const [selector, origin, initialRotateX] of marqueeConfigs) {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.fromTo(
            el,
            {
              transformPerspective: 1200,
              transformOrigin: origin,
              rotateX: initialRotateX,
              opacity: 1,
            },
            {
              transformPerspective: 1200,
              transformOrigin: origin,
              rotateX: 0,
              opacity: 1,
              duration: 3,
              delay: 0.3,
              ease: marqueeSpringEase,
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                once: true,
              },
            }
          );
        });
      }

      gsap.utils.toArray<HTMLElement>(".reveal-flip-x-neg").forEach((el) => {
        gsap.fromTo(
          el,
          {
            transformPerspective: 1200,
            rotateX: -90,
            opacity: 0.001,
          },
          {
            transformPerspective: 1200,
            rotateX: 0,
            opacity: 1,
            duration: 1.4,
            delay: 0.2,
            ease: "back.out(1.6)",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      // === Introduction 0.25x Vertical Background Parallax ===
      const introBg = document.querySelector<HTMLElement>(".parallax-intro-bg");
      const introSection = document.querySelector<HTMLElement>("#introduction");
      if (introBg && introSection) {
        gsap.fromTo(
          introBg,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: introSection,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleRefresh);
    if ("fonts" in document) {
      document.fonts.ready.then(handleRefresh);
    }

    return () => {
      window.removeEventListener("load", handleRefresh);
      ctx.revert();
    };
  }, [triggerKey]);
}
