import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} | Full Stack Developer`,
  description: siteConfig.description,
  keywords: [
    "Dhruv Solanki",
    "Full Stack Developer",
    "Surat",
    "Next.js Portfolio",
    "Flutter Developer",
    "AI Apps",
  ],
  authors: [{ name: siteConfig.name }],
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: `${siteConfig.name} | Full Stack Developer`,
    description: "Crafting digital experiences that actually work.",
    url: siteConfig.url,
    siteName: `${siteConfig.name} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Full Stack Developer`,
    description: "Crafting digital experiences that actually work.",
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
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
