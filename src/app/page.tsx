import FloatingNav from "@/components/navigation/FloatingNav";
import HeroSection from "@/components/hero/HeroSection";
import InstituteIntroSection from "@/components/sections/InstituteIntroSection";
import TenDisciplinesSection from "@/components/sections/TenDisciplinesSection";
import LearningProductionSection from "@/components/sections/LearningProductionSection";
import CinematicGallerySection from "@/components/sections/CinematicGallerySection";
import PolymorphicDivider from "@/components/visual-effects/PolymorphicDivider";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#080908] text-[#F4F2ED]">
      <FloatingNav />
      <HeroSection />
      <PolymorphicDivider label="The Craft" />
      <InstituteIntroSection />
      <TenDisciplinesSection />
      <LearningProductionSection />
      <PolymorphicDivider label="Reel" />
      <CinematicGallerySection />
    </main>
  );
}
