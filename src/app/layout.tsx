import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "The Royal India | Luxury Restaurant & Bar",
  description: "Experience the finest North Indian cuisine and premium cocktails in a cinematic atmosphere. Elegant dining at its best.",
};

import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          inter.variable,
          playfair.variable,
          "antialiased bg-luxury-black text-white"
        )}
      >
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
