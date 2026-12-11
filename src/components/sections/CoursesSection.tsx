"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, X } from "lucide-react";
import { COURSES_DATA, type CourseDiscipline } from "@/data/courses";

gsap.registerPlugin(ScrollTrigger);

export default function CoursesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedSyllabusCourse, setSelectedSyllabusCourse] =
    useState<CourseDiscipline | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = section.querySelectorAll("[data-course-card]");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!selectedSyllabusCourse) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSyllabusCourse(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSyllabusCourse]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="courses-page-heading"
      className="relative bg-[#080908] text-[#F4F2ED] pt-32 sm:pt-36 pb-[var(--section-py-lg)] overflow-hidden"
    >
      {/* Subtle Atmospheric Header Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(59, 32, 33, 0.28) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 container-editorial">
        {/* Editorial Page Header */}
        <header className="mb-14 md:mb-16 pb-10 border-b border-[#E9DFC5]/14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <span className="type-label text-[#C5A15A]">
              THE TEN DISCIPLINES
            </span>
            <span className="font-[family-name:var(--font-serif)] italic text-lg text-[#E9DFC5]/75">
              Deviradhamani Institute of Film Technology
            </span>
          </div>

          <h1
            id="courses-page-heading"
            className="type-section text-[#F4F2ED] mb-4"
          >
            COURSES &amp; CRAFTS.
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <p className="md:col-span-5 type-script text-3xl sm:text-4xl text-[#C5A15A]">
              Explore your craft.
            </p>
            <p className="md:col-span-7 md:text-right font-[family-name:var(--font-sans)] text-[var(--text-body)] text-[#E9DFC5]/82 max-w-xl md:ml-auto">
              Ten specialized filmmaking disciplines uniting creative mastery,
              hands-on production practice, and modern film technology.
            </p>
          </div>
        </header>

        {/* Consistent 10-Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {COURSES_DATA.map((course) => (
            <article
              key={course.id}
              data-course-card
              className="group relative flex flex-col justify-between rounded-[var(--radius-md)] border border-[#E9DFC5]/14 bg-[#151514] p-7 sm:p-9 transition-[border-color,background-color] duration-[var(--duration-base)] hover:border-[#C5A15A]/50 hover:bg-[#171716]"
            >
              <div>
                {/* Top Metadata Row: Course Number + Category Label */}
                <div className="flex items-baseline justify-between gap-4 border-b border-[#E9DFC5]/12 pb-4 mb-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl leading-none text-[#C5A15A] transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1">
                      {course.number}
                    </span>
                    <span className="font-[family-name:var(--font-sans)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927247]">
                      {course.disciplineLabel}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.14em] text-[#E9DFC5]/60 text-right">
                    {course.category}
                  </span>
                </div>

                {/* Course Title */}
                <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-[1.85rem] font-semibold leading-tight text-[#F4F2ED] mb-4">
                  {course.title}
                </h2>

                {/* Exact Course Description */}
                <p className="font-[family-name:var(--font-sans)] text-sm sm:text-[15px] text-[#E9DFC5]/82 leading-relaxed mb-8">
                  {course.description}
                </p>
              </div>

              {/* Dual CTA Footer */}
              <div className="pt-5 border-t border-[#E9DFC5]/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedSyllabusCourse(course)}
                  className="group/btn inline-flex items-center gap-2 font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] text-[#E9DFC5] transition-colors duration-[var(--duration-fast)] hover:text-[#C5A15A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
                >
                  <span>View Syllabus</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-[var(--duration-fast)] group-hover/btn:translate-x-1"
                  />
                </button>

                <Link
                  href={course.applyHref}
                  className="inline-flex items-center justify-center px-5 py-2 rounded-[var(--radius-pill)] border border-[#C5A15A]/60 bg-[#3B2021]/65 text-[#E9DFC5] font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.18em] transition-[background-color,border-color,color] duration-[var(--duration-fast)] hover:bg-[#C5A15A] hover:border-[#C5A15A] hover:text-[#080908] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
                >
                  Apply
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Pending Syllabus Disclosure Dialog */}
      {selectedSyllabusCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="syllabus-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080908]/85 backdrop-blur-md p-4"
          onClick={() => setSelectedSyllabusCourse(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-[var(--radius-md)] border border-[#C5A15A]/50 bg-[#151514] p-7 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSyllabusCourse(null)}
              aria-label="Close syllabus notice"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E9DFC5]/20 text-[#E9DFC5]/75 hover:border-[#C5A15A] hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            <span className="type-label text-[#C5A15A] block mb-2">
              Course {selectedSyllabusCourse.number} ·{" "}
              {selectedSyllabusCourse.disciplineLabel}
            </span>
            <h3
              id="syllabus-modal-title"
              className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl text-[#F4F2ED] mb-4 pr-8"
            >
              {selectedSyllabusCourse.title}
            </h3>
            <p className="font-[family-name:var(--font-sans)] text-sm text-[#E9DFC5]/82 leading-relaxed mb-6">
              Detailed syllabus modules for this discipline are pending official
              publication by the institute. To enquire about curriculum details
              or admissions, please proceed to the Admissions page.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E9DFC5]/12">
              <button
                type="button"
                onClick={() => setSelectedSyllabusCourse(null)}
                className="px-5 py-2 rounded-[var(--radius-pill)] border border-[#E9DFC5]/22 text-xs font-semibold uppercase tracking-[0.16em] text-[#E9DFC5]/80 hover:border-[#C5A15A] hover:text-[#C5A15A] transition-colors cursor-pointer"
              >
                Close
              </button>
              <Link
                href={selectedSyllabusCourse.applyHref}
                className="px-6 py-2 rounded-[var(--radius-pill)] bg-[#C5A15A] text-[#080908] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E9DFC5] transition-colors"
              >
                Go to Admissions
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
