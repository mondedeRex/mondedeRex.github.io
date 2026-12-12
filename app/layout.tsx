import type { Metadata } from "next";
import { person } from "./site-content";
import "./globals.css";

const title = `${person.name} (${person.chineseName}) — ${person.institution}`;
const description = `${person.name} studies multi-agent systems and language models at ${person.institution}. Read research papers on advertising in AI-generated answers.`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mondederex.github.io"),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/",
    images: [{ url: "/og.jpg?v=2", width: 1200, height: 630, alt: `${person.name} — ${person.interests}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg?v=2"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
