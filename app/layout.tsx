import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mondedeRex.github.io"),
  title: "[YOUR NAME] — AI Researcher",
  description: "Personal academic website of [YOUR NAME], an AI Ph.D. student working on [YOUR RESEARCH AREAS].",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "[YOUR NAME] — AI Researcher",
    description: "AI Ph.D. student · Research, publications, and projects.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "[YOUR NAME] — AI Researcher" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "[YOUR NAME] — AI Researcher",
    description: "AI Ph.D. student · Research, publications, and projects.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
