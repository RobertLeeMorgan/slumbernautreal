import "./globals.css";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import LenisProvider from "../components/LenisProvider";
import { platformLinks } from "../data/links";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://slumbernautreal.vercel.app");

export const metadata = {
  ...(siteUrl
    ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }
    : {}),
  title: "Slumbernaut | Psychedelic Indie Folk",
  description:
    "Slumbernaut is an anonymous psychedelic indie-folk project blending acoustic songwriting, layered instrumentation and psychedelia.",
  openGraph: {
    title: "Slumbernaut | Psychedelic Indie Folk",
    description:
      "Slumbernaut is an anonymous psychedelic indie-folk project blending acoustic songwriting, layered instrumentation and psychedelia.",
    images: [{ url: "/main.png", alt: "Slumbernaut" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Slumbernaut | Psychedelic Indie Folk",
    description:
      "Slumbernaut is an anonymous psychedelic indie-folk project blending acoustic songwriting, layered instrumentation and psychedelia.",
    images: ["/main.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Slumbernaut",
  url: siteUrl,
  genre: ["Psychedelic Folk", "Indie Folk"],
  sameAs: platformLinks.map(({ href }) => href),
};

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
