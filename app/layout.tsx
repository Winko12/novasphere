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
  title: "Novasphere - Intelligent Networks & Powerful Infrastructure",
  description: "Novasphere bridges electrical engineering with enterprise IT. Providing scalable physical and digital infrastructure for modern businesses, mid-range hotels, and large facilities in Myanmar.",
  keywords: ["IT engineering", "electrical engineering", "network infrastructure", "Myanmar", "hotel Wi-Fi", "server setup", "structured cabling"],
  authors: [{ name: "Novasphere Engineering & IT" }],
  openGraph: {
    title: "Novasphere - Intelligent Networks & Powerful Infrastructure",
    description: "Bridging electrical engineering with enterprise IT solutions in Myanmar.",
    type: "website",
    locale: "en_MM",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:z-[100]">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
