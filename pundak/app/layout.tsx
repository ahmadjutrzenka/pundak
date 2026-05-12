import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PUNDAK Nusantara",
  description: "Conveying the story of Nusantara through design.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#111111]">
        <div className="bg-black text-white text-xs text-center py-2 px-4 tracking-widest">
          FREE ENGRAVE ON WEB ONLY &amp; ADDITIONAL DISCOUNT 10% — Code:
          HACKTIV8
        </div>

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
