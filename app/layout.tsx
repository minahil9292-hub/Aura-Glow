import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import Providers from "@/components/motion/Providers";
import ScrollProgress from "@/components/motion/ScrollProgress";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aura Glow | Premium Skin Care Clinic",
    template: "%s | Aura Glow",
  },
  description:
    "Premium dermatology and skincare clinic offering advanced skin and aesthetic treatments for healthy, glowing, confident skin.",
  openGraph: {
    siteName: "Aura Glow",
    title: "Aura Glow | Premium Skin Care Clinic",
    description:
      "Premium dermatology and skincare clinic offering advanced skin and aesthetic treatments for healthy, glowing, confident skin.",
    images: ["/images/logo-2.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CustomCursor />
        </Providers>
      </body>
    </html>
  );
}
