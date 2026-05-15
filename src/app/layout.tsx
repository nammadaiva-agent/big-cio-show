import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Big CIO Show & Awards 2026 — India's Premier CIO Summit | Bengaluru",
  description: "Join India's largest CIO summit. 500+ senior technology executives, 27+ confirmed speakers, 100+ award categories. Big CIO Show & Awards 2026, 15th Edition — Bengaluru, India.",
  keywords: [
    "CIO summit India 2026",
    "Big CIO Show",
    "CIO conference Bengaluru",
    "CIO awards India",
    "enterprise technology summit",
    "Chief Information Officer conference",
    "technology leadership event India",
    "digital transformation summit",
    "AI summit CIO",
    "cybersecurity conference India",
    "CIO networking event",
    "Trescon Big CIO Show",
  ],
  openGraph: {
    title: "Big CIO Show & Awards 2026 — 15th Edition | Bengaluru, India",
    description: "India's largest CIO gathering. 500+ technology executives, 27+ confirmed speakers, 100+ award categories. Register now for the 15th edition.",
    type: "website",
    locale: "en_IN",
    siteName: "Big CIO Show & Awards",
  },
  twitter: {
    card: "summary_large_image",
    title: "Big CIO Show & Awards 2026 — 15th Edition",
    description: "India's largest CIO summit. 500+ executives, 27+ speakers, 100+ awards. Bengaluru 2026.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
