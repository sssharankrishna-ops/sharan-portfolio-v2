import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { profile } from "@/data/profile";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppButton";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111315",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: profile.seoTitle,
    template: "%s | Sharan Krishna S S",
  },
  description: profile.seoDescription,
  keywords: [
    "Sharan Krishna S S",
    "AI/ML Developer",
    "Software Engineer",
    "Full-Stack Developer",
    "Computer Vision",
    "Cybersecurity",
    "Chennai Institute of Technology",
    "Portfolio",
  ],
  authors: [{ name: profile.shortName, url: profile.github }],
  creator: profile.shortName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: profile.siteUrl,
    siteName: "Sharan Portfolio V2",
    title: profile.seoTitle,
    description: profile.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seoTitle,
    description: profile.seoDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.shortName,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.academicSnapshot.institution,
    },
    sameAs: [profile.github, profile.linkedin],
    jobTitle: "Computer Science Engineering Student & AI/ML Developer",
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--obsidian)] text-[var(--ivory)] antialiased">
        <MotionConfig reducedMotion="user">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[var(--champagne)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--obsidian)]"
          >
            Skip to main content
          </a>
          <IntroLoader />
          <ScrollProgressBar />
          <CustomCursor />
          {children}
          <WhatsAppFloatingButton />
        </MotionConfig>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
