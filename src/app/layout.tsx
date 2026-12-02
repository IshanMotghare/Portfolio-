import type { Metadata } from "next";
import { Press_Start_2P, Outfit } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ishan Motghare | Software Engineer & Full-Stack / AI Portfolio",
  description:
    "Portfolio of Ishan Motghare — B.Tech CSE student at JDCOEM, Nagpur & Software Engineer building React, Next.js, Python, AI/ML, and AWS Cloud projects.",
  keywords: [
    "Ishan Motghare",
    "software engineer",
    "developer portfolio",
    "React developer",
    "Next.js developer",
    "Python FastAPI",
    "AI ML developer",
    "AWS cloud",
    "JDCOEM Nagpur",
  ],
  authors: [{ name: "Ishan Motghare" }],
  openGraph: {
    title: "Ishan Motghare | Software Engineer Portfolio",
    description: "Software Engineer — Full-Stack Web, AI/ML, and AWS Cloud projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${outfit.variable}`}
    >
      <body className="min-h-full antialiased crt-scan">
        {/* CRT scanline overlay */}
        <div className="crt-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
