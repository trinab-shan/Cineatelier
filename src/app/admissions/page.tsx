import type { Metadata } from "next";
import PlaceholderPage from "@/components/sections/PlaceholderPage";

export const metadata: Metadata = {
  title: "Admissions — Deviradhamani Institute of Film Technology",
};

export default function AdmissionsPage() {
  return (
    <PlaceholderPage
      label="BEGIN YOUR JOURNEY"
      title="ADMISSIONS"
      subtitle="Enquiries for our residential filmmaking programmes in Thoraipakkam, Chennai."
    />
  );
}
