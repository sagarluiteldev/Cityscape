import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  end: number;
  start?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  delayMs?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedCounter({
  end,
  start = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 1800,
  delayMs = 0,
  className = "",
  style,
}: AnimatedCounterProps) {
  const [value, setValue] = useState<number>(start);
  const ref = useRef<HTMLParagraphElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setValue(end);
      hasAnimated.current = true;
      return;
    }

    let rafId = 0;
    let timeoutId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            observer.disconnect();

            timeoutId = window.setTimeout(() => {
              const startTime = performance.now();

              const step = (now: number) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / durationMs, 1);
                // Smooth exponential ease-out matching spring deceleration
                const eased =
                  progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                const current = start + (end - start) * eased;
                setValue(current);
                if (progress < 1) {
                  rafId = requestAnimationFrame(step);
                }
              };

              rafId = requestAnimationFrame(step);
            }, delayMs);
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [start, end, durationMs, delayMs]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-US");

  return (
    <p
      ref={ref}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums", ...style }}
    >
      {prefix}
      {formatted}
      {suffix}
    </p>
  );
}
