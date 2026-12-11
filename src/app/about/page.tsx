import type { Metadata } from "next";
import FloatingNav from "@/components/navigation/FloatingNav";
import AboutHero from "@/components/about/AboutHero";
import MovingFilmstrip from "@/components/about/MovingFilmstrip";
import DirectorMessage from "@/components/about/DirectorMessage";
import VisionMission from "@/components/about/VisionMission";

export const metadata: Metadata = {
  title: "About — Deviradhamani Institute of Film Technology",
  description:
    "About Deviradhamani Institute of Film Technology — The story behind the vision, message from the Director, and our vision and mission.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080908] text-[#F4F2ED]">
      <FloatingNav />
      <AboutHero />
      <MovingFilmstrip direction="rtl" curve="up" />
      <DirectorMessage />
      <MovingFilmstrip direction="ltr" curve="down" />
      <VisionMission />
    </main>
  );
}
