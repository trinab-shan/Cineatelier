"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ABOUT_HERO_DATA } from "@/data/about";

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const completedCyclesRef = useRef(0);
  const hasFinishedCyclesRef = useRef(false);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [isFrozen, setIsFrozen] = useState(false);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  // GSAP staggered entrance (respects prefers-reduced-motion)
  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = container.querySelectorAll("[data-about-hero-reveal]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    });

    return () => mm.revert();
  }, []);

  // Controlled visibility-triggered playback across distinct stock clips (3 cycles, then freeze)
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (hasFinishedCyclesRef.current) return;
          if (video.paused) {
            video
              .play()
              .then(() => {
                setVideoVisible(true);
              })
              .catch(() => {
                setVideoVisible(false);
              });
          }
        } else if (!hasFinishedCyclesRef.current && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (!video || hasFinishedCyclesRef.current) return;

    const nextCompleted = completedCyclesRef.current + 1;
    completedCyclesRef.current = nextCompleted;

    if (nextCompleted < ABOUT_HERO_DATA.maxPlaybackCycles) {
      const nextClipSrc =
        ABOUT_HERO_DATA.videoClips[
          nextCompleted % ABOUT_HERO_DATA.videoClips.length
        ];
      setCurrentCycle(nextCompleted + 1);
      video.src = nextClipSrc;
      video.load();
      video.play().catch(() => {
        setVideoVisible(false);
      });
    } else {
      hasFinishedCyclesRef.current = true;
      setIsFrozen(true);
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-hero-heading"
      className="relative min-h-[92svh] md:min-h-[100svh] w-full overflow-hidden bg-[#080908] flex items-end md:items-center pt-32 pb-16 sm:pb-20 md:pt-36 md:pb-24"
    >
      {/* Poster Fallback (visible if reduced motion is active or autoplay is blocked) */}
      <Image
        src={ABOUT_HERO_DATA.posterSrc}
        alt={ABOUT_HERO_DATA.posterAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center z-0 opacity-80"
      />

      {/* Controlled Multi-Clip Stock Video (no loop attribute; plays 3 distinct clips then freezes) */}
      {!prefersReducedMotion && (
        <video
          ref={videoRef}
          src={ABOUT_HERO_DATA.videoClips[0]}
          poster={ABOUT_HERO_DATA.posterSrc}
          muted
          playsInline
          preload="auto"
          onPlaying={() => setVideoVisible(true)}
          onEnded={handleVideoEnded}
          aria-hidden="true"
          className={[
            "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out pointer-events-none",
            videoVisible ? "opacity-100 z-[1]" : "opacity-0 z-[1]",
          ].join(" ")}
        />
      )}

      {/* Layered Cinematic Overlays & Left Readability Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none bg-[#080908]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-[#080908]/92 via-[#080908]/58 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-b from-[#080908]/55 via-transparent to-[#080908]/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 18% 78%, rgba(59, 32, 33, 0.34) 0%, transparent 58%)",
        }}
      />

      {/* Left-Positioned Editorial Composition */}
      <div className="relative z-10 container-editorial w-full">
        <div ref={contentRef} className="max-w-2xl">
          <p
            data-about-hero-reveal
            className="type-label text-[#C5A15A] mb-4 sm:mb-5"
          >
            {ABOUT_HERO_DATA.label}
          </p>

          <h1
            id="about-hero-heading"
            data-about-hero-reveal
            className="type-section text-[#F4F2ED] mb-4 sm:mb-5"
          >
            {ABOUT_HERO_DATA.heading}
          </h1>

          <p
            data-about-hero-reveal
            className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl md:text-[2.25rem] leading-[1.2] text-[#E9DFC5] mb-3"
          >
            {ABOUT_HERO_DATA.secondaryHeading}
          </p>

          <p
            data-about-hero-reveal
            className="type-script text-3xl sm:text-4xl text-[#C5A15A] mb-6"
          >
            {ABOUT_HERO_DATA.scriptAccent}
          </p>

          <p
            data-about-hero-reveal
            className="font-[family-name:var(--font-sans)] text-[var(--text-body)] text-[#E9DFC5]/84 max-w-xl leading-[var(--leading-body)]"
          >
            {ABOUT_HERO_DATA.description}
          </p>
        </div>
      </div>

      {/* Subtle Glassmorphism Reel Status Pill (Bottom Right) */}
      <div
        aria-live="polite"
        className="hidden sm:flex items-center gap-3 absolute bottom-6 right-6 lg:right-12 z-10 px-4 py-2 rounded-full border border-[#E9DFC5]/15 bg-[#151514]/55 backdrop-blur-md"
      >
        <span
          className={[
            "h-1.5 w-1.5 rounded-full transition-colors duration-300",
            isFrozen || prefersReducedMotion ? "bg-[#927247]" : "bg-[#C5A15A]",
          ].join(" ")}
        />
        <span className="font-[family-name:var(--font-sans)] text-[10px] tracking-[0.18em] uppercase text-[#C5A15A]">
          {prefersReducedMotion
            ? "Still Frame"
            : isFrozen
              ? "03 / 03 · Frame Held"
              : `Reel 0${currentCycle} / 0${ABOUT_HERO_DATA.maxPlaybackCycles}`}
        </span>
      </div>
    </section>
  );
}
