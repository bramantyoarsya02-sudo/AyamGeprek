"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, X, ExternalLink, Clock, Star, Send, CheckCircle2 } from "lucide-react";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import AnimatedContent from "@/components/AnimatedContent";
import FadeContent from "@/components/FadeContent";
import CountUp from "@/components/CountUp";
import Magnet from "@/components/Magnet";
import MenuCard from "@/components/MenuCard";
import { InstagramIcon, YouTubeIcon } from "@/components/BrandIcons";
import { useCart } from "@/components/providers/CartContext";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import type {
  CustomerReview,
  GalleryPhoto,
  KitchenArticle,
  MenuItem,
  PromoBanner,
  StoreStats,
} from "@/lib/types";

interface HomePageClientProps {
  promos: PromoBanner[];
  featuredMenu: MenuItem[];
  allMenu: MenuItem[];
  articles: KitchenArticle[];
  gallery: GalleryPhoto[];
  stats: StoreStats;
  initialReviews: CustomerReview[];
}

const HERO_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "Geprek-in Aja Pagelaran Ciomas",
    title: "AYAM GEPREK RENYAH & SAMBAL JUARA DI CIOMAS",
    subtitle:
      "Ayam goreng tepung super crispy digeprek langsung dengan sambal ulek dadakan pilihan Level 1 hingga Level 5.",
    image: "/images/hero-geprek.jpg",
  },
  {
    id: "slide-2",
    eyebrow: "Paket Kenyang Hemat Setiap Hari",
    title: "PAKET GEPREK KOMPLIT + ES TEH JUMBO",
    subtitle:
      "Nasi hangat pulen, ayam geprek ekstra kriuk, lalapan segar, dan es teh manis jumbo mulai Rp 18.000.",
    image: "/images/promos/komplit.jpg",
  },
  {
    id: "slide-3",
    eyebrow: "100% Halal, Segar & Diulek Dadakan",
    title: "PILIH LEVEL PEDASMU DARI LEVEL 1 SAMPAI 5",
    subtitle:
      "Gratis ongkir area Pagelaran Ciomas minimal pesan 2 porsi, diantar hangat langsung dari dapur kami.",
    image: "/images/video-teaser.jpg",
  },
];

export default function HomePageClient({
  promos,
  featuredMenu,
  allMenu,
  articles,
  gallery,
  stats,
  initialReviews,
}: HomePageClientProps) {
  const { openCart, openMenuModal, setPromoCode, showToast } = useCart();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<KitchenArticle | null>(
    null
  );
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  // Live SQLite Reviews & Comments State
  const [reviews, setReviews] = useState<CustomerReview[]>(initialReviews);
  const [revName, setRevName] = useState("");
  const [revMenu, setRevMenu] = useState("Ayam Geprek Original");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [revSubmitting, setRevSubmitting] = useState(false);
  const [revSuccess, setRevSuccess] = useState(false);
  const [revError, setRevError] = useState<string | null>(null);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRevError(null);
    setRevSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: revName,
          favoriteMenu: revMenu,
          rating: revRating,
          comment: revComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRevError(data.error || "Gagal menyimpan komentar.");
        return;
      }
      setReviews((prev) => [data.review, ...prev]);
      setRevName("");
      setRevComment("");
      setRevRating(5);
      setRevSuccess(true);
      showToast("Komentar kamu tersimpan di database!");
      setTimeout(() => setRevSuccess(false), 3500);
    } catch {
      setRevError("Koneksi gagal. Silakan coba lagi.");
    } finally {
      setRevSubmitting(false);
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slideIdx];

  const handlePromoClick = (promo: PromoBanner) => {
    if (promo.promoCode === "KOMPLIT18") {
      const komplit = allMenu.find((m) => m.id === "menu-komplit");
      if (komplit) {
        openMenuModal(komplit);
        return;
      }
    }
    setPromoCode(promo.promoCode);
    showToast(`Kode promo ${promo.promoCode} siap digunakan di keranjang.`);
    openCart();
  };

  return (
    <div className="flex flex-col w-full overflow-x-clip bg-white">
      {/* 1. Full-Bleed Editorial Hero (Navbar floats transparently on top like reference) */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full min-h-[600px] lg:min-h-[700px] flex items-center bg-[#0f0f0f] overflow-hidden"
      >
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-out ${
              i === slideIdx
                ? "opacity-100 scale-[1.03]"
                : "opacity-0 scale-100 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Clean dark editorial scrim (subtle left readability, food stays bright & appetizing) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 pt-24 pb-20">
          <div className="max-w-xl space-y-4">
            <BlurText
              key={`eyebrow-${currentSlide.id}`}
              text={currentSlide.eyebrow}
              trigger="load"
              animateBy="words"
              direction="bottom"
              blur={5}
              distance={18}
              delay={55}
              stepDuration={0.42}
              className="text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-white/80"
            />

            <SplitText
              key={currentSlide.id}
              text={currentSlide.title}
              tag="h1"
              splitType="words"
              effect="rise"
              mask
              trigger="load"
              delay={70}
              duration={1.1}
              ease="expo.out"
              textAlign="left"
              className="type-display-xl uppercase text-white leading-[1.03] block"
            />

            <FadeContent
              key={`sub-${currentSlide.id}`}
              trigger="mount"
              effect="fade"
              duration={1.2}
              ease="power3.out"
              delay={0.35}
            >
              <p className="type-body-lg text-white/80 max-w-lg">
                {currentSlide.subtitle}
              </p>
            </FadeContent>

            <AnimatedContent
              trigger="mount"
              distance={28}
              duration={1.05}
              ease="expo.out"
              delay={0.48}
              className="pt-3 flex flex-wrap items-center gap-3.5"
            >
              <Magnet padding={28} magnetStrength={7} scale={1.02}>
                <a
                  href="#menu-favorit"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-primary text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary-container transition-colors"
                >
                  Lihat Menu
                </a>
              </Magnet>

              <Magnet padding={28} magnetStrength={7} scale={1.02}>
                <a
                  href={buildWhatsAppUrl(
                    "Halo Geprek-in Aja Pagelaran Ciomas, saya mau pesan ayam geprek sekarang!",
                    "cs1"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full border border-white/60 text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white hover:text-[#141414] transition-all"
                >
                  Pesan Sekarang
                </a>
              </Magnet>
            </AnimatedContent>
          </div>
        </div>

        {/* Minimal Carousel Indicators (exact reference style) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}: ${slide.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === slideIdx
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Promo Banners (Clean 3-Column Square Grid — silky organic scroll glide) */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-16">
        <AnimatedContent
          distance={52}
          scale={0.97}
          duration={1.25}
          ease="expo.out"
          stagger={0.16}
          threshold={0.08}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {promos.map((promo) => (
            <div
              key={promo.id}
              onClick={() => handlePromoClick(promo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handlePromoClick(promo);
                }
              }}
              className="group relative rounded-md overflow-hidden bg-[#141414] cursor-pointer"
            >
              <div className="relative w-full aspect-square overflow-hidden">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent flex flex-col justify-end p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary-container mb-1.5">
                  {promo.badge}
                </span>
                <h2 className="type-headline-md uppercase text-white leading-tight">
                  {promo.title}
                </h2>
                <p className="text-[13px] text-white/75 mt-1.5 line-clamp-2">
                  {promo.description}
                </p>
              </div>
            </div>
          ))}
        </AnimatedContent>
      </section>

      {/* 3. Menu Favorit (Borderless Clean 4x2 Editorial Grid like Reference!) */}
      <section
        id="menu-favorit"
        className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-6 pb-16 lg:pb-20 scroll-mt-20"
      >
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <BlurText
            text="Renyah dan Pedas"
            trigger="view"
            blur={4}
            distance={16}
            delay={55}
            stepDuration={0.4}
            className="text-xs font-medium italic tracking-wide text-primary justify-center"
          />
          <SplitText
            text="MENU FAVORIT"
            tag="h2"
            splitType="words"
            effect="rise"
            mask
            trigger="view"
            rootMargin="0px"
            threshold={0.08}
            delay={70}
            duration={1.05}
            ease="expo.out"
            className="type-headline-lg uppercase text-on-surface block"
          />
          <FadeContent effect="fade" duration={1.15} ease="power3.out" delay={0.12} threshold={0.08}>
            <p className="type-body-md text-on-surface-variant">
              Pilihan ayam geprek terlaris di Pagelaran Ciomas dengan tepung
              renyah tahan lama dan sambal ulek dadakan setiap hari.
            </p>
          </FadeContent>
        </div>

        <AnimatedContent
          distance={48}
          scale={0.97}
          duration={1.2}
          ease="expo.out"
          stagger={0.11}
          threshold={0.07}
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 lg:gap-x-6 lg:gap-y-10"
        >
          {featuredMenu.map((item) => (
            <MenuCard key={item.id} item={item} variant="home" />
          ))}
        </AnimatedContent>

        <AnimatedContent
          distance={28}
          duration={1.0}
          ease="expo.out"
          threshold={0.08}
          className="mt-12 text-center"
        >
          <Magnet padding={28} magnetStrength={7} scale={1.02}>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary transition-colors"
            >
              Lihat Semua Menu
            </Link>
          </Magnet>
        </AnimatedContent>
      </section>

      {/* 4. Full-Bleed Dark Video Teaser + Clean Animated Stats Strip */}
      <section className="relative w-full min-h-[420px] lg:min-h-[500px] bg-[#0f0f0f] overflow-hidden flex flex-col justify-between">
        <FadeContent
          effect="fade"
          duration={1.4}
          ease="power2.out"
          threshold={0.05}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/images/video-teaser.jpg"
            alt="Dapur Crispy Geprek-in Aja Pagelaran Ciomas"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </FadeContent>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/80" />

        {/* Clean Minimal Outlined Play Circle (exact reference look, zero ping animation) */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-16 pb-10">
          <Magnet padding={35} magnetStrength={6} scale={1.05}>
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Putar Video Dapur Geprek-in Aja"
              className="w-16 h-16 rounded-full border border-white/80 bg-black/25 backdrop-blur-xs text-white flex items-center justify-center hover:bg-white hover:text-[#141414] transition-all duration-300 cursor-pointer"
            >
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </button>
          </Magnet>
        </div>

        {/* Clean Restrained Animated Stats Bar (React Bits CountUp) */}
        <div className="relative z-10 border-t border-white/10 bg-black/45 backdrop-blur-xs">
          <div className="max-w-5xl mx-auto px-6 lg:px-12 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-white leading-none">
                <CountUp
                  to={stats.menuVariants}
                  suffix="+"
                  easing="expo"
                  duration={1.8}
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/65 mt-1.5">
                Varian Menu
              </p>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-white leading-none">
                Level 1–
                <CountUp
                  from={1}
                  to={stats.maxSpiceLevel}
                  easing="expo"
                  duration={1.6}
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/65 mt-1.5">
                Pilihan Pedas
              </p>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-white leading-none">
                <CountUp
                  to={stats.halalPercent}
                  suffix="%"
                  easing="expo"
                  duration={1.8}
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/65 mt-1.5">
                Halal &amp; Segar
              </p>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-white leading-none">
                <CountUp
                  to={stats.happyCustomers}
                  separator="."
                  suffix="+"
                  easing="expo"
                  duration={2.1}
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/65 mt-1.5">
                Pelanggan Puas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dari Dapur Kami (Clean Borderless 3-Column Editorial Blog like Reference!) */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="text-center mb-12">
          <SplitText
            text="DARI DAPUR KAMI"
            tag="h2"
            splitType="words"
            effect="rise"
            mask
            trigger="view"
            rootMargin="0px"
            threshold={0.08}
            delay={70}
            duration={1.05}
            ease="expo.out"
            className="type-headline-lg uppercase text-on-surface block"
          />
        </div>

        <AnimatedContent
          distance={52}
          scale={0.97}
          duration={1.25}
          ease="expo.out"
          stagger={0.16}
          threshold={0.08}
          className="grid grid-cols-1 md:grid-cols-3 gap-7"
        >
          {articles.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveArticle(article);
                }
              }}
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative w-full aspect-[16/10] rounded-md overflow-hidden bg-surface-container-low mb-4">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                />
              </div>
              <h3 className="text-[17px] font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="text-[13.5px] text-on-surface-variant line-clamp-2 mt-2 leading-relaxed">
                {article.excerpt}
              </p>
              <span className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-on-surface/75 group-hover:text-primary transition-colors">
                Baca Selengkapnya →
              </span>
            </article>
          ))}
        </AnimatedContent>
      </section>

      {/* 6. Galeri Instagram (Tight Clean 4x2 Photo Grid like Reference!) */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-20">
        <AnimatedContent
          distance={46}
          scale={0.97}
          duration={1.2}
          ease="expo.out"
          stagger={0.09}
          threshold={0.07}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
        >
          {gallery.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-container-low cursor-pointer text-left"
            >
              <Image
                src={photo.image}
                alt={photo.caption}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex items-end p-3.5">
                <p className="text-xs text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </AnimatedContent>

        <div className="mt-6 text-center">
          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5 text-primary" />
            <span>
              Ikuti keseruan kami di Instagram{" "}
              <strong className="text-on-surface">
                {SITE_CONFIG.socials.instagramHandle}
              </strong>
            </span>
          </a>
        </div>
      </section>

      {/* 7. Komentar & Ulasan Pelanggan (Powered by SQLite) */}
      <section
        id="ulasan"
        className="w-full py-16 lg:py-20 bg-surface-container-low border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1.5">
              <BlurText
                text="Kata Pelanggan"
                trigger="view"
                blur={4}
                distance={14}
                delay={50}
                stepDuration={0.38}
                className="text-xs font-medium italic tracking-wide text-primary"
              />
              <SplitText
                text="ULASAN & KOMENTAR"
                tag="h2"
                splitType="words"
                effect="rise"
                mask
                trigger="view"
                rootMargin="0px"
                threshold={0.08}
                delay={65}
                duration={1.05}
                ease="expo.out"
                textAlign="left"
                className="type-headline-lg uppercase text-on-surface block"
              />
            </div>

            <AnimatedContent
              distance={42}
              scale={0.98}
              duration={1.15}
              ease="expo.out"
              stagger={0.12}
              threshold={0.07}
              className="space-y-3.5"
            >
              {reviews.slice(0, 5).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-lg p-5 bg-white border border-outline-variant/80"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-semibold text-sm text-on-surface">
                        {rev.name}
                      </h3>
                      <span className="text-xs text-on-surface-variant">
                        Favorit: {rev.favoriteMenu}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 text-secondary-container">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-current"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[13.5px] text-on-surface-variant leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
              ))}
            </AnimatedContent>
          </div>

          <AnimatedContent
            distance={48}
            scale={0.98}
            duration={1.2}
            ease="expo.out"
            threshold={0.08}
            className="lg:col-span-5 bg-white rounded-lg p-6 sm:p-7 border border-outline-variant"
          >
            <h3 className="type-headline-sm uppercase text-on-surface mb-1">
              Tulis Komentar Kamu
            </h3>
            <p className="text-[13px] text-on-surface-variant mb-5">
              Sudah coba Geprek-in Aja? Bagikan komentar &amp; rating kamu di
              sini.
            </p>
            <form onSubmit={handleReviewSubmit} className="space-y-3.5">
              <input
                type="text"
                required
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                placeholder="Nama kamu *"
                className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
              />
              <select
                value={revMenu}
                onChange={(e) => setRevMenu(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
              >
                {allMenu.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-on-surface-variant">
                  Rating:
                </span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Beri bintang ${star}`}
                    onClick={() => setRevRating(star)}
                    className="cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= revRating
                          ? "text-secondary-container fill-current"
                          : "text-outline-variant"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                required
                rows={3}
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Tulis komentar atau ulasan rasa ayam gepreknya *"
                className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
              />
              {revError && (
                <p className="text-xs font-medium text-error bg-error-container px-3 py-2 rounded-md">
                  {revError}
                </p>
              )}
              {revSuccess && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-2 rounded-md">
                  <CheckCircle2 className="w-4 h-4" />
                  Komentar tersimpan di SQLite &amp; langsung tampil!
                </p>
              )}
              <button
                type="submit"
                disabled={revSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-primary transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {revSubmitting ? "Menyimpan..." : "Kirim Komentar"}
                </span>
              </button>
            </form>
          </AnimatedContent>
        </div>
      </section>

      {/* Video Showcase Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={() => setVideoModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-xl bg-[#111111] text-white overflow-hidden shadow-2xl border border-white/10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Dapur Geprek-in Aja Pagelaran Ciomas
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <Image
                src="/images/video-teaser.jpg"
                alt="Video Dapur Geprek-in Aja"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                  <YouTubeIcon className="w-7 h-7 text-white" />
                </div>
                <div className="space-y-1 max-w-md">
                  <h4 className="type-headline-md uppercase">
                    Tonton Video Dapur &amp; Review Pedas Kami
                  </h4>
                  <p className="text-sm text-white/75">
                    Kunjungi channel YouTube resmi{" "}
                    <strong>{SITE_CONFIG.socials.youtubeHandle}</strong> atau
                    TikTok <strong>{SITE_CONFIG.socials.tiktokHandle}</strong>.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={SITE_CONFIG.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white text-xs font-semibold uppercase tracking-wider hover:bg-primary-container transition-colors"
                  >
                    <YouTubeIcon className="w-4 h-4" />
                    <span>Buka YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/30 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white hover:text-[#141414] transition-colors"
                  >
                    <span>Lihat TikTok</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setActiveArticle(null)}
          />
          <article className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-outline-variant">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative w-full h-64 bg-surface-container-low">
              <Image
                src={activeArticle.image}
                alt={activeArticle.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-primary">
                <span>{activeArticle.category}</span>
                <span className="text-outline-variant">•</span>
                <span className="inline-flex items-center gap-1 text-on-surface-variant">
                  <Clock className="w-3.5 h-3.5" />
                  {activeArticle.readTime}
                </span>
              </div>
              <h3 className="type-headline-md uppercase text-on-surface">
                {activeArticle.title}
              </h3>
              <div className="space-y-3 type-body-lg text-on-surface-variant">
                {activeArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-outline-variant flex flex-wrap justify-between items-center gap-3">
                <Link
                  href="/menu"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-wider hover:bg-primary transition-colors"
                >
                  Coba Menunya →
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="text-xs font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            onClick={() => setActivePhoto(null)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-xl bg-[#111111] text-white overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative w-full aspect-square">
              <Image
                src={activePhoto.image}
                alt={activePhoto.caption}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold text-secondary-container uppercase tracking-wider">
                  {activePhoto.tag}
                </span>
                <p className="text-sm text-white/85 mt-0.5">
                  {activePhoto.caption}
                </p>
              </div>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/25 text-white text-xs font-medium hover:bg-white hover:text-[#141414] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
