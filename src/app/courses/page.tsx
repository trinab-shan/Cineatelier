import type { Metadata } from "next";
import FloatingNav from "@/components/navigation/FloatingNav";
import CoursesSection from "@/components/sections/CoursesSection";

export const metadata: Metadata = {
  title: "Courses — Deviradhamani Institute of Film Technology",
  description:
    "Explore all 10 filmmaking disciplines at Deviradhamani Institute of Film Technology.",
};

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-[#080908] text-[#F4F2ED]">
      <FloatingNav />
      <CoursesSection />
    </main>
  );
}
