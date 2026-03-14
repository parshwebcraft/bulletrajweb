import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { showroom } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bulletrajaudaipur.com"),
  title: {
    default: "Bullet Raja Udaipur | Royal Enfield Showroom",
    template: "%s | Bullet Raja Udaipur"
  },
  description:
    "Premium Next.js showroom website for Bullet Raja Udaipur featuring Royal Enfield bike discovery, test ride booking, service booking, and lead management.",
  keywords: [
    "Bullet Raja Udaipur",
    "Royal Enfield Udaipur",
    "Book test ride Udaipur",
    "Royal Enfield service booking"
  ],
  openGraph: {
    title: "Bullet Raja Udaipur",
    description:
      "Explore Royal Enfield motorcycles, reserve your test ride, and book workshop service online.",
    siteName: "Bullet Raja Udaipur",
    type: "website",
    locale: "en_IN"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="grid-overlay fixed inset-0 -z-10 opacity-40" />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <div className="sr-only">{showroom.name}</div>
      </body>
    </html>
  );
}
