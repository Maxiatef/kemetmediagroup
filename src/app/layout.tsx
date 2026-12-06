import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const body = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kemet Marketing Solutions | AI-Powered Marketing Agency",
    template: "%s | Kemet Marketing Solutions",
  },
  description:
    "Kemet is an AI-powered marketing agency in California. Strategy, media buying, creative, SEO and AI automation that deliver measurable growth.",
  keywords: [
    "AI marketing agency",
    "AI-powered marketing agency California",
    "performance marketing agency",
    "media buying agency",
    "marketing agency Fresno Clovis",
    "AI marketing automation",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
