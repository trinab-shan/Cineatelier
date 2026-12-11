"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PolymorphicDividerProps {
  label?: string;
}

/**
 * Subtle polymorphic cinema-aperture and expanding hairline divider.
 * Gently shifts line proportion and rotates the aperture ring on scroll.
 */
export default function PolymorphicDivider({ label }: PolymorphicDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const leftLine = el.querySelector("[data-poly-line-left]");
      const rightLine = el.querySelector("[data-poly-line-right]");
      const aperture = el.querySelector("[data-poly-aperture]");

      if (leftLine && rightLine) {
        gsap.fromTo(
          [leftLine, rightLine],
          { scaleX: 0.25, opacity: 0.35 },
          {
            scaleX: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "top 45%",
              scrub: 0.6,
            },
          }
        );
      }

      if (aperture) {
        gsap.fromTo(
          aperture,
          { rotate: -35, scale: 0.85 },
          {
            rotate: 35,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full bg-[#080908] py-6 md:py-8 overflow-hidden"
    >
      <div className="container-editorial flex items-center justify-center gap-4 sm:gap-6">
        <div
          data-poly-line-left
          className="h-px flex-1 origin-right bg-gradient-to-l from-[#C5A15A]/55 to-transparent"
        />

        <div className="flex items-center gap-3 shrink-0">
          <svg
            data-poly-aperture
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[#C5A15A]"
          >
            <circle
              cx="12"
              cy="12"
              r="9.5"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <polygon
              points="12,5 17.5,9.5 15.5,16.5 8.5,16.5 6.5,9.5"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.85"
            />
            <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          </svg>
          {label && (
            <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.22em] text-[#C5A15A]/75">
              {label}
            </span>
          )}
        </div>

        <div
          data-poly-line-right
          className="h-px flex-1 origin-left bg-gradient-to-r from-[#C5A15A]/55 to-transparent"
        />
      </div>
    </div>
  );
}
