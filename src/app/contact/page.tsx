import type { Metadata } from "next";
import PlaceholderPage from "@/components/sections/PlaceholderPage";

export const metadata: Metadata = {
  title: "Contact — Deviradhamani Institute of Film Technology",
};

export default function ContactPage() {
  return (
    <PlaceholderPage
      label="GET IN TOUCH"
      title="CONTACT"
      subtitle="Thoraipakkam, Chennai — Phone: 8608033000 / 8608933000."
    />
  );
}
