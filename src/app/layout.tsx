import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { DemoDataProvider } from "@/components/common/DemoDataProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VidyaCrest Academy | AI-Powered Tuition & Aptitude Platform",
  description:
    "Modern tuition institute platform featuring structured courses, a free no-login AI-powered aptitude test system, downloadable PDF analytics reports, and a comprehensive admin dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <DemoDataProvider>{children}</DemoDataProvider>
      </body>
    </html>
  );
}
