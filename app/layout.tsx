import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Righteous Repetitions | Where Kingdom Fits Meet Holy Drip",
    template: "%s | Righteous Repetitions"
  },
  description: "Righteous Repetitions is a Christian fitness ministry combining faith, fitness, and community outreach. Join our movement where kingdom fits meet holy drip through authentic ministry, fitness programs, and street outreach in Dallas, Texas.",
  keywords: ["christian fitness", "faith ministry", "street ministry", "fitness apparel", "kingdom clothing", "holy drip", "christian community", "dallas ministry", "youth mentorship", "faith and fitness"],
  authors: [{ name: "Righteous Repetitions Ministry" }],
  creator: "Righteous Repetitions Ministry",
  publisher: "Righteous Repetitions",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "Righteous Repetitions",
    title: "Righteous Repetitions | Where Kingdom Fits Meet Holy Drip",
    description: "Christian fitness ministry combining faith, fitness, and community outreach. Join our movement in Dallas, Texas.",
    images: [
      {
        url: "/images/original-hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Righteous Repetitions - Christian Fitness Ministry"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Righteous Repetitions | Where Kingdom Fits Meet Holy Drip",
    description: "Christian fitness ministry combining faith, fitness, and community outreach.",
    images: ["/images/original-hero-banner.jpg"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
