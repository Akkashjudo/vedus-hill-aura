import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyActions } from "@/components/layout/StickyActions";
import { siteConfig } from "@/lib/site-config";
import {
  buildLodgingBusinessSchema,
  buildOrganizationSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
} from "@/lib/schema";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const title = "Luxury Villa in Kodaikanal | Vedu's Hill Aura – 3BHK Near Kodaikanal Lake";
const description =
  "Book Vedu's Hill Aura, a premium 3BHK villa in Kodaikanal just 500m from Kodaikanal Lake on Bear Shola Road. Sleeps up to 10. From ₹6,999/night. Best price on direct WhatsApp booking.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: title,
    template: "%s | Vedu's Hill Aura",
  },
  description,
  keywords: [
    "Luxury Villa in Kodaikanal",
    "Best Villa in Kodaikanal",
    "3BHK Villa in Kodaikanal",
    "Holiday Home in Kodaikanal",
    "Vacation Rental in Kodaikanal",
    "Homestay Near Kodaikanal Lake",
    "Stay Near Bear Shola Road",
    "Family Villa in Kodaikanal",
    "Luxury Stay in Kodaikanal",
    "Nature Stay in Kodaikanal",
    "Villa Near Kodaikanal Lake",
  ],
  authors: [{ name: "Vedu's Hill Aura" }],
  creator: "Vedu's Hill Aura",
  publisher: "Vedu's Hill Aura",
  alternates: {
    canonical: siteConfig.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.domain,
    siteName: "Vedu's Hill Aura",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  manifest: "/site.webmanifest",
  category: "travel",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0f2a1e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemas = [
    buildLodgingBusinessSchema(),
    buildOrganizationSchema(),
    buildFaqSchema(),
    buildBreadcrumbSchema(),
  ];

  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-bg-page text-ink-900 antialiased">
        {schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-4 focus:left-4 focus:rounded-full focus:bg-pine-900 focus:text-white focus:px-5 focus:py-3"
        >
          Skip to content
        </a>
        <div id="top" />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyActions />
      </body>
    </html>
  );
}
