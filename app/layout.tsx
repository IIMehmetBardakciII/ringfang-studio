import type { Metadata } from "next";
import { Montserrat, Bebas_Neue } from "next/font/google";
import "./globals.css";
import NoiseFilter from "./components/NoiseFilter";
import ReactLenis from "@/lib/lenis";

// Montserrat fontu (farklı ağırlıklar için weight ekleyebilirsin)
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat", // CSS değişken adı
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

// Bebas Neue (tek weight olduğu için sadece subsets veriyoruz)
const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400", // zorunlu çünkü tek seçeneği var
  variable: "--font-bebas",
});
// Base URL dynamic 
const baseUrl =
  process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";
export const metadata: Metadata = {
  title: "RINGFANG",
  description:
    "RINGFANG Studio offers professional music production, beat & loop design, podcast recording, and sound design for musicians, creators, and brands. Bite the Soul of Music.",
  openGraph: {
     title: "RINGFANG Studio | Professional Music Production & Sound Design",
    description:
      "Professional recording, mixing & mastering, beat making, podcast production, and sound design services for independent musicians, content creators, and brands.",
    url: baseUrl,
    siteName: "RINGFANG Studio",
    images: [
      {
        url: `${baseUrl}/images/ogImage.png`,
        width: 1200,
        height: 630,
        alt: "RINGFANG Studio",
      },
    ],
    type: "website",
  },
    twitter: {
    card: "summary_large_image",
    title: "RINGFANG | Professional Music Production Studio",
    description:
      "Professional music production, sound design, podcast recording, mixing & mastering.",
    images: [`${baseUrl}/images/ogImage.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ReactLenis>
        <body
          className={`${montserrat.variable} ${bebas.variable} antialiased `}
        >
          <NoiseFilter />
          {children}
        </body>
      </ReactLenis>
    </html>
  );
}
