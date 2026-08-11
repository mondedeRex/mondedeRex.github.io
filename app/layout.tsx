import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mondedeRex.github.io"),
  title: "Yuhan Fu — AI Researcher",
  description: "Personal academic website of Yuhan Fu, an incoming Ph.D. student studying multi-agent systems and their economics.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Yuhan Fu — AI Researcher",
    description: "Incoming AI Ph.D. student · Research, publications, and projects.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Yuhan Fu — AI Researcher" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuhan Fu — AI Researcher",
    description: "Incoming AI Ph.D. student · Research, publications, and projects.",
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
