import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Razeworks | AI Software Development Company",
  description:
    "Razeworks builds enterprise AI software, automation systems, data platforms, and custom AI solutions for modern businesses.",
  keywords: [
    "AI software development",
    "AI company",
    "custom AI solutions",
    "machine learning",
    "generative AI",
    "AI automation",
    "Toronto AI company",
  ],
  openGraph: {
    title: "Razeworks | Enterprise AI Software",
    description:
      "Build smarter AI software, automation platforms, and data-driven business solutions.",
    type: "website",
    locale: "en_CA",
    url: "https://yourdomain.com",
    siteName: "Razeworks",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}