import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-project.vercel.app"),

  title: "Christmas Atelier | Christmas 2026",

  description:
    "Decorate your Christmas tree, one day at a time. A little closer to Christmas with every decoration.",

  applicationName: "Christmas Atelier",

  authors: [
    {
      name: "Yohei Usami",
    },
  ],

  keywords: [
    "Christmas",
    "Christmas Tree",
    "Advent Calendar",
    "Christmas Atelier",
    "Next.js",
    "Yohei Usami",
  ],

  openGraph: {
    title: "Christmas Atelier | Christmas 2026",

    description: "One decoration a day. A little closer to Christmas.",

    url: "/",

    siteName: "Christmas Atelier",

    images: [
      {
        url: "/ogp.png",
        width: 1200,
        height: 630,
        alt: "Christmas Atelier 2026",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Christmas Atelier | Christmas 2026",

    description: "One decoration a day. A little closer to Christmas.",

    images: ["/ogp.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
