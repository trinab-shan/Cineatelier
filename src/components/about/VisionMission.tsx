"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VISION_MISSION_DATA } from "@/data/about";

gsap.registerPlugin(ScrollTrigger);

export default function VisionMission() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const container = section.querySelector("[data-vm-container]");
      const items = section.querySelectorAll("[data-vm-reveal]");

      if (container) {
        gsap.fromTo(
          container,
          { opacity: 0, y: 26, borderColor: "rgba(197, 161, 90, 0.18)" },
          {
            opacity: 1,
            y: 0,
            borderColor: "rgba(197, 161, 90, 0.55)",
            duration: 1.0,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: container,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vision-mission"
      aria-labelledby="vision-mission-label"
      className="relative bg-[#080908] text-[#F4F2ED] py-[var(--section-py-lg)] overflow-hidden"
    >
      <div className="relative z-10 container-editorial">
        {/* Gold Cinematic Feature Container */}
        <div
          data-vm-container
          className="relative overflow-hidden rounded-[var(--radius-md)] border border-[#C5A15A]/50 bg-[#0D0E0D] shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
        >
          {/* Deep Burgundy & Charcoal Atmospheric Interior */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 20% 25%, rgba(59, 32, 33, 0.36) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(146, 114, 71, 0.14) 0%, transparent 55%)",
            }}
          />

          {/* Subtle Metallic Light-Sweep Across Surface */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-gold-sweep opacity-40"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(197, 161, 90, 0.11) 50%, transparent 100%)",
            }}
          />

          {/* Top Illuminated Gold Edge Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A15A]/80 to-transparent"
          />

          {/* Subtle Bronze Corner Accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#C5A15A]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-[#C5A15A]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#C5A15A]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#C5A15A]/55"
          />

          <div className="relative z-10 p-7 sm:p-10 md:p-14 lg:p-16">
            {/* Container Header */}
            <div
              data-vm-reveal
              className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 md:mb-12 border-b border-[#C5A15A]/25"
            >
              <span
                id="vision-mission-label"
                className="type-label text-[#C5A15A]"
              >
                {VISION_MISSION_DATA.label}
              </span>
              <span className="font-[family-name:var(--font-serif)] italic text-base sm:text-lg text-[#E9DFC5]/75">
                Guiding Principles of the Institute
              </span>
            </div>

            {/* Two-Part Editorial Grid Separated by Fine Gold Divider */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
              {/* LEFT / FIRST: OUR VISION */}
              <div
                data-vm-reveal
                className="lg:col-span-6 lg:pr-12 xl:pr-16 pb-10 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#C5A15A]/30"
              >
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <span className="font-[family-name:var(--font-sans)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#927247]">
                    Vision Statement
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl leading-none text-[#C5A15A]/85">
                    {VISION_MISSION_DATA.vision.number}
                  </span>
                </div>

                <h2 className="type-editorial text-[#F4F2ED] uppercase mb-3">
                  {VISION_MISSION_DATA.vision.heading}
                </h2>
                <p className="type-script text-3xl sm:text-4xl text-[#C5A15A] mb-6">
                  {VISION_MISSION_DATA.vision.accent}
                </p>
                <p className="font-[family-name:var(--font-sans)] text-[var(--text-body)] text-[#E9DFC5]/86 max-w-xl leading-[var(--leading-body)]">
                  {VISION_MISSION_DATA.vision.body}
                </p>
              </div>

              {/* RIGHT / SECOND: OUR MISSION */}
              <div
                data-vm-reveal
                className="lg:col-span-6 lg:pl-12 xl:pl-16"
              >
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <span className="font-[family-name:var(--font-sans)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#927247]">
                    Mission Statement
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl leading-none text-[#E9DFC5]/85">
                    {VISION_MISSION_DATA.mission.number}
                  </span>
                </div>

                <h2 className="type-editorial text-[#F4F2ED] uppercase mb-3">
                  {VISION_MISSION_DATA.mission.heading}
                </h2>
                <p className="type-script text-3xl sm:text-4xl text-[#C5A15A] mb-6">
                  {VISION_MISSION_DATA.mission.accent}
                </p>
                <p className="font-[family-name:var(--font-sans)] text-[var(--text-body)] text-[#E9DFC5]/86 max-w-xl leading-[var(--leading-body)]">
                  {VISION_MISSION_DATA.mission.body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
