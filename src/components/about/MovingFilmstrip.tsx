import { FILMSTRIP_FRAME_LABELS } from "@/data/about";

interface MovingFilmstripProps {
  direction: "rtl" | "ltr";
  curve?: "up" | "down";
}

export default function MovingFilmstrip({
  direction,
  curve = "up",
}: MovingFilmstripProps) {
  const frames = [...FILMSTRIP_FRAME_LABELS, ...FILMSTRIP_FRAME_LABELS];

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-[#080908] py-3 sm:py-4 select-none"
    >
      {/* Subtle Perspective Curved Film Track */}
      <div
        className="relative w-full overflow-hidden border-y border-[#927247]/40 bg-[#0B0C0B] shadow-[inset_0_0_28px_rgba(0,0,0,0.85)]"
        style={{
          transform:
            curve === "up"
              ? "perspective(1100px) rotateX(6deg)"
              : "perspective(1100px) rotateX(-6deg)",
        }}
      >
        {/* Top Perforations */}
        <div
          className="h-3 sm:h-3.5 w-full border-b border-[#927247]/25"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0px, transparent 10px, rgba(197, 161, 90, 0.24) 10px, rgba(197, 161, 90, 0.24) 22px, transparent 22px, transparent 34px)",
            backgroundSize: "34px 7px",
            backgroundPosition: "center",
            backgroundRepeat: "repeat-x",
          }}
        />

        {/* Seamless Moving Track */}
        <div
          className={[
            "flex w-max items-stretch py-2 sm:py-2.5",
            direction === "rtl"
              ? "animate-filmstrip-rtl"
              : "animate-filmstrip-ltr",
          ].join(" ")}
        >
          {frames.map((label, index) => (
            <div
              key={`${label}-${index}`}
              className="flex items-center shrink-0"
            >
              <div className="relative mx-1.5 sm:mx-2 flex h-12 sm:h-14 w-36 sm:w-44 items-center justify-between px-3.5 rounded-[2px] border border-[#927247]/35 bg-gradient-to-br from-[#151514] via-[#0E0F0E] to-[#1A1414]">
                <span className="font-[family-name:var(--font-sans)] text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] text-[#C5A15A]/85 uppercase">
                  {label}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#927247]/65" />
                {/* Subtle metallic edge highlight */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A15A]/30 to-transparent" />
              </div>

              {/* Frame Divider Bar */}
              <div className="h-10 sm:h-12 w-px bg-[#927247]/30 shrink-0" />
            </div>
          ))}
        </div>

        {/* Bottom Perforations */}
        <div
          className="h-3 sm:h-3.5 w-full border-t border-[#927247]/25"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0px, transparent 10px, rgba(197, 161, 90, 0.24) 10px, rgba(197, 161, 90, 0.24) 22px, transparent 22px, transparent 34px)",
            backgroundSize: "34px 7px",
            backgroundPosition: "center",
            backgroundRepeat: "repeat-x",
          }}
        />
      </div>

      {/* Left & Right Edge Vignettes for Seamless Fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#080908] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#080908] to-transparent" />
    </div>
  );
}
