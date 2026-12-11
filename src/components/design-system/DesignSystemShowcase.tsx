"use client";

import { useEffect, useState } from "react";

const COLORS = [
  { name: "Obsidian", hex: "#080908", token: "--color-obsidian", role: "Primary canvas & deep negative space" },
  { name: "Charcoal", hex: "#151514", token: "--color-charcoal", role: "Secondary surfaces & editorial bands" },
  { name: "Forest Shadow", hex: "#151914", token: "--color-forest-shadow", role: "Subtle atmospheric surface shift" },
  { name: "Antique Gold", hex: "#C5A15A", token: "--color-antique-gold", role: "Restrained accent, script & hairlines" },
  { name: "Muted Bronze", hex: "#927247", token: "--color-muted-bronze", role: "Secondary metallic trim & gradients" },
  { name: "Deep Burgundy", hex: "#3B2021", token: "--color-deep-burgundy", role: "Selected editorial & dramatic gradients" },
  { name: "Burnt Wine", hex: "#672F31", token: "--color-burnt-wine", role: "Warm crimson highlight & active borders" },
  { name: "Warm Ivory", hex: "#E9DFC5", token: "--color-warm-ivory", role: "Editorial serif & script typography" },
  { name: "Soft White", hex: "#F4F2ED", token: "--color-soft-white", role: "Primary high-contrast display & body" },
];

const FONTS = [
  {
    name: "Beau Rivage",
    token: "--font-script",
    role: "Signature script — short expressive phrases only",
    sample: "Creating cinematic visions",
    className: "font-[family-name:var(--font-script)] text-[clamp(2rem,4vw,3.5rem)] text-[#C5A15A]",
    restriction: "Never use for paragraphs, navigation, or small labels.",
  },
  {
    name: "Cormorant Garamond",
    token: "--font-serif",
    role: "Main editorial serif — headings, italics, course titles",
    sample: "Where creativity meets the art of cinema.",
    className: "font-[family-name:var(--font-serif)] italic text-[clamp(1.75rem,3vw,3rem)] text-[#E9DFC5]",
    restriction: "Weights 300–700 (normal & italic) loaded locally.",
  },
  {
    name: "Anton",
    token: "--font-display",
    role: "Oversized uppercase display — hero & section statements",
    sample: "THE LANGUAGE OF CINEMA",
    className: "font-[family-name:var(--font-display)] uppercase tracking-[0.02em] text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[0.95] text-[#F4F2ED]",
    restriction: "Reserve for dramatic, high-scale uppercase statements.",
  },
  {
    name: "Manrope",
    token: "--font-sans",
    role: "Interface sans — navigation, body copy, buttons, labels",
    sample: "Practical, industry-oriented film education across ten disciplines and six cinema languages.",
    className: "font-[family-name:var(--font-sans)] text-base leading-relaxed text-[#E9DFC5]/85 max-w-xl",
    restriction: "Weights 200–800 loaded locally.",
  },
];

const TYPE_SCALE = [
  { id: "hero", label: "Hero Display", range: "90–180px desktop", token: "--text-hero", sample: "CREATE.", className: "type-hero text-[#F4F2ED]" },
  { id: "section", label: "Section Display", range: "56–110px desktop", token: "--text-section", sample: "THE ART OF MAKING", className: "type-section text-[#F4F2ED]" },
  { id: "editorial", label: "Editorial Heading", range: "40–80px desktop", token: "--text-editorial", sample: "Beyond the Classroom", className: "type-editorial text-[#E9DFC5]" },
  { id: "supporting", label: "Supporting Heading", range: "24–40px", token: "--text-supporting", sample: "An immersive Gurukulam approach to filmmaking.", className: "type-supporting italic text-[#E9DFC5]/90" },
  { id: "body", label: "Body Copy", range: "15–18px", token: "--text-body", sample: "Dedicated practice in direction, cinematography, sound, and digital cinema within a residential campus.", className: "text-[var(--text-body)] leading-[var(--leading-body)] text-[#F4F2ED]/85 max-w-2xl" },
  { id: "label", label: "Small Label", range: "10–13px", token: "--text-label", sample: "01 — DESIGN SYSTEM FOUNDATION", className: "type-label text-[#C5A15A]" },
];

const GRADIENTS = [
  { name: "Obsidian → Charcoal", token: "--gradient-obsidian-charcoal", style: { background: "var(--gradient-obsidian-charcoal)" } },
  { name: "Charcoal → Forest Shadow", token: "--gradient-charcoal-forest", style: { background: "var(--gradient-charcoal-forest)" } },
  { name: "Deep Burgundy → Charcoal", token: "--gradient-burgundy-charcoal", style: { background: "var(--gradient-burgundy-charcoal)" } },
  { name: "Muted Bronze → Antique Gold", token: "--gradient-bronze-gold", style: { background: "var(--gradient-bronze-gold)" } },
];

const MOTION_PRESETS = [
  { name: "Fast", duration: "220ms", token: "--duration-fast", ease: "--ease-subtle" },
  { name: "Base", duration: "420ms", token: "--duration-base", ease: "--ease-cinematic" },
  { name: "Slow", duration: "750ms", token: "--duration-slow", ease: "--ease-editorial" },
  { name: "Cinematic", duration: "1100ms", token: "--duration-cinematic", ease: "--ease-cinematic" },
];

export default function DesignSystemShowcase() {
  const [motionActive, setMotionActive] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <main className="min-h-screen bg-[#080908] text-[#F4F2ED] pb-24">
      {/* Header */}
      <header className="border-b border-[#E9DFC5]/10 py-12 md:py-16">
        <div className="container-editorial flex flex-col gap-4">
          <span className="type-label text-[#C5A15A]">
            Phase 1 — Visual Foundation Preview
          </span>
          <h1 className="type-section text-[#F4F2ED]">DESIGN SYSTEM</h1>
          <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl tracking-wide text-[#E9DFC5]">
            Deviradhamani Institute of Film Technology
          </p>
          <p className="type-script text-3xl md:text-4xl text-[#C5A15A]">
            Creating cinematic visions
          </p>
          <p className="text-[var(--text-body)] text-[#E9DFC5]/75 max-w-2xl">
            Cinematic editorial luxury, restrained glassmorphism, and fluid
            typography tokens.{" "}
            {viewportWidth !== null && (
              <span className="text-[#C5A15A]">
                Current viewport: {viewportWidth}px
              </span>
            )}
          </p>
        </div>
      </header>

      {/* 1. Colour System */}
      <section className="py-[var(--section-py)] border-b border-[#E9DFC5]/10">
        <div className="container-editorial">
          <div className="mb-10">
            <span className="type-label text-[#C5A15A]">01 — Palette</span>
            <h2 className="type-editorial text-[#E9DFC5] mt-2">
              Nine Brand Colour Tokens
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[var(--grid-gap-sm)]">
            {COLORS.map((c) => (
              <div
                key={c.hex}
                className="border border-[#E9DFC5]/12 bg-[#151514] rounded-[var(--radius-sm)] overflow-hidden"
              >
                <div
                  className="h-24 w-full border-b border-[#E9DFC5]/10"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="p-5 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-[family-name:var(--font-serif)] text-xl text-[#F4F2ED]">
                      {c.name}
                    </span>
                    <code className="text-xs text-[#C5A15A] tracking-wider">
                      {c.hex}
                    </code>
                  </div>
                  <code className="text-[11px] text-[#E9DFC5]/50">
                    {c.token}
                  </code>
                  <p className="text-xs text-[#E9DFC5]/75 mt-2">{c.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Four Font Families */}
      <section className="py-[var(--section-py)] border-b border-[#E9DFC5]/10">
        <div className="container-editorial">
          <div className="mb-10">
            <span className="type-label text-[#C5A15A]">02 — Typefaces</span>
            <h2 className="type-editorial text-[#E9DFC5] mt-2">
              Four Local Font Families
            </h2>
          </div>

          <div className="divide-y divide-[#E9DFC5]/10">
            {FONTS.map((f) => (
              <div
                key={f.name}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
              >
                <div className="lg:col-span-4 flex flex-col gap-1">
                  <span className="text-lg font-medium text-[#F4F2ED]">
                    {f.name}
                  </span>
                  <code className="text-xs text-[#C5A15A]">{f.token}</code>
                  <p className="text-xs text-[#E9DFC5]/70 mt-1">{f.role}</p>
                  <p className="text-[11px] text-[#927247] mt-1">
                    {f.restriction}
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <p className={f.className}>{f.sample}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Fluid Typography Hierarchy */}
      <section className="py-[var(--section-py)] border-b border-[#E9DFC5]/10">
        <div className="container-editorial">
          <div className="mb-10">
            <span className="type-label text-[#C5A15A]">03 — Scale</span>
            <h2 className="type-editorial text-[#E9DFC5] mt-2">
              Responsive Clamp Hierarchy
            </h2>
          </div>

          <div className="flex flex-col gap-10">
            {TYPE_SCALE.map((t) => (
              <div
                key={t.id}
                className="border-l border-[#C5A15A]/40 pl-6 py-1"
              >
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="type-label text-[#C5A15A]">{t.label}</span>
                  <code className="text-[11px] text-[#E9DFC5]/55">
                    {t.token} ({t.range})
                  </code>
                </div>
                <p className={t.className}>{t.sample}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Spacing, Containers, Borders & Gradients */}
      <section className="py-[var(--section-py)] border-b border-[#E9DFC5]/10">
        <div className="container-editorial flex flex-col gap-14">
          <div>
            <span className="type-label text-[#C5A15A]">
              04 — Layout & Surfaces
            </span>
            <h2 className="type-editorial text-[#E9DFC5] mt-2">
              Containers, Gradients & Borders
            </h2>
          </div>

          {/* Container widths */}
          <div className="flex flex-col gap-3">
            <p className="type-label text-[#E9DFC5]/70">Container Tokens</p>
            <div className="space-y-3">
              <div className="max-w-[var(--container-narrow)] border border-[#E9DFC5]/20 bg-[#151514] px-4 py-3 text-xs text-[#E9DFC5]">
                <code>--container-narrow</code> (70rem / 1120px)
              </div>
              <div className="max-w-[var(--container-max)] border border-[#C5A15A]/35 bg-[#151514] px-4 py-3 text-xs text-[#E9DFC5]">
                <code>--container-max</code> (90rem / 1440px)
              </div>
            </div>
          </div>

          {/* Gradients */}
          <div>
            <p className="type-label text-[#E9DFC5]/70 mb-4">
              Subtle Atmospheric Gradients
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--grid-gap-sm)]">
              {GRADIENTS.map((g) => (
                <div
                  key={g.name}
                  className="h-32 rounded-[var(--radius-sm)] border border-[#E9DFC5]/15 p-4 flex flex-col justify-end"
                  style={g.style}
                >
                  <span className="text-sm font-medium text-[#F4F2ED]">
                    {g.name}
                  </span>
                  <code className="text-[11px] text-[#E9DFC5]/70">
                    {g.token}
                  </code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Restrained Glassmorphism */}
      <section className="py-[var(--section-py)] border-b border-[#E9DFC5]/10">
        <div className="container-editorial">
          <div className="mb-10">
            <span className="type-label text-[#C5A15A]">
              05 — Glassmorphism
            </span>
            <h2 className="type-editorial text-[#E9DFC5] mt-2">
              Selective Translucent Overlays
            </h2>
            <p className="text-sm text-[#E9DFC5]/70 mt-2 max-w-xl">
              Reserved for floating navigation, metadata overlays, and small
              controls — never for body copy blocks.
            </p>
          </div>

          <div
            className="relative rounded-[var(--radius-md)] border border-[#E9DFC5]/10 p-8 md:p-12 overflow-hidden"
            style={{ background: "var(--gradient-burgundy-charcoal)" }}
          >
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
              <div className="glass-surface rounded-[var(--radius-pill)] px-6 py-3 flex items-center gap-6">
                <span className="type-label text-[#C5A15A]">Floating Nav</span>
                <span className="text-xs text-[#E9DFC5]/80">About</span>
                <span className="text-xs text-[#E9DFC5]/80">Disciplines</span>
                <span className="text-xs text-[#E9DFC5]/80">Admissions</span>
              </div>

              <div className="glass-surface glass-surface--gold rounded-[var(--radius-sm)] px-5 py-3">
                <span className="type-label text-[#C5A15A] block">
                  Hero Metadata Pill
                </span>
                <span className="text-xs text-[#F4F2ED]">
                  24 FPS • 16:9 Cinema Frame
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Buttons & Interaction States */}
      <section className="py-[var(--section-py)] border-b border-[#E9DFC5]/10">
        <div className="container-editorial">
          <div className="mb-10">
            <span className="type-label text-[#C5A15A]">
              06 — Interactions
            </span>
            <h2 className="type-editorial text-[#E9DFC5] mt-2">
              Buttons & States
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              className="px-7 py-3.5 rounded-[var(--radius-pill)] bg-[#C5A15A] text-[#080908] text-xs font-semibold uppercase tracking-[0.18em] transition-[var(--transition-color)] hover:bg-[#E9DFC5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A] cursor-pointer"
            >
              Explore Disciplines
            </button>

            <button
              type="button"
              className="px-7 py-3.5 rounded-[var(--radius-pill)] border border-[#E9DFC5]/35 text-[#F4F2ED] text-xs font-semibold uppercase tracking-[0.18em] transition-[var(--transition-color)] hover:border-[#C5A15A] hover:text-[#C5A15A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A] cursor-pointer"
            >
              Discover the Institute
            </button>

            <button
              type="button"
              className="px-7 py-3.5 rounded-[var(--radius-pill)] bg-[#3B2021] border border-[#672F31] text-[#E9DFC5] text-xs font-semibold uppercase tracking-[0.18em] transition-[var(--transition-color)] hover:bg-[#672F31] cursor-pointer"
            >
              Apply Now
            </button>

            <button
              type="button"
              disabled
              className="px-7 py-3.5 rounded-[var(--radius-pill)] border border-[#E9DFC5]/15 text-[#E9DFC5]/35 text-xs font-semibold uppercase tracking-[0.18em] cursor-not-allowed"
            >
              Disabled State
            </button>
          </div>
        </div>
      </section>

      {/* 7. Motion Tokens */}
      <section className="py-[var(--section-py)]">
        <div className="container-editorial">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="type-label text-[#C5A15A]">07 — Motion</span>
              <h2 className="type-editorial text-[#E9DFC5] mt-2">
                Duration & Easing Tokens
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setMotionActive((prev) => !prev)}
              className="px-5 py-2.5 rounded-[var(--radius-pill)] border border-[#C5A15A]/50 text-xs uppercase tracking-[0.16em] text-[#C5A15A] hover:bg-[#C5A15A]/10 transition-[var(--transition-color)] cursor-pointer"
            >
              {motionActive ? "Reset Motion" : "Preview Motion"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOTION_PRESETS.map((m) => (
              <div
                key={m.name}
                className="border border-[#E9DFC5]/12 bg-[#151514] p-5 rounded-[var(--radius-sm)]"
              >
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="text-[#F4F2ED] font-medium">
                    {m.name} ({m.duration})
                  </span>
                  <code className="text-[#C5A15A]">{m.token}</code>
                </div>
                <div className="h-2 w-full bg-[#080908] rounded-full overflow-hidden">
                  <div
                    className="h-full w-1/4 bg-[#C5A15A] rounded-full"
                    style={{
                      transform: motionActive ? "translateX(300%)" : "translateX(0%)",
                      transitionProperty: "transform",
                      transitionDuration: `var(${m.token})`,
                      transitionTimingFunction: `var(${m.ease})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
