import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gereja Emmanuel — Bertumbuh dalam iman dan kasih",
    template: "%s — Gereja Emmanuel",
  },
  description:
    "Portal warta, agenda, jadwal ibadah, renungan, dan galeri Gereja Emmanuel. Ruang untuk bertumbuh dalam iman dan melayani dalam kasih.",
  keywords: ["gereja", "warta gereja", "agenda gereja", "renungan", "Bandung"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Gereja Emmanuel",
    title: "Gereja Emmanuel — Bertumbuh dalam iman dan kasih",
    description:
      "Portal warta, agenda, jadwal ibadah, renungan, dan galeri Gereja Emmanuel.",
    images: [
      {
        url: "/og.jpg",
        width: 2000,
        height: 1333,
        alt: "Interior Gereja Emmanuel dengan cahaya alami",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gereja Emmanuel",
    description: "Bertumbuh dalam iman, melayani dalam kasih.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f6",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen bg-paper text-ink">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
        >
          Lompat ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
