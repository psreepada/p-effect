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
  title: "Arivu-IQ | Parallax Intelligence",
  description:
    "Arivu-IQ fuses cinematic parallax visuals with enterprise AI research to showcase an adaptive intelligence studio.",
  openGraph: {
    title: "Arivu-IQ | Parallax Intelligence",
    description:
      "An immersive parallax microsite for Arivu-IQ, blending adaptive AI storytelling with depth and motion.",
    url: "https://arivu-iq.local",
    siteName: "Arivu-IQ",
    images: [
      {
        url: "/minimal/screen.png",
        width: 1600,
        height: 900,
        alt: "Arivu-IQ preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@arivuiq",
    title: "Arivu-IQ | Parallax Intelligence",
    description:
      "An immersive parallax microsite for Arivu-IQ, blending adaptive AI storytelling with depth and motion.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-white`}
      >
        {children}
      </body>
    </html>
  );
}
