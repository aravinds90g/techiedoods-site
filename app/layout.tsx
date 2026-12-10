import type { Metadata } from "next";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import "./hero.css";
import "./load-wipe.css";
import "./human-loop.css";
import "./pages.css";
import "./motion.css";
import "./home-sections.css";

const interTight = localFont({
  src: "../public/fonts/inter-tight-latin.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-inter-tight",
  preload: true,
});

const archivo = localFont({
  src: "../public/fonts/archivo-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  preload: false,
});

const geistMono = localFont({
  src: "../public/fonts/geist-mono-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-geist-mono",
  preload: false,
});

export const metadata: Metadata = {
  title: "Techiedoods — Turning ideas into reality",
  description:
    "Techiedoods delivers cost-effective, perfectly tailored technology and business solutions — web, mobile, AI/ML, data science, cloud, and management consulting.",
  metadataBase: new URL("https://www.techiedoods.in"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Techiedoods — Turning ideas into reality",
    description:
      "Cost-effective, tailored technology and business solutions — sustainable, strategic, delivered on time.",
    url: "https://www.techiedoods.in",
    siteName: "Techiedoods",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${interTight.variable} ${archivo.variable} ${geistMono.variable}`}>
      <body>
        <SmoothScroll />
        <noscript>
          <style>{`main.site-main { visibility: visible !important; animation: none !important; } .load-wipe { display: none !important; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
