"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_CTA, NAV_LINKS } from "@/data/navigation";

interface FloatingNavProps {
  /** Optional override for previewing active state on /navigation-preview */
  activeHrefOverride?: string;
}

export default function FloatingNav({ activeHrefOverride }: FloatingNavProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const currentPath = activeHrefOverride ?? pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed top-4 md:top-6 inset-x-0 z-50 px-3 sm:px-6 lg:px-10 xl:px-12 pointer-events-none">
        <div
          className={[
            "pointer-events-auto relative isolate mx-auto max-w-[1380px] overflow-hidden rounded-full",
            "transition-[background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-subtle)]",
            "border backdrop-blur-[28px] backdrop-saturate-[155%]",
            scrolled
              ? "bg-[#080909]/88 border-[#C5A15A]/30 shadow-[0_22px_64px_rgba(0,0,0,0.58),0_4px_18px_rgba(197,161,90,0.055)]"
              : "bg-[#101110]/68 border-[#E9DFC5]/18 shadow-[0_18px_52px_rgba(0,0,0,0.46),inset_0_1px_0_rgba(233,223,197,0.08)]",
          ].join(" ")}
        >
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E9DFC5]/14 to-transparent" />
          <div className="relative flex h-16 sm:h-17 items-center justify-between gap-3 sm:gap-5 px-3.5 sm:px-5 md:px-7">
            {/* Brand Identity (Logo + Official Institute Name) */}
            <Link
              href="/"
              className="group flex min-w-0 items-center gap-2.5 sm:gap-3 shrink-0 xl:w-[320px] 2xl:w-[360px] rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
            >
              <div className="relative h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 shrink-0">
                <Image
                  src="/logo/logo.png"
                  alt="Deviradhamani Institute of Film Technology Logo"
                  fill
                  sizes="40px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-[family-name:var(--font-serif)] text-sm sm:text-base md:text-[17px] font-semibold tracking-[0.06em] sm:tracking-[0.08em] text-[#F4F2ED] uppercase whitespace-nowrap transition-colors duration-[var(--duration-fast)] group-hover:text-[#E9DFC5]">
                  Deviradhamani
                </span>
                <span className="font-[family-name:var(--font-sans)] text-[8.5px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] text-[#C5A15A] uppercase mt-1 whitespace-nowrap">
                  Institute of Film Technology
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links + Apply Now */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-6 2xl:gap-7 ml-auto"
            >
              <ul className="flex items-center gap-5 2xl:gap-6">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={[
                          "relative py-1.5 font-[family-name:var(--font-sans)] text-[12px] font-medium uppercase tracking-[0.14em] transition-colors duration-[var(--duration-fast)]",
                          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A] rounded-[2px]",
                          "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#C5A15A] after:origin-left after:transition-transform after:duration-[var(--duration-base)] after:ease-[var(--ease-cinematic)]",
                          active
                            ? "text-[#F4F2ED] after:scale-x-100"
                            : "text-[#E9DFC5]/78 hover:text-[#F4F2ED] after:scale-x-0 hover:after:scale-x-100",
                        ].join(" ")}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <Link
                href={NAV_CTA.href}
                className="ml-2 shrink-0 px-5 py-2 rounded-[var(--radius-pill)] border border-[#C5A15A]/60 bg-[#3B2021]/65 text-[#E9DFC5] font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.18em] transition-[background-color,border-color,color] duration-[var(--duration-fast)] hover:bg-[#C5A15A] hover:border-[#C5A15A] hover:text-[#080908] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
              >
                {NAV_CTA.label}
              </Link>
            </nav>

            {/* Mobile / Tablet Menu Toggle */}
            <div className="flex xl:hidden items-center gap-3">
              <Link
                href={NAV_CTA.href}
                className="hidden sm:inline-flex px-4 py-1.5 rounded-[var(--radius-pill)] border border-[#C5A15A]/55 bg-[#3B2021]/65 text-[#E9DFC5] font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-[var(--duration-fast)] hover:bg-[#C5A15A] hover:text-[#080908] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
              >
                {NAV_CTA.label}
              </Link>

              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-[#E9DFC5]/18 bg-[#151514]/80 text-[#E9DFC5] hover:border-[#C5A15A]/60 hover:text-[#C5A15A] transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A15A] cursor-pointer"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 xl:hidden bg-[#080908]/92 backdrop-blur-[20px] flex flex-col justify-between pt-24 pb-8 px-6 sm:px-10 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation links" className="my-auto py-6">
              <ul className="flex flex-col divide-y divide-[#E9DFC5]/10 max-w-md mx-auto">
                {NAV_LINKS.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={[
                          "flex items-center justify-between py-3.5 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl tracking-wide transition-colors duration-[var(--duration-fast)]",
                          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]",
                          active
                            ? "text-[#C5A15A]"
                            : "text-[#F4F2ED] hover:text-[#C5A15A]",
                        ].join(" ")}
                      >
                        <span>{item.label}</span>
                        <span className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.2em] text-[#927247]">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8 max-w-md mx-auto">
                <Link
                  href={NAV_CTA.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full py-3.5 rounded-[var(--radius-pill)] border border-[#C5A15A] bg-[#3B2021]/80 text-[#F4F2ED] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C5A15A] hover:text-[#080908] transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
                >
                  {NAV_CTA.label}
                </Link>
              </div>
            </nav>

            <p className="text-center font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.2em] text-[#E9DFC5]/50">
              Deviradhamani Institute of Film Technology
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
