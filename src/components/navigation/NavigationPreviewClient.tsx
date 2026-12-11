"use client";

import { useState } from "react";
import FloatingNav from "@/components/navigation/FloatingNav";
import { NAV_LINKS } from "@/data/navigation";

export default function NavigationPreviewClient() {
  const [activeRoute, setActiveRoute] = useState<string>("/");

  return (
    <div className="min-h-screen bg-[#080908] text-[#F4F2ED]">
      <FloatingNav activeHrefOverride={activeRoute} />

      {/* Band 1: Atmospheric Top (Tests initial translucent glass state) */}
      <section
        className="min-h-[85vh] flex items-center pt-28 pb-20 border-b border-[#E9DFC5]/10"
        style={{ background: "var(--gradient-burgundy-charcoal)" }}
      >
        <div className="container-editorial flex flex-col gap-6">
          <span className="type-label text-[#C5A15A]">
            Phase 2 — Navigation Preview
          </span>
          <h1 className="type-section text-[#F4F2ED]">FLOATING NAVIGATION</h1>
          <p className="type-supporting italic text-[#E9DFC5] max-w-2xl">
            Scroll down to observe the transition from translucent charcoal
            glass to the darker scrolled state.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="type-label text-[#E9DFC5]/60 mr-2">
              Test Active Link:
            </span>
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => setActiveRoute(item.href)}
                className={[
                  "px-3.5 py-1.5 rounded-[var(--radius-pill)] text-xs uppercase tracking-[0.14em] border transition-colors duration-[var(--duration-fast)] cursor-pointer",
                  activeRoute === item.href
                    ? "bg-[#C5A15A] border-[#C5A15A] text-[#080908] font-semibold"
                    : "border-[#E9DFC5]/20 text-[#E9DFC5]/80 hover:border-[#C5A15A]/60",
                ].join(" ")}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Charcoal Surface (Tests scrolled state) */}
      <section className="min-h-[70vh] flex items-center py-[var(--section-py)] bg-[#151514] border-b border-[#E9DFC5]/10">
        <div className="container-editorial max-w-3xl">
          <span className="type-label text-[#C5A15A]">Scroll State</span>
          <h2 className="type-editorial text-[#E9DFC5] mt-2">
            Darker Scrolled Glass & Gold Hairline
          </h2>
          <p className="mt-4 text-[var(--text-body)] text-[#E9DFC5]/75">
            Once scrolled past 32px, the navigation smoothly transitions to a
            deeper charcoal surface with an antique gold border accent,
            preserving legibility over bright or high-contrast sections without
            layout shifts.
          </p>
        </div>
      </section>

      {/* Band 3: Forest Shadow Surface (Tests accessibility & keyboard notes) */}
      <section
        className="min-h-[70vh] flex items-center py-[var(--section-py)]"
        style={{ background: "var(--gradient-charcoal-forest)" }}
      >
        <div className="container-editorial max-w-3xl">
          <span className="type-label text-[#C5A15A]">Accessibility</span>
          <h2 className="type-editorial text-[#E9DFC5] mt-2">
            Keyboard & Mobile Drawer Verification
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-[#E9DFC5]/80">
            <li>• Press Tab to verify visible antique-gold focus rings.</li>
            <li>
              • Resize below 1280px (or use mobile view) to test the responsive
              drawer toggle.
            </li>
            <li>
              • Press Escape while the mobile drawer is open to close it and
              restore focus to the menu button.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
