"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  ShoppingBag,
  Menu as MenuIcon,
  X,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  ChefHat,
} from "lucide-react";
import {
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
  WhatsAppIcon,
} from "@/components/BrandIcons";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { useCart } from "@/components/providers/CartContext";
import CartDrawer from "@/components/order/CartDrawer";
import MenuDetailModal from "@/components/order/MenuDetailModal";
import { formatRupiah } from "@/lib/utils";

const LEFT_NAV = [
  { href: "/", label: "BERANDA" },
  { href: "/tentang-kami", label: "TENTANG KAMI" },
];

const RIGHT_NAV = [
  { href: "/menu", label: "MENU" },
  { href: "/kontak", label: "KONTAK" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { totalItems, subtotal, openCart, toast } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [waMenuOpen, setWaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Transparent over hero on Home (like reference), sleek dark bar on scroll or subpages
  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Ultra-Clean Symmetrical Editorial Navbar (matches reference image) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-gradient-to-b from-black/70 via-black/30 to-transparent border-b border-transparent"
            : "bg-[#0e0e0e]/95 backdrop-blur-md border-b border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.16)]"
        }`}
      >
        <div className="h-[60px] sm:h-[68px] max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
          {/* Far Left: Minimal bare social icons (desktop) + Mobile brand */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-4">
              <a
                aria-label="Instagram Geprek-in Aja"
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                aria-label="TikTok Geprek-in Aja"
                href={SITE_CONFIG.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white transition-colors"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
              </a>
              <a
                aria-label="YouTube Geprek-in Aja"
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white transition-colors"
              >
                <YouTubeIcon className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Logo */}
            <Link
              href="/"
              className="flex lg:hidden items-center gap-2 sm:gap-2.5 group min-w-0"
            >
              <div className="relative h-7 w-7 sm:h-8 sm:w-8 rounded-full overflow-hidden shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="Geprek-in Aja"
                  fill
                  sizes="32px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="font-display text-base sm:text-lg font-bold tracking-wider uppercase text-white whitespace-nowrap">
                Geprek-in{" "}
                <span className="text-secondary-container">Aja</span>
              </span>
            </Link>
          </div>

          {/* Center: Perfectly Symmetrical Nav + Centered Brand Mark */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center justify-center gap-9"
          >
            <div className="flex items-center gap-8">
              {LEFT_NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[11px] font-medium uppercase tracking-[0.16em] transition-colors py-1 ${
                    isActive(link.href)
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-white transition-transform duration-300 origin-left ${
                      isActive(link.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* Centered Brand Mark */}
            <Link
              href="/"
              aria-label="Beranda Geprek-in Aja"
              className="flex items-center gap-2.5 px-2 group"
            >
              <div className="relative h-8 w-8 rounded-full overflow-hidden shrink-0 opacity-95 group-hover:opacity-100 transition-opacity">
                <Image
                  src="/images/logo.jpg"
                  alt="Geprek-in Aja Logo"
                  fill
                  sizes="32px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="font-display text-[22px] font-bold tracking-[0.06em] uppercase text-white leading-none">
                Geprek-in{" "}
                <span className="text-secondary-container font-semibold">
                  Aja
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-8">
              {RIGHT_NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[11px] font-medium uppercase tracking-[0.16em] transition-colors py-1 ${
                    isActive(link.href)
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-white transition-transform duration-300 origin-left ${
                      isActive(link.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              ))}
            </div>
          </nav>

          {/* Far Right: Minimal Phone Number (like reference) + Subtle Cart + Mobile Toggle */}
          <div className="flex items-center justify-end gap-3.5 sm:gap-5">
            <a
              href={buildWhatsAppUrl(
                "Halo Geprek-in Aja Pagelaran Ciomas, saya mau pesan ayam geprek!",
                "cs1"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] text-white/85 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#4ade80]" />
              <span className="tabular-nums">
                {SITE_CONFIG.whatsapp.cs1.display}
              </span>
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label="Buka Keranjang Pesanan"
              className="relative inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu Navigasi"
              className="lg:hidden inline-flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Minimal Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0e0e0e] border-t border-white/10 px-6 py-6 space-y-5">
            <div className="flex flex-col gap-1">
              {[...LEFT_NAV, ...RIGHT_NAV].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-xs font-medium uppercase tracking-[0.16em] py-3 border-b border-white/[0.06] transition-colors ${
                    isActive(link.href)
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-4 text-white/75">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
              </div>
              <a
                href={SITE_CONFIG.whatsapp.cs1.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-white/85"
              >
                <Phone className="w-3.5 h-3.5 text-[#4ade80]" />
                <span>{SITE_CONFIG.whatsapp.cs1.display}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content (Home hero goes flush behind transparent navbar; subpages start cleanly below navbar) */}
      <main
        className={`flex-1 w-full bg-surface ${
          isHome ? "" : "pt-[60px] sm:pt-[68px]"
        }`}
      >
        {children}
      </main>

      {/* Clean Pure-Black 4-Column Editorial Footer (matches reference) */}
      <footer className="w-full bg-[#0e0e0e] text-white/85 pt-12 sm:pt-16 pb-24 sm:pb-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Col 1: Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="relative h-8 w-8 rounded-full overflow-hidden shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="Geprek-in Aja Logo"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <span className="font-display text-xl font-bold uppercase tracking-wider text-white">
                Geprek-in{" "}
                <span className="text-secondary-container">Aja</span>
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-white/60">
              Ayam geprek crispy dengan sambal ulek dadakan khas Pagelaran
              Ciomas. Renyah di luar, juicy di dalam, pedasnya pas di lidah.
            </p>
          </div>

          {/* Col 2: Hubungi Kami */}
          <div className="space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Hubungi Kami
            </h3>
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-[13px] text-white/60 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-1 text-white/45" />
              <span>{SITE_CONFIG.shortLocation}</span>
            </a>
            <div className="space-y-1.5 pt-0.5 text-[13px]">
              <a
                href={SITE_CONFIG.whatsapp.cs1.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/75 hover:text-white transition-colors tabular-nums"
              >
                WA 1: {SITE_CONFIG.whatsapp.cs1.display}
              </a>
              <a
                href={SITE_CONFIG.whatsapp.cs2.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/75 hover:text-white transition-colors tabular-nums"
              >
                WA 2: {SITE_CONFIG.whatsapp.cs2.display}
              </a>
            </div>
          </div>

          {/* Col 3: Jam Operasional */}
          <div className="space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Jam Operasional
            </h3>
            <div className="flex items-center gap-2 text-[13px] text-white/60">
              <Clock className="w-3.5 h-3.5 text-white/45 shrink-0" />
              <span>{SITE_CONFIG.operatingHours}</span>
            </div>
            <div className="pt-2">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-[12px] text-white/40 hover:text-white/80 transition-colors"
              >
                <ChefHat className="w-3.5 h-3.5" />
                <span>Panel Dapur &amp; Pesanan</span>
              </Link>
            </div>
          </div>

          {/* Col 4: Media Sosial (minimal circular outline icons like reference) */}
          <div className="space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Media Sosial
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                aria-label="Instagram"
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/75 hover:border-white hover:text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                aria-label="TikTok"
                href={SITE_CONFIG.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/75 hover:border-white hover:text-white transition-colors"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                aria-label="YouTube"
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/75 hover:border-white hover:text-white transition-colors"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-12 pt-6 border-t border-white/[0.08] text-center text-[12px] text-white/40">
          Copyright © 2026 Geprek-in Aja Pagelaran Ciomas. All rights reserved.
        </div>
      </footer>

      {/* Minimal Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] px-4 sm:px-5 py-2.5 rounded-full bg-[#141414] text-white shadow-xl border border-white/10 flex items-center gap-2 text-xs font-medium tracking-wide"
        >
          <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0" />
          <span className="truncate">{toast}</span>
        </div>
      )}

      {/* Clean Floating Bottom-Right Actions */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5 sm:gap-3">
        {waMenuOpen && (
          <div className="w-72 max-w-[calc(100vw-2rem)] rounded-xl bg-white text-on-surface shadow-2xl border border-outline-variant overflow-hidden">
            <div className="bg-[#0e0e0e] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Chat WhatsApp
                </span>
              </div>
              <button
                type="button"
                onClick={() => setWaMenuOpen(false)}
                aria-label="Tutup popup WhatsApp"
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 space-y-2">
              <a
                href={buildWhatsAppUrl(
                  "Halo Geprek-in Aja Pagelaran Ciomas (CS 1), saya ingin memesan ayam geprek!",
                  "cs1"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors"
              >
                <div>
                  <p className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                    WhatsApp 1
                  </p>
                  <p className="text-sm font-semibold text-on-surface tabular-nums">
                    {SITE_CONFIG.whatsapp.cs1.display}
                  </p>
                </div>
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Halo Geprek-in Aja Pagelaran Ciomas (CS 2), saya ingin memesan ayam geprek!",
                  "cs2"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors"
              >
                <div>
                  <p className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                    WhatsApp 2
                  </p>
                  <p className="text-sm font-semibold text-on-surface tabular-nums">
                    {SITE_CONFIG.whatsapp.cs2.display}
                  </p>
                </div>
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
              </a>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {totalItems > 0 && (
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141414] text-white shadow-lg hover:bg-primary transition-colors cursor-pointer text-xs font-medium tracking-wide"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>
                {totalItems} Item · {formatRupiah(subtotal)}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setWaMenuOpen((v) => !v)}
            aria-label="Pesan via WhatsApp"
            className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.2)] flex items-center justify-center hover:bg-[#1ebe5d] hover:scale-105 transition-all cursor-pointer"
          >
            <WhatsAppIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      <MenuDetailModal />
      <CartDrawer />
    </div>
  );
}
