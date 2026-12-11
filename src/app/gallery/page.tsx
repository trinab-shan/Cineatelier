import type { Metadata } from "next";
import PlaceholderPage from "@/components/sections/PlaceholderPage";

export const metadata: Metadata = {
  title: "Gallery — Deviradhamani Institute of Film Technology",
};

export default function GalleryPage() {
  return (
    <PlaceholderPage
      label="VISUAL ARCHIVE"
      title="GALLERY"
      subtitle="Frames of cinema, light, shadow, and motion."
    />
  );
}
