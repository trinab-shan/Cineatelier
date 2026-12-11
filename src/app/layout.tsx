import type { Metadata } from "next";
import MotionProvider from "@/components/motion/MotionProvider";
import GlobalFooter from "@/components/footer/GlobalFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deviradhamani Institute of Film Technology",
  description:
    "The Language of Cinema — Filmmaking education across 10 disciplines and 6 cinema languages.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#080908] text-[#F4F2ED]">
        <MotionProvider>
          <div className="flex-1">{children}</div>
          <GlobalFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
