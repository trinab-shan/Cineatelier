import type { Metadata } from "next";
import PlaceholderPage from "@/components/sections/PlaceholderPage";

export const metadata: Metadata = {
  title: "Faculty — Deviradhamani Institute of Film Technology",
};

export default function FacultyPage() {
  return (
    <PlaceholderPage
      label="MENTORSHIP"
      title="FACULTY"
      subtitle="Guidance from visiting directors, artists, and cinema technicians."
    />
  );
}
