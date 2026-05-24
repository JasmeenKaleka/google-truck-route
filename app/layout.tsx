import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://google-truck-route.vercel.app"),
  title: {
    default: "Google Truck Route | Modern Trucking Education",
    template: "%s | Google Truck Route"
  },
  description: "Premium trucking education for drivers, owner operators, and newcomers across Canada and the USA.",
  openGraph: {
    title: "Google Truck Route",
    description: "Real trucking education for Canada and USA drivers.",
    images: ["/images/truck-hero.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
