import type { Metadata } from "next";
import { CookieConsent } from "@/components/cookie-consent";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PostHogProvider } from "@/components/posthog-provider";
import { brand, site } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Google Truck Route | Modern Trucking Education",
    template: "%s | Google Truck Route"
  },
  description: site.description,
  applicationName: brand.name,
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon"
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Google Truck Route",
    description: "Real trucking education for Canada and USA drivers.",
    url: site.url,
    siteName: brand.name,
    images: [{ url: "/images/truck-hero.png", width: 1200, height: 630, alt: "Semi truck on a Canadian highway" }],
    locale: "en_CA",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Truck Route",
    description: site.description,
    images: ["/images/truck-hero.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: site.url,
    email: brand.email,
    areaServed: brand.location,
    sameAs: [brand.youtube, brand.instagram, brand.tiktok, brand.facebook]
  };

  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <PostHogProvider />
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
