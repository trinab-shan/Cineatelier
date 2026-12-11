"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { LEARNING_STAGES, PRACTICAL_PILLARS } from "@/data/production";

gsap.registerPlugin(ScrollTrigger);

export default function LearningProductionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const reveals = section.querySelectorAll("[data-prod-reveal]");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      const parallaxImg = section.querySelector("[data-prod-parallax]");
      if (parallaxImg) {
        gsap.fromTo(
          parallaxImg,
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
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
      id="learning-production"
      aria-labelledby="production-heading"
      className="relative bg-[#080908] text-[#F4F2ED] border-t border-[#E9DFC5]/12 overflow-hidden"
    >
      {/* =======================================================
          1. DOMINANT FULL-WIDTH CINEMATIC BANNER
          ======================================================= */}
      <div className="relative min-h-[72vh] md:min-h-[82vh] w-full flex items-end py-16 md:py-24 overflow-hidden">
        <div
          data-prod-parallax
          className="absolute inset-0 will-change-transform pointer-events-none"
        >
          <Image
            src="/images/disciplines-production.jpg"
            alt="Film crew silhouette gathered around a cinema camera in production"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-75"
          />
        </div>

        {/* Controlled Cinematic Dark & Burgundy Overlays */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080908] via-[#080908]/55 to-[#080908]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 75% 30%, rgba(59, 32, 33, 0.36) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 container-editorial w-full">
          <div data-prod-reveal className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="type-label text-[#C5A15A]">
                BEYOND THE CLASSROOM
              </span>
              <span className="type-script text-3xl sm:text-4xl text-[#C5A15A]">
                Where practice shapes the filmmaker.
              </span>
            </div>

            <h2
              id="production-heading"
              className="flex flex-col gap-1 sm:gap-2"
            >
              <span className="type-section text-[#F4F2ED] block">
                LEARN THE CRAFT.
              </span>
              <span className="type-section text-[#E9DFC5] block md:text-right">
                LIVE THE PRODUCTION.
              </span>
            </h2>

            <div className="mt-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-6 border-t border-[#E9DFC5]/20">
              <p className="md:col-span-7 font-[family-name:var(--font-serif)] italic text-xl sm:text-2xl md:text-[1.75rem] text-[#E9DFC5] leading-snug">
                From workshops and rehearsals to practical production
                experiences, learning becomes part of the filmmaking process.
              </p>
              <p className="md:col-span-5 md:text-right font-[family-name:var(--font-sans)] text-xs uppercase tracking-[0.2em] text-[#C5A15A]">
                Production-Oriented Training
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =======================================================
          2. OVERSIZED LEARNING JOURNEY: LEARN -> PRACTISE -> CREATE -> EXPERIENCE
          ======================================================= */}
      <div
        data-prod-reveal
        className="border-y border-[#E9DFC5]/12 py-14 md:py-20"
        style={{
          background:
            "linear-gradient(135deg, #151514 0%, #3B2021 55%, #080908 100%)",
        }}
      >
        <div className="container-editorial">
          <div className="flex items-center justify-between gap-4 mb-10">
            <span className="type-label text-[#C5A15A]">
              The Learning Cycle
            </span>
            <span className="font-[family-name:var(--font-serif)] italic text-base text-[#E9DFC5]/75">
              From foundation to set
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {LEARNING_STAGES.map((stage, idx) => (
              <div
                key={stage.title}
                className="group relative flex flex-col justify-between border-t border-[#E9DFC5]/20 pt-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold tracking-[0.2em] text-[#C5A15A]">
                      {stage.step}
                    </span>
                    {idx < LEARNING_STAGES.length - 1 && (
                      <ArrowRight
                        size={16}
                        className="hidden lg:block text-[#C5A15A]/70 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl xl:text-[3.5rem] leading-none tracking-[0.02em] text-[#F4F2ED] transition-colors duration-[var(--duration-fast)] group-hover:text-[#C5A15A]">
                    {stage.title}
                  </h3>
                </div>
                <p className="mt-4 font-[family-name:var(--font-sans)] text-sm text-[#E9DFC5]/80 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =======================================================
          3. ASYMMETRIC PRACTICAL TRAINING PILLARS + SUPPORTING IMAGERY
          ======================================================= */}
      <div className="py-[var(--section-py-lg)] bg-[#080908]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column — Two Supporting Editorial Images */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div
                data-prod-reveal
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-sm)] border border-[#E9DFC5]/14 bg-[#151514]"
              >
                <Image
                  src="/images/disciplines-stage.jpg"
                  alt="Indoor stage lighting rig and production backdrop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-transform duration-[var(--duration-slow)] hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080908]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-4 left-5 font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.2em] text-[#E9DFC5]/85">
                  Indoor Auditorium &amp; Mock Shoots
                </span>
              </div>

              <div
                data-prod-reveal
                className="relative aspect-[4/3] w-full sm:w-5/6 lg:ml-auto overflow-hidden rounded-[var(--radius-sm)] border border-[#C5A15A]/25 bg-[#151514]"
              >
                <Image
                  src="/images/hero-poster.jpg"
                  alt="Cinematographer handling a rigged cinema camera in dramatic lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover object-center transition-transform duration-[var(--duration-slow)] hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080908]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-4 left-5 font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.2em] text-[#C5A15A]">
                  Hands-On Camera &amp; Craft
                </span>
              </div>
            </div>

            {/* Right Column — Seven Practical Learning Pillars */}
            <div className="lg:col-span-7">
              <div data-prod-reveal className="mb-8">
                <span className="type-label text-[#C5A15A]">
                  Practical Immersion
                </span>
                <h3 className="type-editorial text-[#E9DFC5] mt-2">
                  Training Built Around Real Production
                </h3>
              </div>

              <div className="divide-y divide-[#E9DFC5]/12 border-y border-[#E9DFC5]/12">
                {PRACTICAL_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    data-prod-reveal
                    className="group py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors duration-[var(--duration-fast)] hover:bg-[#151514]/55 px-2 -mx-2 rounded-[var(--radius-sm)]"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-[family-name:var(--font-display)] text-2xl text-[#C5A15A] shrink-0">
                        {pillar.number}
                      </span>
                      <h4 className="font-[family-name:var(--font-serif)] text-xl sm:text-[1.35rem] font-medium text-[#F4F2ED] transition-colors duration-[var(--duration-fast)] group-hover:text-[#E9DFC5]">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="sm:col-span-7 font-[family-name:var(--font-sans)] text-sm text-[#E9DFC5]/75 leading-relaxed">
                      {pillar.detail}
                    </p>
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
