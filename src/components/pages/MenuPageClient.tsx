"use client";

import React, { useMemo, useState } from "react";
import { Search, ShoppingBag, MessageCircle } from "lucide-react";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import AnimatedContent from "@/components/AnimatedContent";
import Magnet from "@/components/Magnet";
import MenuCard from "@/components/MenuCard";
import { useCart } from "@/components/providers/CartContext";
import { buildWhatsAppUrl } from "@/lib/site-config";
import type { MenuCategory, MenuItem } from "@/lib/types";

interface MenuPageClientProps {
  initialMenu: MenuItem[];
}

const CATEGORIES: { id: "semua" | MenuCategory; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "paket-hemat", label: "Paket Hemat" },
  { id: "ayam-geprek", label: "Rame-Rame" },
  { id: "lauk-camilan", label: "Sambal & Pelengkap" },
  { id: "minuman", label: "Minuman" },
];

export default function MenuPageClient({ initialMenu }: MenuPageClientProps) {
  const { openCart, totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState<
    "semua" | MenuCategory
  >("semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMenu = useMemo(() => {
    return initialMenu.filter((item) => {
      const matchCat =
        activeCategory === "semua" || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [initialMenu, activeCategory, searchQuery]);

  return (
    <div className="flex flex-col w-full overflow-x-clip bg-white">
      {/* 1. Menu Catalog Section */}
      <section className="w-full py-10 sm:py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-8 sm:mb-10">
            <BlurText
              text="Renyah dan Pedas"
              trigger="load"
              blur={4}
              distance={14}
              delay={55}
              stepDuration={0.4}
              className="text-xs font-medium italic tracking-wide text-primary justify-center"
            />
            <SplitText
              text="DAFTAR MENU KAMI"
              tag="h1"
              splitType="words"
              effect="rise"
              mask
              trigger="load"
              delay={65}
              duration={1.05}
              ease="expo.out"
              className="type-headline-lg text-on-surface uppercase tracking-tight block"
            />
            <p className="type-body-md text-on-surface-variant">
              Nikmati ayam geprek crispy dengan sambal ulek segar khas Pagelaran
              Ciomas. Pilih tingkat kepedasan favoritmu dari Level 1 hingga
              Level 5.
            </p>
          </div>

          {/* Minimal Filter Tabs + Quiet Search */}
          <div className="flex flex-col items-center gap-4 sm:gap-5 mb-9 sm:mb-12">
            <div
              role="tablist"
              aria-label="Filter Kategori Menu"
              className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] sm:tracking-[0.1em] transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#141414] text-white"
                      : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full max-w-sm">
              <Search className="w-4 h-4 text-on-surface-variant/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari paket jumbo, rame-rame, sambal ijo..."
                className="w-full pl-10 pr-4 py-2.5 sm:py-2 rounded-full bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414] transition-colors"
              />
            </div>
          </div>

          {/* Clean Borderless Responsive Menu Grid (2-col mobile, 3-col tablet, 4-col desktop) */}
          {filteredMenu.length === 0 ? (
            <div className="text-center py-16 space-y-1.5">
              <p className="type-headline-sm text-on-surface">
                Menu tidak ditemukan
              </p>
              <p className="type-body-md text-on-surface-variant">
                Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
              </p>
            </div>
          ) : (
            <AnimatedContent
              key={`${activeCategory}-${searchQuery}`}
              trigger="mount"
              distance={46}
              scale={0.97}
              duration={1.15}
              ease="expo.out"
              stagger={0.085}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:gap-x-6 lg:gap-y-11"
            >
              {filteredMenu.map((item) => (
                <MenuCard key={item.id} item={item} variant="catalog" />
              ))}
            </AnimatedContent>
          )}
        </div>
      </section>

      {/* 2. Clean Bottom Order CTA */}
      <section className="w-full py-14 bg-surface-container-low border-t border-outline-variant">
        <AnimatedContent
          distance={40}
          duration={1.15}
          ease="expo.out"
          threshold={0.08}
          className="max-w-3xl mx-auto px-6 lg:px-12 text-center space-y-4"
        >
          <SplitText
            text="SIAP PESAN SEKARANG?"
            tag="h2"
            splitType="words"
            effect="rise"
            mask
            trigger="view"
            rootMargin="0px"
            threshold={0.08}
            delay={45}
            className="type-headline-md text-on-surface uppercase block"
          />
          <p className="type-body-md text-on-surface-variant">
            Pesan langsung via keranjang website atau WhatsApp untuk pengantaran
            cepat area Pagelaran Ciomas — gratis ongkir minimal 2 porsi.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <Magnet padding={28} magnetStrength={7} scale={1.02}>
              <a
                href={buildWhatsAppUrl(
                  "Halo Geprek-in Aja Pagelaran Ciomas, saya mau pesan dari daftar menu!",
                  "cs1"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary-container transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Pesan via WhatsApp</span>
              </a>
            </Magnet>

            <Magnet padding={28} magnetStrength={7} scale={1.02}>
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>
                  Keranjang{totalItems > 0 ? ` (${totalItems})` : ""}
                </span>
              </button>
            </Magnet>
          </div>
        </AnimatedContent>
      </section>
    </div>
  );
}
