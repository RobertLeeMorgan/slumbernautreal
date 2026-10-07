import "./globals.css";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import LenisProvider from "../components/LenisProvider";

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
  description: "Explore the music and world of Slumbernaut.",
  openGraph: {
    title: "Slumbernaut | Psychedelic Indie Folk",
    description: "Explore the music and world of Slumbernaut.",
    images: [{ url: "/main.png", alt: "Slumbernaut" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Slumbernaut | Psychedelic Indie Folk",
    description: "Explore the music and world of Slumbernaut.",
    images: ["/main.png"],
  },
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
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
