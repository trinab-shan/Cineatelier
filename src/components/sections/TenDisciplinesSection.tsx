"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import {
  DIGITAL_DISCIPLINES,
  DIRECTION_DISCIPLINES,
  MUSIC_DISCIPLINES,
  PERFORMANCE_DISCIPLINES,
  PRODUCTION_DISCIPLINES,
} from "@/data/disciplines";

gsap.registerPlugin(ScrollTrigger);

export default function TenDisciplinesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const blocks = section.querySelectorAll("[data-discipline-block]");
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: block,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ten-disciplines"
      aria-labelledby="disciplines-heading"
      className="relative bg-[#151514] text-[#F4F2ED] py-[var(--section-py-lg)] border-t border-[#E9DFC5]/12 overflow-hidden"
    >
      <div className="container-editorial">
        {/* =======================================================
            1. EXPRESSIVE STAGGERED SECTION HEADER (Full-Width Balanced)
            ======================================================= */}
        <div
          data-discipline-block
          className="mb-16 md:mb-20 pb-12 border-b border-[#E9DFC5]/14"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <span className="type-label text-[#C5A15A]">
              THE DISCIPLINES
            </span>
            <span className="font-[family-name:var(--font-serif)] italic text-lg text-[#E9DFC5]/75">
              Five Craft Pillars · Ten Specialisations
            </span>
          </div>

          <h2 id="disciplines-heading" className="flex flex-col gap-2">
            <span className="type-section text-[#F4F2ED] block">
              TEN DISCIPLINES.
            </span>
            <span className="type-section text-[#C5A15A] block md:text-right">
              ONE CINEMATIC VISION.
            </span>
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <p className="md:col-span-5 type-script text-3xl sm:text-4xl text-[#E9DFC5]">
              Every craft behind the frame.
            </p>
            <p className="md:col-span-7 md:text-right font-[family-name:var(--font-sans)] text-[var(--text-body)] text-[#E9DFC5]/82 max-w-xl md:ml-auto">
              Explore the creative and technical disciplines that bring cinema
              to life.
            </p>
          </div>
        </div>

        {/* =======================================================
            2. GROUP A — DIRECTION & STORYTELLING (High-Contrast Warm Ivory Panel)
            ======================================================= */}
        <div
          data-discipline-block
          className="mb-10 rounded-[var(--radius-md)] bg-[#E9DFC5] text-[#080908] overflow-hidden border border-[#C5A15A]/40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-10">
              <div className="flex items-center justify-between gap-4 border-b border-[#080908]/15 pb-4">
                <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#672F31]">
                  01 / Direction &amp; Storytelling
                </span>
                <span className="font-[family-name:var(--font-serif)] italic text-base text-[#080908]/70">
                  Vision &amp; Narrative
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
                {DIRECTION_DISCIPLINES.map((item) => (
                  <div
                    key={item.number}
                    className="group flex flex-col justify-between border-t border-[#080908]/15 pt-5"
                  >
                    <div>
                      <span className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl leading-none text-[#672F31] block mb-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1">
                        {item.number}
                      </span>
                      <h3 className="font-[family-name:var(--font-serif)] text-2xl sm:text-[1.75rem] font-semibold leading-tight text-[#080908]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 font-[family-name:var(--font-sans)] text-sm text-[#151514]/80 leading-relaxed">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image — Wide B&W Crew Silhouette */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[#151514]">
              <Image
                src="/images/disciplines-production.jpg"
                alt="Silhouetted film crew around a cinema camera on location"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-[var(--duration-slow)] hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080908]/80 via-[#080908]/20 to-transparent"
              />
              <p className="absolute bottom-5 left-6 right-6 font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#E9DFC5]">
                From script to cinema screen.
              </p>
            </div>
          </div>
        </div>

        {/* =======================================================
            3. GROUP B — PERFORMANCE & MOVEMENT (Deep Burgundy Panel)
            ======================================================= */}
        <div
          data-discipline-block
          className="mb-10 rounded-[var(--radius-md)] border border-[#672F31]/70 p-8 sm:p-10 lg:p-14"
          style={{
            background:
              "linear-gradient(135deg, #3B2021 0%, #672F31 48%, #251314 100%)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9DFC5]/20 pb-5 mb-10">
            <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A15A]">
              02 / Performance &amp; Movement
            </span>
            <span className="font-[family-name:var(--font-serif)] italic text-lg text-[#E9DFC5]/85">
              Presence, Rhythm &amp; Action
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {PERFORMANCE_DISCIPLINES.map((item, idx) => (
              <div
                key={item.number}
                className={[
                  "group flex flex-col justify-between pt-2",
                  idx !== 0 ? "md:border-l md:border-[#E9DFC5]/18 md:pl-8 lg:pl-10" : "",
                ].join(" ")}
              >
                <div>
                  <span className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl leading-none text-[#C5A15A] block mb-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1">
                    {item.number}
                  </span>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl sm:text-[1.8rem] font-medium leading-tight text-[#F4F2ED]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 font-[family-name:var(--font-sans)] text-sm text-[#E9DFC5]/80 leading-relaxed">
                  {item.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* =======================================================
            4. GROUP C (MUSIC & SOUND) + GROUP D (DIGITAL CINEMA)
            ======================================================= */}
        <div
          data-discipline-block
          className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left: Music & Sound (Studio Background + Charcoal & Gold Accent) */}
          <div className="group/music relative lg:col-span-5 rounded-[var(--radius-md)] border border-[#C5A15A]/45 bg-[#080908] p-8 sm:p-10 flex flex-col justify-between gap-8 overflow-hidden">
            <Image
              src="/images/disciplines-music.jpg"
              alt="Music composer at studio monitors, MIDI keyboard, and audio mixing console"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center opacity-40 transition-transform duration-[var(--duration-slow)] group-hover/music:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#080908]/95 via-[#080908]/78 to-[#080908]/68"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 25%, rgba(197, 161, 90, 0.12) 0%, transparent 65%)",
              }}
            />

            <div className="relative z-10 flex items-center justify-between border-b border-[#C5A15A]/25 pb-4">
              <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A15A]">
                03 / Music &amp; Sound
              </span>
              <span className="font-[family-name:var(--font-serif)] italic text-base text-[#E9DFC5]/75">
                Score &amp; Sonic Texture
              </span>
            </div>

            {MUSIC_DISCIPLINES.map((item) => (
              <div key={item.number} className="relative z-10 group my-auto py-4">
                <span className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl leading-none text-[#C5A15A] block mb-5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1">
                  {item.number}
                </span>
                <h3 className="font-[family-name:var(--font-serif)] text-3xl sm:text-[2.15rem] font-medium leading-tight text-[#F4F2ED]">
                  {item.title}
                </h3>
                <p className="mt-4 font-[family-name:var(--font-sans)] text-sm sm:text-base text-[#E9DFC5]/84 leading-relaxed">
                  {item.focus}
                </p>
              </div>
            ))}

            <div className="relative z-10 border-t border-[#E9DFC5]/15 pt-4 flex items-center justify-between text-xs text-[#C5A15A]/80">
              <span className="uppercase tracking-[0.18em]">
                Composition &amp; BGM
              </span>
              <span className="font-[family-name:var(--font-script)] text-2xl text-[#C5A15A]">
                Sound shapes emotion.
              </span>
            </div>
          </div>

          {/* Right: Digital Cinema (Stage Image + 2 Disciplines) */}
          <div className="lg:col-span-7 rounded-[var(--radius-md)] border border-[#E9DFC5]/16 bg-[#080908] overflow-hidden flex flex-col justify-between">
            <div className="relative h-52 sm:h-64 w-full overflow-hidden">
              <Image
                src="/images/disciplines-stage.jpg"
                alt="Stage lighting rig and digital backdrop in production studio"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-[var(--duration-slow)] hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080908] via-[#080908]/35 to-transparent"
              />
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-[#080908]/70 backdrop-blur-md border border-[#E9DFC5]/20 font-[family-name:var(--font-sans)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A15A]">
                  04 / Digital Cinema
                </span>
              </div>
            </div>

            <div className="p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {DIGITAL_DISCIPLINES.map((item) => (
                <div
                  key={item.number}
                  className="group border-t border-[#E9DFC5]/14 pt-5"
                >
                  <span className="font-[family-name:var(--font-display)] text-5xl leading-none text-[#E9DFC5] block mb-3 transition-colors duration-[var(--duration-fast)] group-hover:text-[#C5A15A]">
                    {item.number}
                  </span>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-medium leading-tight text-[#F4F2ED]">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-[family-name:var(--font-sans)] text-sm text-[#E9DFC5]/75 leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =======================================================
            5. GROUP E — PRODUCTION & COMMERCIAL MEDIA (Forest Shadow Band)
            ======================================================= */}
        <div
          data-discipline-block
          className="rounded-[var(--radius-md)] border border-[#E9DFC5]/16 p-8 sm:p-10 lg:p-14"
          style={{ background: "var(--gradient-charcoal-forest)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9DFC5]/14 pb-5 mb-10">
            <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A15A]">
              05 / Production &amp; Commercial Media
            </span>
            <span className="font-[family-name:var(--font-serif)] italic text-lg text-[#E9DFC5]/75">
              Commercials, Web Series &amp; Television
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {PRODUCTION_DISCIPLINES.map((item) => (
              <div
                key={item.number}
                className="group flex items-start gap-6 sm:gap-8"
              >
                <span className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl leading-none text-[#C5A15A] shrink-0 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-1">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl sm:text-[1.85rem] font-medium leading-tight text-[#F4F2ED]">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-[family-name:var(--font-sans)] text-sm sm:text-base text-[#E9DFC5]/78 leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =======================================================
            6. SECTION FOOTER CTA (Balanced Centered Action)
            ======================================================= */}
        <div
          data-discipline-block
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-[#E9DFC5]/12"
        >
          <p className="font-[family-name:var(--font-serif)] italic text-xl sm:text-2xl text-[#E9DFC5]/85 text-center sm:text-left">
            Multidisciplinary mastery across all ten filmmaking crafts.
          </p>
          <Link
            href="/courses"
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#C5A15A] text-[#080908] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] transition-[background-color,transform] duration-[var(--duration-fast)] hover:bg-[#E9DFC5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A] shrink-0"
          >
            <span>Explore Courses</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
