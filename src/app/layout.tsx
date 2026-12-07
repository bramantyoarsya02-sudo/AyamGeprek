import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import { CartProvider } from "@/components/providers/CartContext";
import SiteShell from "@/components/layout/SiteShell";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Geprek-in Aja — Ayam Geprek Renyah & Sambal Juara di Pagelaran Ciomas",
  description:
    "Ayam geprek crispy dengan sambal ulek dadakan Level 1 hingga Level 5 khas Pagelaran, Ciomas, Bogor. Renyah di luar, juicy di dalam, pedasnya bikin nagih!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-surface text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-fixed">
        <CartProvider>
          <SiteShell>{children}</SiteShell>
        </CartProvider>
      </body>
    </html>
  );
}
