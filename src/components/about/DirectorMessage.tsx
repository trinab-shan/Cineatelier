"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DIRECTOR_MESSAGE_DATA } from "@/data/about";

gsap.registerPlugin(ScrollTrigger);

export default function DirectorMessage() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const portrait = section.querySelector("[data-director-portrait]");
      const reveals = section.querySelectorAll("[data-director-reveal]");

      if (portrait) {
        gsap.fromTo(
          portrait,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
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

      if (reveals.length > 0) {
        gsap.fromTo(
          reveals,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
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
      id="director-message"
      aria-labelledby="director-heading"
      className="relative bg-[#151514] text-[#F4F2ED] py-[var(--section-py-lg)] overflow-hidden"
    >
      {/* Subtle Burgundy Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 78% 22%, rgba(59, 32, 33, 0.28) 0%, transparent 58%)",
        }}
      />

      <div className="relative z-10 container-editorial">
        {/* Section Header */}
        <div
          data-director-reveal
          className="mb-12 md:mb-16 pb-8 border-b border-[#E9DFC5]/12 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <span className="type-label text-[#C5A15A] block mb-3">
              {DIRECTOR_MESSAGE_DATA.label}
            </span>
            <h2
              id="director-heading"
              className="type-editorial text-[#F4F2ED] uppercase tracking-[0.01em]"
            >
              {DIRECTOR_MESSAGE_DATA.heading}
            </h2>
          </div>
          <p className="type-script text-3xl sm:text-4xl text-[#C5A15A]">
            {DIRECTOR_MESSAGE_DATA.scriptAccent}
          </p>
        </div>

        {/* Asymmetrical Editorial Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Director Portrait */}
          <div className="lg:col-span-5">
            <div
              data-director-portrait
              className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none overflow-hidden rounded-[var(--radius-sm)] border border-[#C5A15A]/35 bg-[#080908] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <Image
                src={DIRECTOR_MESSAGE_DATA.portraitSrc}
                alt={DIRECTOR_MESSAGE_DATA.portraitAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 38vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080908]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between border-t border-[#E9DFC5]/20 pt-3">
                <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.2em] text-[#C5A15A]">
                  Leadership
                </span>
                <span className="font-[family-name:var(--font-serif)] italic text-sm text-[#E9DFC5]/85">
                  Chennai Campus
                </span>
              </div>
            </div>
          </div>

          {/* Right Column — Message Composition */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Decorative Opening Quotation Mark */}
            <span
              data-director-reveal
              aria-hidden="true"
              className="font-[family-name:var(--font-serif)] text-7xl sm:text-8xl leading-[0.65] text-[#C5A15A]/65 select-none mb-4 block"
            >
              &ldquo;
            </span>

            <h3
              data-director-reveal
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.02] tracking-[0.02em] text-[#E9DFC5] uppercase mb-7"
            >
              {DIRECTOR_MESSAGE_DATA.editorialHeadline}
            </h3>

            <div
              data-director-reveal
              className="space-y-5 text-[var(--text-body)] text-[#E9DFC5]/86 max-w-2xl leading-[var(--leading-body)]"
            >
              {DIRECTOR_MESSAGE_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Restrained Highlight Statement */}
            <div
              data-director-reveal
              className="mt-8 pl-5 border-l-2 border-[#C5A15A]/70 py-1 max-w-2xl"
            >
              <p className="font-[family-name:var(--font-serif)] italic text-xl sm:text-2xl leading-snug text-[#F4F2ED]">
                {DIRECTOR_MESSAGE_DATA.highlightNote}
              </p>
            </div>

            {/* Director Sign-off */}
            <div
              data-director-reveal
              className="mt-10 pt-6 border-t border-[#E9DFC5]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-2 max-w-2xl"
            >
              <span className="font-[family-name:var(--font-serif)] text-2xl text-[#F4F2ED] tracking-wide">
                {DIRECTOR_MESSAGE_DATA.directorName}
              </span>
              <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A15A]">
                {DIRECTOR_MESSAGE_DATA.directorDesignation}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
