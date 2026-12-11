import type { Metadata } from "next";
import PlaceholderPage from "@/components/sections/PlaceholderPage";

export const metadata: Metadata = {
  title: "Facilities — Deviradhamani Institute of Film Technology",
};

export default function FacilitiesPage() {
  return (
    <PlaceholderPage
      label="CAMPUS & STUDIO"
      title="FACILITIES"
      subtitle="In-built auditorium, cinema equipment, musical instruments, and residential hostel."
    />
  );
}
