import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SITE_URL } from "../lib/site";
import "./globals.css";

// SF Pro is proprietary: -apple-system resolves to it on Apple platforms,
// Inter is the closest open substitute everywhere else (see DESIGN.md).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// JSON-LD Structured Data for high Google SERP visibility
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aniket Gupta",
  url: SITE_URL,
  jobTitle: "AI Full Stack Engineer",
  alumniOf: "University School of Automation & Robotics (USAR), Delhi",
  sameAs: [
    "https://github.com/aniigupta",
    "https://www.linkedin.com/in/aniketgupta1823/"
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Proves site ownership to Google Search Console. Removing it ends the verification.
  verification: { google: "n96sfZ4iDP4gg2vCqUFpTLPYcFv8rad5m9jueEfFGho" },
  title: "Aniket Gupta | AI Full Stack Engineer",
  description: "AI full stack engineer in Delhi working in Python, FastAPI, React and Next.js. Built an LLM pipeline monitoring 10,000+ articles across all 50 US states.",
  keywords: ["Aniket Gupta", "AI Engineer", "Full Stack Engineer", "Python Developer", "FastAPI", "LLM", "LangGraph", "React", "Next.js", "Android", "Kotlin", "IoT"],
  authors: [{ name: "Aniket Gupta" }],
  creator: "Aniket Gupta",
  openGraph: {
    title: "Aniket Gupta | AI Full Stack Engineer",
    description: "I build AI products end to end with Python, FastAPI, React and LLMs.",
    url: SITE_URL,
    siteName: "Aniket Gupta - Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aniket Gupta | AI Full Stack Engineer",
    description: "I build AI products end to end with Python, FastAPI, React and LLMs.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  }
};

// Keeps mobile browser chrome in step with the light canvas
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-white">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
