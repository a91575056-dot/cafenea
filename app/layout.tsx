import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veloura.coffee"),
  title: {
    default: "Veloura Coffee House | Crafted Moments. Perfect Coffee.",
    template: "%s | Veloura Coffee House",
  },
  description:
    "Premium artisan cafe in Berlin for espresso lovers, creatives, and digital nomads. Crafted moments, perfect coffee.",
  keywords: [
    "Veloura Coffee House",
    "Berlin coffee shop",
    "artisan cafe Berlin",
    "specialty coffee",
    "latte art",
    "Mitte cafe",
  ],
  openGraph: {
    title: "Veloura Coffee House",
    description:
      "A modern artisan cafe in Berlin blending minimalism with warmth and perfectly crafted coffee.",
    url: "https://veloura.coffee",
    siteName: "Veloura Coffee House",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Veloura Coffee House signature latte art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veloura Coffee House",
    description: "Crafted moments and perfect coffee in the heart of Berlin.",
    images: [
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  alternates: {
    canonical: "https://veloura.coffee",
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
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[color:var(--bg)] font-sans text-[color:var(--text-strong)]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
