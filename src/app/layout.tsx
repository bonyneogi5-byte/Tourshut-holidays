import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Tourshut | Travel Agency in Kalyani, West Bengal",
  description: "Tourshut is a trusted travel agency in Kalyani, WB offering affordable domestic and international tour packages from West Bengal.",
  keywords: ["travel agency Kalyani", "tour packages West Bengal", "international tour packages India", "domestic travel packages"],
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${dmSans.variable} ${playfair.variable} font-body antialiased bg-light text-tour_text transition-all duration-300`}>
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
