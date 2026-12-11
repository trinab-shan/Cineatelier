"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CINEMA_LANGUAGES, INTRO_DISCIPLINES, type CinemaLanguage } from "@/data/introduction";

gsap.registerPlugin(ScrollTrigger);

export default function InstituteIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedLangId, setSelectedLangId] =
    useState<CinemaLanguage["id"]>("en");

  const activeLanguage =
    CINEMA_LANGUAGES.find((lang) => lang.id === selectedLangId) ??
    CINEMA_LANGUAGES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const imageWrap = section.querySelector("[data-intro-image]");
      const textItems = section.querySelectorAll("[data-intro-reveal]");
      const langStrip = section.querySelector("[data-intro-languages]");

      if (imageWrap) {
        gsap.fromTo(
          imageWrap,
          { opacity: 0, y: 32, scale: 1.03 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.05,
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

      if (textItems.length > 0) {
        gsap.fromTo(
          textItems,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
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

      if (langStrip) {
        gsap.fromTo(
          langStrip,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: langStrip,
              start: "top 88%",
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
      id="institute-introduction"
      aria-labelledby="intro-heading"
      className="relative bg-[#080908] text-[#F4F2ED] py-[var(--section-py-lg)] border-t border-[#E9DFC5]/10"
    >
      <div className="container-editorial">
        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Large Intentional Photograph */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              data-intro-image
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-sm)] border border-[#E9DFC5]/12 bg-[#151514]"
            >
              <Image
                src="/images/institute-intro.jpg"
                alt="35mm celluloid film reel and motion picture strips representing the craft of cinema"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080908]/85 via-[#080908]/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 border-t border-[#E9DFC5]/20 pt-3">
                <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.2em] text-[#E9DFC5]/85">
                  Thoraipakkam, Chennai
                </span>
                <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.2em] text-[#C5A15A]">
                  Chennai IT Corridor
                </span>
              </div>
            </div>
          </div>

          {/* Right Column — Editorial Identity, Philosophy, Gurukulam & 10 Disciplines */}
          <div className="lg:col-span-7 flex flex-col">
            <span
              data-intro-reveal
              className="type-label text-[#C5A15A] mb-4"
            >
              THE INSTITUTE · DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY
            </span>

            <h2
              id="intro-heading"
              data-intro-reveal
              className="type-editorial text-[#F4F2ED] uppercase tracking-[0.01em]"
            >
              WHERE CINEMA BECOMES A{" "}
              <span className="font-[family-name:var(--font-display)] tracking-[0.03em] text-[#E9DFC5]">
                CRAFT.
              </span>
            </h2>

            <p
              data-intro-reveal
              className="type-script text-3xl sm:text-4xl text-[#C5A15A] mt-3 mb-8"
            >
              Creating cinematic visions.
            </p>

            {/* Educational Philosophy & Compulsory Gurukulam */}
            <div
              data-intro-reveal
              className="space-y-5 text-[var(--text-body)] text-[#E9DFC5]/82 max-w-2xl leading-[var(--leading-body)]"
            >
              <p>
                Deviradhamani Institute of Film Technology delivers practical,
                production-oriented filmmaking education designed to shape
                versatile storytellers. Rather than confining students to a
                single specialisation, training spans 10 interconnected film
                disciplines and 6 cinema languages.
              </p>
              <p>
                Rooted in a{" "}
                <span className="text-[#F4F2ED] font-medium">
                  compulsory residential Gurukulam
                </span>{" "}
                model with an in-house hostel in Thoraipakkam, Chennai (near the
                Chennai IT corridor), the institute unites structured academic
                guidance, continuous practical training, and immersive campus
                life.
              </p>
            </div>

            {/* Concise Overview of All 10 Disciplines */}
            <div data-intro-reveal className="mt-12 pt-8 border-t border-[#E9DFC5]/12">
              <div className="flex items-baseline justify-between gap-4 mb-6">
                <span className="type-label text-[#C5A15A]">
                  10 Filmmaking Disciplines
                </span>
                <span className="font-[family-name:var(--font-serif)] italic text-sm text-[#E9DFC5]/60">
                  Multidisciplinary foundation
                </span>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {INTRO_DISCIPLINES.map((discipline, index) => (
                  <li
                    key={discipline}
                    className="flex items-baseline gap-3 py-2 border-b border-[#E9DFC5]/8 text-sm text-[#E9DFC5]/85"
                  >
                    <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold tracking-[0.16em] text-[#C5A15A] shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{discipline}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Discovery CTA */}
            <div data-intro-reveal className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#C5A15A]/60 bg-[#151514] text-[#E9DFC5] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] transition-[background-color,border-color,color] duration-[var(--duration-fast)] hover:bg-[#C5A15A] hover:border-[#C5A15A] hover:text-[#080908] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
              >
                <span>DISCOVER THE INSTITUTE</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Distinct Six Cinema Languages Interactive Strip */}
        <div
          data-intro-languages
          className="mt-20 pt-10 border-t border-[#C5A15A]/25"
        >
          <div className="mb-8 max-w-3xl">
            <span className="type-label text-[#C5A15A] block mb-2">
              Six Cinema Languages
            </span>
            <div className="min-h-[3.75rem] flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeLanguage.id}
                  lang={activeLanguage.langTag}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="font-[family-name:var(--font-serif)] italic text-xl sm:text-2xl text-[#E9DFC5]/92 leading-snug"
                >
                  {activeLanguage.statement}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div
            role="group"
            aria-label="Select cinema language statement"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6"
          >
            {CINEMA_LANGUAGES.map((lang) => {
              const isSelected = lang.id === activeLanguage.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedLangId(lang.id)}
                  className={[
                    "group text-left border-l pl-4 py-1 transition-colors duration-[var(--duration-fast)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A15A]",
                    isSelected
                      ? "border-[#C5A15A]"
                      : "border-[#E9DFC5]/15 hover:border-[#C5A15A]",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "block font-[family-name:var(--font-serif)] text-2xl sm:text-[1.75rem] transition-colors duration-[var(--duration-fast)]",
                      isSelected
                        ? "text-[#C5A15A]"
                        : "text-[#F4F2ED] group-hover:text-[#C5A15A]",
                    ].join(" ")}
                  >
                    {lang.native}
                  </span>
                  <span className="block font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.18em] text-[#E9DFC5]/65 mt-1">
                    {lang.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
