"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MapPin, Phone } from "lucide-react";
import { NAV_CTA, NAV_LINKS } from "@/data/navigation";

gsap.registerPlugin(ScrollTrigger);

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "#instagram",
    Icon: InstagramIcon,
  },
  {
    name: "LinkedIn",
    href: "#linkedin",
    Icon: LinkedInIcon,
  },
  {
    name: "YouTube",
    href: "#youtube",
    Icon: YouTubeIcon,
  },
] as const;

export default function GlobalFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = footer.querySelectorAll("[data-footer-reveal]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: footer,
            start: "top 90%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#080908] text-[#F4F2ED] border-t border-[#C5A15A]/25 pt-16 sm:pt-20 pb-10 overflow-hidden"
    >
      <div className="container-editorial">
        {/* Top Row: Brand Identity + Quick Navigation + Contact & Socials */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14 pb-14 border-b border-[#E9DFC5]/12">
          {/* Brand Column */}
          <div data-footer-reveal className="md:col-span-5 flex flex-col gap-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-3.5 w-fit rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
            >
              <div className="relative h-12 w-12 shrink-0">
                <Image
                  src="/logo/logo.png"
                  alt="Deviradhamani Institute of Film Technology Logo"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-[family-name:var(--font-serif)] text-xl sm:text-2xl font-semibold tracking-[0.07em] text-[#F4F2ED] uppercase">
                  Deviradhamani
                </span>
                <span className="font-[family-name:var(--font-sans)] text-[10px] tracking-[0.2em] text-[#C5A15A] uppercase mt-1.5">
                  Institute of Film Technology
                </span>
              </div>
            </Link>

            <p className="type-script text-3xl text-[#C5A15A]">
              Creating cinematic visions.
            </p>

            <p className="font-[family-name:var(--font-sans)] text-sm text-[#E9DFC5]/75 max-w-md leading-relaxed">
              Practical, production-oriented filmmaking education across ten
              disciplines and six cinema languages in a residential Gurukulam
              campus in Chennai.
            </p>
          </div>

          {/* Navigation Column */}
          <div data-footer-reveal className="md:col-span-3">
            <span className="type-label text-[#C5A15A] block mb-5">
              Navigation
            </span>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-6">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-[family-name:var(--font-sans)] text-xs uppercase tracking-[0.16em] text-[#E9DFC5]/78 transition-colors duration-[var(--duration-fast)] hover:text-[#C5A15A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href={NAV_CTA.href}
                  className="font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A15A] transition-colors duration-[var(--duration-fast)] hover:text-[#E9DFC5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
                >
                  {NAV_CTA.label} &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div data-footer-reveal className="md:col-span-4 flex flex-col gap-7">
            <div>
              <span className="type-label text-[#C5A15A] block mb-4">
                Campus &amp; Enquiries
              </span>
              <address className="not-italic space-y-3.5 font-[family-name:var(--font-sans)] text-sm text-[#E9DFC5]/82 leading-relaxed">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    aria-hidden="true"
                    className="text-[#C5A15A] shrink-0 mt-1"
                  />
                  <span>
                    No. 2/279, Suite No. #001, Pillaiyar Koil Street,
                    <br />
                    Thoraipakkam, Chennai – 600097
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    size={16}
                    aria-hidden="true"
                    className="text-[#C5A15A] shrink-0"
                  />
                  <div>
                    <a
                      href="tel:8608033000"
                      className="hover:text-[#C5A15A] transition-colors duration-[var(--duration-fast)]"
                    >
                      8608033000
                    </a>
                    <span className="mx-1.5 text-[#927247]">/</span>
                    <a
                      href="tel:8608933000"
                      className="hover:text-[#C5A15A] transition-colors duration-[var(--duration-fast)]"
                    >
                      8608933000
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail
                    size={16}
                    aria-hidden="true"
                    className="text-[#C5A15A] shrink-0"
                  />
                  <span className="text-[#E9DFC5]/62">
                    [Official Email Placeholder]
                  </span>
                </div>
              </address>
            </div>

            {/* Social Media Icons — Single Horizontal Row */}
            <div>
              <span className="type-label text-[#C5A15A] block mb-4">
                CONNECT WITH US
              </span>
              <div className="flex flex-row items-center gap-4">
                {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={`${name} (placeholder link)`}
                    title={`${name} (Pending official link)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DFC5]/22 bg-[#151514]/80 text-[#E9DFC5]/85 transition-[border-color,color,background-color,transform] duration-[var(--duration-fast)] hover:border-[#C5A15A] hover:bg-[#C5A15A]/15 hover:text-[#C5A15A] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.18em] text-[#E9DFC5]/55">
            &copy; 2026 Deviradhamani Institute of Film Technology. All rights
            reserved.
          </p>
          <p className="font-[family-name:var(--font-serif)] italic text-sm text-[#927247]">
            The Language of Cinema
          </p>
        </div>
      </div>
    </footer>
  );
}
