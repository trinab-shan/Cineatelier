"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { GALLERY_FRAMES } from "@/data/gallery";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const header = section.querySelector("[data-gallery-header]");
      const items = section.querySelectorAll("[data-gallery-item]");

      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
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

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const scrollTrackBy = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    const distance = Math.round(track.clientWidth * 0.65);
    track.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || e.pointerType === "touch") return;
    dragState.current = {
      active: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!dragState.current.active || !track) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const toggleVideoPreview = () => {
    if (dragState.current.moved) return;
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid.play().catch(() => {});
      setIsVideoPlaying(true);
    } else {
      vid.pause();
      setIsVideoPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="cinematic-gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-[#151514] text-[#F4F2ED] py-[var(--section-py-lg)] border-t border-[#E9DFC5]/12 overflow-hidden"
    >
      {/* =======================================================
          1. BALANCED EDITORIAL HEADER & CONTROLS
          ======================================================= */}
      <div className="container-editorial mb-12 md:mb-16">
        <div
          data-gallery-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#E9DFC5]/12"
        >
          <div>
            <span className="type-label text-[#C5A15A] block mb-3">
              THE GALLERY
            </span>
            <h2 id="gallery-heading" className="type-section text-[#F4F2ED]">
              FRAMES OF CINEMA.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-6 lg:text-right">
            <div>
              <p className="type-script text-3xl sm:text-4xl text-[#C5A15A]">
                Light, shadow, and motion.
              </p>
              <p className="font-[family-name:var(--font-serif)] italic text-lg text-[#E9DFC5]/80 mt-1">
                Drag, swipe, or step through the filmstrip reel.
              </p>
            </div>

            {/* Subtle Glass Controls */}
            <div className="flex items-center gap-3 self-start sm:self-end">
              <motion.button
                type="button"
                onClick={() => scrollTrackBy("prev")}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.16 }}
                aria-label="Scroll gallery left"
                className="inline-flex items-center justify-center h-11 w-11 rounded-full border border-[#E9DFC5]/20 bg-[#080908]/65 backdrop-blur-md text-[#E9DFC5] transition-colors duration-[var(--duration-fast)] hover:border-[#C5A15A] hover:text-[#C5A15A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A15A] cursor-pointer"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => scrollTrackBy("next")}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.16 }}
                aria-label="Scroll gallery right"
                className="inline-flex items-center justify-center h-11 w-11 rounded-full border border-[#E9DFC5]/20 bg-[#080908]/65 backdrop-blur-md text-[#E9DFC5] transition-colors duration-[var(--duration-fast)] hover:border-[#C5A15A] hover:text-[#C5A15A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A15A] cursor-pointer"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* =======================================================
          2. HORIZONTAL MIXED-WIDTH FILMSTRIP TRACK
          ======================================================= */}
      <div className="border-y border-[#E9DFC5]/12 py-10 md:py-12 bg-[#080908]/45">
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}
          className={[
            "flex items-end gap-6 sm:gap-8 lg:gap-10 overflow-x-auto px-5 sm:px-8 lg:px-14 pb-4",
            "snap-x snap-mandatory lg:snap-none select-none",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            isDragging ? "cursor-grabbing" : "cursor-grab",
          ].join(" ")}
        >
          {GALLERY_FRAMES.map((frame) => (
            <article
              key={frame.number}
              data-gallery-item
              className="shrink-0 snap-center flex flex-col gap-3.5 group"
            >
              {/* Film-inspired Header Row */}
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E9DFC5]/14 pb-2">
                <span className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#C5A15A] leading-none">
                  {frame.number}
                </span>
                <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.2em] text-[#E9DFC5]/65">
                  {frame.title}
                </span>
              </div>

              {/* Mixed-Proportion Media Frame */}
              <div
                className={[
                  "relative overflow-hidden rounded-[var(--radius-sm)] border border-[#E9DFC5]/14 bg-[#080908]",
                  frame.sizeClass,
                ].join(" ")}
              >
                {frame.kind === "image" ? (
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 84vw, (max-width: 1024px) 60vw, 44vw"
                    className="object-cover object-center transition-transform duration-[var(--duration-slow)] ease-[var(--ease-cinematic)] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="relative h-full w-full">
                    <video
                      ref={videoRef}
                      src={frame.src}
                      poster={frame.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover object-center"
                    />
                    <button
                      type="button"
                      onClick={toggleVideoPreview}
                      aria-label={
                        isVideoPlaying
                          ? "Pause studio camera video preview"
                          : "Play studio camera video preview"
                      }
                      className="absolute inset-0 flex items-center justify-center bg-[#080908]/30 hover:bg-[#080908]/15 transition-colors duration-[var(--duration-fast)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C5A15A]"
                    >
                      <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#C5A15A]/70 bg-[#080908]/75 backdrop-blur-md text-[#E9DFC5] font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.18em]">
                        {isVideoPlaying ? (
                          <>
                            <Pause size={14} className="text-[#C5A15A]" />
                            <span>Pause Reel</span>
                          </>
                        ) : (
                          <>
                            <Play size={14} className="text-[#C5A15A]" />
                            <span>Preview Clip</span>
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080908]/50 via-transparent to-transparent"
                />
              </div>

              {/* Caption */}
              <p className="font-[family-name:var(--font-serif)] italic text-base text-[#E9DFC5]/78">
                {frame.caption}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
