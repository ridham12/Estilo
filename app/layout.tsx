import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { CommerceProvider } from "@/components/commerce-provider";
import { SiteCursor } from "@/components/site-cursor";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ESTILO | Futuristic Streetwear for Fast City Shopping",
    template: "%s | ESTILO"
  },
  description:
    "Affordable Gen Z streetwear drops, editorial lookbooks, quick-add shopping, wishlist, smart search, and immersive product galleries.",
  openGraph: {
    title: "ESTILO",
    description: "A futuristic underground streetwear gallery optimized for fast shopping.",
    url: siteUrl,
    siteName: "ESTILO",
    images: [
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&h=630&q=82",
        width: 1200,
        height: 630,
        alt: "ESTILO editorial streetwear campaign"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ESTILO",
    description: "Affordable futuristic streetwear for Gen Z city routines."
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080807"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <JsonLd data={organizationSchema()} />
        <ThemeProvider>
          <CommerceProvider>
            <SiteCursor />
            <Navbar />
            <main className="site-shell">{children}</main>
            <Footer />
          </CommerceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
