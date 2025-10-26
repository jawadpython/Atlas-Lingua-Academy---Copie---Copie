import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "LinguaNova Institute – Speak the Future",
  description: "Empower professionals and organizations through world-class language education in Casablanca, Morocco. Expert-led programs in English, French, Spanish, Arabic, and cross-cultural communication.",
  keywords: "language institute, professional language training, corporate training, English courses, French courses, Spanish courses, Arabic courses, Casablanca, Morocco, business communication, cross-cultural training",
  authors: [{ name: "LinguaNova Institute" }],
  creator: "LinguaNova Institute",
  publisher: "LinguaNova Institute",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://linguanova.ma'),
  alternates: {
    canonical: '/',
    languages: {
      'en': '/en',
      'fr': '/fr',
    },
  },
  openGraph: {
    title: "LinguaNova Institute – Speak the Future",
    description: "Empower professionals and organizations through world-class language education in Casablanca, Morocco.",
    url: 'https://linguanova.ma',
    siteName: 'LinguaNova Institute',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LinguaNova Institute - Professional Language Education',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "LinguaNova Institute – Speak the Future",
    description: "Empower professionals and organizations through world-class language education in Casablanca, Morocco.",
    images: ['/og-image.jpg'],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
