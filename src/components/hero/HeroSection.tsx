"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HERO_POSTER, HERO_VIDEO_SEQUENCE } from "@/data/hero";

const CROSSFADE_LEAD_SECONDS = 0.55;

export default function HeroSection() {
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [videoReady, setVideoReady] = useState(false);

  const videoRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([
    null,
    null,
  ]);
  const transitioningRef = useRef(false);
  const activeClipRef = useRef(0);
  const activeSlotRef = useRef<0 | 1>(0);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroMetaRef = useRef<HTMLDivElement>(null);

  // Sync refs with state for event handlers
  useEffect(() => {
    activeClipRef.current = activeClipIndex;
  }, [activeClipIndex]);

  useEffect(() => {
    activeSlotRef.current = activeSlot;
  }, [activeSlot]);

  // GSAP coordinated entrance timeline (plays once, respects prefers-reduced-motion)
  useEffect(() => {
    const container = heroContentRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = container.querySelectorAll("[data-hero-reveal]");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.09,
          clearProps: "transform",
        }
      );

      if (heroMetaRef.current) {
        tl.fromTo(
          heroMetaRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
          "-=0.45"
        );
      }
    });

    return () => mm.revert();
  }, []);

  // Initialize Slot 0 with clip 0 and preload clip 1 into Slot 1
  useEffect(() => {
    const slot0 = videoRefs.current[0];
    const slot1 = videoRefs.current[1];
    if (!slot0 || !slot1) return;

    slot0.src = HERO_VIDEO_SEQUENCE[0].src;
    slot0.load();
    slot0.play().catch(() => {
      // Autoplay may be blocked; poster fallback remains visible
    });

    slot1.src = HERO_VIDEO_SEQUENCE[1].src;
    slot1.load();
  }, []);

  const advanceToNextClip = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;

    const currentIdx = activeClipRef.current;
    const nextIdx = (currentIdx + 1) % HERO_VIDEO_SEQUENCE.length;
    const upcomingIdx = (nextIdx + 1) % HERO_VIDEO_SEQUENCE.length;

    const outgoingSlot = activeSlotRef.current;
    const incomingSlot: 0 | 1 = outgoingSlot === 0 ? 1 : 0;

    const incomingVideo = videoRefs.current[incomingSlot];
    const outgoingVideo = videoRefs.current[outgoingSlot];

    if (!incomingVideo || !outgoingVideo) {
      transitioningRef.current = false;
      return;
    }

    // Ensure incoming video starts from frame 0
    try {
      incomingVideo.currentTime = 0;
    } catch {
      // Ignore if metadata not yet seekable
    }

    incomingVideo.play().catch(() => {
      // Ignore autoplay promise rejection
    });

    setActiveSlot(incomingSlot);
    setActiveClipIndex(nextIdx);

    // After crossfade completes, pause outgoing and preload the clip after next
    window.setTimeout(() => {
      outgoingVideo.pause();
      outgoingVideo.src = HERO_VIDEO_SEQUENCE[upcomingIdx].src;
      outgoingVideo.load();
      transitioningRef.current = false;
    }, 750);
  }, []);

  const handleTimeUpdate = (slot: 0 | 1) => {
    if (slot !== activeSlotRef.current || transitioningRef.current) return;
    const el = videoRefs.current[slot];
    if (!el || !el.duration || !Number.isFinite(el.duration)) return;

    if (el.duration - el.currentTime <= CROSSFADE_LEAD_SECONDS) {
      advanceToNextClip();
    }
  };

  const handleEnded = (slot: 0 | 1) => {
    if (slot !== activeSlotRef.current) return;
    advanceToNextClip();
  };

  const currentClip = HERO_VIDEO_SEQUENCE[activeClipIndex];

  return (
    <section
      aria-label="Hero showcase"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#080908] flex items-end md:items-center pt-28 pb-14 sm:pb-16 md:pt-32 md:pb-20"
    >
      {/* Base Poster Fallback */}
      <Image
        src={HERO_POSTER}
        alt="Deviradhamani Institute of Film Technology cinematography frame"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center z-0 opacity-75"
      />

      {/* Dual-Buffer Sequential Video Background */}
      {[0, 1].map((slot) => {
        const isSlotActive = activeSlot === slot;
        return (
          <video
            key={slot}
            ref={(el) => {
              videoRefs.current[slot] = el;
            }}
            muted
            playsInline
            preload="auto"
            poster={HERO_POSTER}
            onCanPlay={() => {
              if (!videoReady) setVideoReady(true);
            }}
            onTimeUpdate={() => handleTimeUpdate(slot as 0 | 1)}
            onEnded={() => handleEnded(slot as 0 | 1)}
            aria-hidden="true"
            className={[
              "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out pointer-events-none",
              isSlotActive && videoReady ? "opacity-100 z-[2]" : "opacity-0 z-[1]",
            ].join(" ")}
          />
        );
      })}

      {/* Layered Cinematic Overlays & Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] pointer-events-none bg-[#080908]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] pointer-events-none bg-gradient-to-r from-[#080908]/90 via-[#080908]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] pointer-events-none bg-gradient-to-b from-[#080908]/55 via-transparent to-[#080908]/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 15% 80%, rgba(59, 32, 33, 0.34) 0%, transparent 56%)",
        }}
      />

      {/* Asymmetric Editorial Content */}
      <div className="relative z-10 w-full max-w-[var(--container-max)] mx-auto px-5 sm:px-8 lg:px-12">
        <div ref={heroContentRef} className="max-w-3xl">
          {/* Small Label */}
          <p
            data-hero-reveal
            className="type-label text-[#C5A15A] mb-4 sm:mb-5"
          >
            DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY
          </p>

          {/* Main Editorial Statement */}
          <p
            data-hero-reveal
            className="font-[family-name:var(--font-serif)] text-xl sm:text-2xl md:text-3xl tracking-[0.14em] uppercase text-[#E9DFC5] mb-2"
          >
            THE LANGUAGE OF CINEMA
          </p>

          {/* Oversized Display Word */}
          <h1
            data-hero-reveal
            className="type-hero text-[#F4F2ED] tracking-[0.02em] mb-4 sm:mb-5"
          >
            CREATE.
          </h1>

          {/* Supporting Statement */}
          <p
            data-hero-reveal
            className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl md:text-[2.25rem] leading-[1.2] text-[#E9DFC5] mb-2"
          >
            Direct your vision. Tell your story.
          </p>

          {/* Short Script Accent */}
          <p
            data-hero-reveal
            className="type-script text-3xl sm:text-4xl md:text-[2.75rem] text-[#C5A15A] mb-5"
          >
            Creating cinematic visions.
          </p>

          {/* Concise Supporting Line */}
          <p
            data-hero-reveal
            className="font-[family-name:var(--font-sans)] text-sm sm:text-base text-[#E9DFC5]/80 max-w-xl leading-relaxed mb-8"
          >
            Immersive, practice-driven filmmaking education across 10 core
            disciplines and 6 cinema languages.
          </p>

          {/* Restrained Antique-Gold CTAs */}
          <div
            data-hero-reveal
            className="flex flex-wrap items-center gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              <Link
                href="/courses"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C5A15A] text-[#080908] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] transition-[background-color] duration-[var(--duration-fast)] hover:bg-[#E9DFC5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
              >
                <span>Explore Courses</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center px-7 py-3.5 rounded-full border border-[#C5A15A]/55 bg-[#151514]/45 backdrop-blur-md text-[#E9DFC5] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] transition-[border-color,background-color,color] duration-[var(--duration-fast)] hover:border-[#C5A15A] hover:bg-[#C5A15A]/15 hover:text-[#F4F2ED] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
              >
                Discover the Institute
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Sequence Metadata Pill (Bottom Right) */}
      <div
        ref={heroMetaRef}
        className="hidden sm:flex items-center gap-3 absolute bottom-6 right-6 lg:right-12 z-10 px-4 py-2 rounded-full border border-[#E9DFC5]/15 bg-[#151514]/55 backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#C5A15A]" />
        <span className="font-[family-name:var(--font-sans)] text-[10px] tracking-[0.18em] uppercase text-[#C5A15A]">
          0{activeClipIndex + 1} / 0{HERO_VIDEO_SEQUENCE.length}
        </span>
        <span className="font-[family-name:var(--font-sans)] text-[10px] tracking-[0.14em] uppercase text-[#E9DFC5]/75">
          {currentClip.title}
        </span>
      </div>
    </section>
  );
}
