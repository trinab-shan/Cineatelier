import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import FloatingNav from "@/components/navigation/FloatingNav";

interface PlaceholderPageProps {
  label: string;
  title: string;
  subtitle: string;
}

export default function PlaceholderPage({
  label,
  title,
  subtitle,
}: PlaceholderPageProps) {
  return (
    <main className="min-h-screen bg-[#080908] text-[#F4F2ED] flex flex-col justify-center pt-32 pb-20">
      <FloatingNav />
      <div className="container-editorial max-w-3xl">
        <span className="type-label text-[#C5A15A] block mb-4">{label}</span>
        <h1 className="type-section text-[#F4F2ED] mb-4">{title}</h1>
        <p className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl text-[#E9DFC5] mb-6">
          {subtitle}
        </p>
        <p className="font-[family-name:var(--font-sans)] text-[var(--text-body)] text-[#E9DFC5]/75 leading-relaxed mb-10">
          Deviradhamani Institute of Film Technology — this section is currently
          staged for the upcoming phase. Explore the homepage for an overview of
          our ten filmmaking disciplines, six cinema languages, and practical
          production training.
        </p>
        <Link
          href="/"
          className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#C5A15A]/60 bg-[#151514] text-[#E9DFC5] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-[var(--duration-fast)] hover:bg-[#C5A15A] hover:text-[#080908] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A15A]"
        >
          <ArrowLeft
            size={15}
            className="transition-transform duration-[var(--duration-fast)] group-hover:-translate-x-1"
          />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </main>
  );
}
