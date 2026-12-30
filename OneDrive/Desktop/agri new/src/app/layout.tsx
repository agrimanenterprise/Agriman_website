import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brandName} — ${siteConfig.brandDescriptor}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: `${siteConfig.brandName} — ${siteConfig.brandDescriptor}`,
    description: siteConfig.description,
    type: "website",
    siteName: siteConfig.legalName,
    images: [
      {
        url: "/images/hero-wide.jpg",
        width: 990,
        height: 618,
        alt: "Honey Grape 300ml faceted bottle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — ${siteConfig.brandDescriptor}`,
    description: siteConfig.description,
    images: ["/images/hero-wide.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-ivory text-charcoal flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
