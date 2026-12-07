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
import CircularGallery from "@/components/CircularGallery";
import FlexCarousel, { type FlexCarouselItem } from "@/components/FlexCarousel";
import ParallaxBackdrop from "@/components/ParallaxBackdrop";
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
    objectPosition: "object-[72%_center] md:object-center",
  },
  {
    id: "slide-2",
    eyebrow: "Promo Hemat Hingga 59% Setiap Hari",
    title: "PAKET GEPREK & CRISPY JUMBO MULAI RP 8.040",
    subtitle:
      "1 Ayam Jumbo ekstra kriuk lengkap nasi pulen dan sambal ulek dadakan, atau pilih paket hemat berdua hingga rame-rame.",
    image: "/images/hero-spesialis.jpg",
    objectPosition: "object-[70%_center] md:object-center",
  },
  {
    id: "slide-3",
    eyebrow: "100% Halal, Segar & Diulek Dadakan",
    title: "PILIH LEVEL PEDASMU DARI LEVEL 1 SAMPAI 5",
    subtitle:
      "Gratis ongkir area Pagelaran Ciomas minimal pesan 2 porsi, diantar hangat langsung dari dapur kami.",
    image: "/images/video-teaser.jpg",
    objectPosition: "object-center",
  },
];

const OFFICIAL_PROMO_CAROUSEL: FlexCarouselItem[] = [
  {
    src: "/images/official/geprek-rame-rame.jpg",
    alt: "Poster Promo Geprek Rame-Rame Hemat hingga 53%",
    title: "Geprek Rame-Rame",
    subtitle: "Ayam Jumbo & Sambal Nikmat · Hemat hingga 53%",
  },
  {
    src: "/images/official/sepaket-lebih-hemat.jpg",
    alt: "Poster Promo Sepaket Lebih Hemat Geprek-in Aja",
    title: "Sepaket Lebih Hemat",
    subtitle: "Paket Geprek, Gangnam & Crispy + Minum mulai 12K",
  },
  {
    src: "/images/official/spesialis-ayam-geprek.jpg",
    alt: "Banner Resmi Spesialis Ayam Geprek — Crispy, Gangnam, Geprek",
    title: "Spesialis Ayam Geprek",
    subtitle: "Ayam Crispy · Gangnam Chicken · Ayam Geprek",
  },
  {
    src: "/images/official/geprekinaja-wrapped.jpg",
    alt: "Poster Geprekinaja Wrapped 4 Menu Terfavorit",
    title: "Geprekinaja Wrapped",
    subtitle: "4 Varian Terfavorit Pelanggan Setia Kami",
  },
  {
    src: "/images/official/grand-opening.jpg",
    alt: "Poster Promo Spesial Grand Opening Rp 6.900",
    title: "Promo Spesial Geprek-in Aja",
    subtitle: "Harga Ramah di Kantong · @geprekin.chicken",
  },
  {
    src: "/images/official/keluarga-cemara.jpg",
    alt: "Poster Kampanye Keluarga Cemara Geprek-in Aja",
    title: "Keluarga Cemara",
    subtitle: "Momen Makan Bareng Keluarga Makin Hangat",
  },
  {
    src: "/images/official/kata-mereka.jpg",
    alt: "Poster Testimoni Kata Mereka tentang Geprek-in Aja",
    title: "Kata Mereka?",
    subtitle: "Testimoni Asli Pelanggan Geprek-in Aja",
  },
];

export default function HomePageClient({
  featuredMenu,
  allMenu,
  articles,
  gallery,
  stats,
  initialReviews,
}: HomePageClientProps) {
  const { showToast } = useCart();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<KitchenArticle | null>(
    null
  );
  const [viewportTier, setViewportTier] = useState<
    "mobile" | "tablet" | "desktop"
  >("desktop");

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      if (w < 640) setViewportTier("mobile");
      else if (w < 1024) setViewportTier("tablet");
      else setViewportTier("desktop");
    };
    updateTier();
    window.addEventListener("resize", updateTier, { passive: true });
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  const circularGalleryItems = React.useMemo(
    () =>
      gallery.map((photo) => ({
        image: photo.image,
        text: photo.tag.replace(/^#/, ""),
        description: photo.caption,
        alt: photo.caption,
      })),
    [gallery]
  );

  // Live SQLite Reviews & Comments State
  const [reviews, setReviews] = useState<CustomerReview[]>(initialReviews);
  const [revName, setRevName] = useState("");
  const [revMenu, setRevMenu] = useState(
    allMenu[0]?.name ?? "Paket Geprek Jumbo (1 Ayam Jumbo)"
  );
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

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoModalOpen]);

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="flex flex-col w-full overflow-x-clip bg-white">
      {/* 1. Full-Bleed Editorial Hero (Smooth Depth Parallax Behind Next Content Layer) */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[700px] flex items-center bg-[#0f0f0f] overflow-hidden"
      >
        <ParallaxBackdrop mode="hero" speed={0.42}>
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
                className={`object-cover ${slide.objectPosition}`}
              />
            </div>
          ))}
        </ParallaxBackdrop>

        {/* Responsive editorial scrim (bottom-up on portrait phones, left-to-right on tablet/desktop) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/30 md:bg-gradient-to-r md:from-black/80 md:via-black/45 md:to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-12 pt-24 pb-16 sm:pb-20">
          <div className="max-w-xl space-y-3.5 sm:space-y-4">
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
              className="pt-2.5 sm:pt-3 flex flex-wrap items-center gap-2.5 sm:gap-3.5"
            >
              <Magnet padding={28} magnetStrength={7} scale={1.02}>
                <a
                  href="#menu-favorit"
                  className="inline-flex items-center justify-center px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-primary text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] hover:bg-primary-container transition-colors"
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
                  className="inline-flex items-center justify-center px-5 sm:px-7 py-2.5 sm:py-3 rounded-full border border-white/60 text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] hover:bg-white hover:text-[#141414] transition-all"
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
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${i === slideIdx
                ? "w-6 bg-white"
                : "w-1.5 bg-white/45 hover:bg-white/75"
                }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Promo & Sorotan Resmi — React Bits FlexCarousel (Responsive Liquid Glass Carousel) */}
      <section className="w-full py-10 sm:py-12 lg:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center mb-2 sm:mb-3 space-y-1.5">
          <BlurText
            text="Promo &amp; Sorotan Resmi"
            trigger="view"
            blur={4}
            distance={14}
            delay={50}
            stepDuration={0.38}
            className="text-xs font-medium italic tracking-wide text-primary justify-center"
          />
          <SplitText
            text="SPESIAL DARI GEPREK-IN AJA"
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
            className="type-headline-lg uppercase text-on-surface block"
          />
          <p className="text-[11.5px] sm:text-xs text-on-surface-variant">
            Geser ke samping atau klik poster untuk memperbesar detail promo
          </p>
        </div>

        <FadeContent
          effect="fade"
          duration={1.2}
          ease="power3.out"
          threshold={0.06}
          className="relative w-full h-[430px] sm:h-[520px] lg:h-[600px] text-on-surface"
        >
          <FlexCarousel
            items={OFFICIAL_PROMO_CAROUSEL}
            preset="liquid"
            intro="rise"
            fit="natural"
            cardHeight={
              viewportTier === "mobile"
                ? 0.58
                : viewportTier === "tablet"
                ? 0.62
                : 0.66
            }
            gap={
              viewportTier === "mobile"
                ? 14
                : viewportTier === "tablet"
                ? 18
                : 22
            }
            radius={viewportTier === "mobile" ? 12 : 14}
            bend={
              viewportTier === "mobile"
                ? 0.18
                : viewportTier === "tablet"
                ? 0.22
                : 0.26
            }
            reach={viewportTier === "mobile" ? 0.28 : 0.34}
            dispersion={viewportTier === "mobile" ? 0.22 : 0.32}
            liquid={0.35}
            squeeze={0.14}
            focusOnClick
            autoplay
            interval={4.2}
            captions
            captureWheel={false}
          />
        </FadeContent>
      </section>

      {/* 3. Menu Favorit (Borderless Clean Responsive Grid: 2-col mobile, 4-col desktop) */}
      <section
        id="menu-favorit"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-4 sm:pt-6 pb-14 sm:pb-16 lg:pb-20 scroll-mt-20"
      >
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12 space-y-2">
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
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-8 lg:gap-x-6 lg:gap-y-10"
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

      {/* 4. Full-Bleed Dark Video Teaser + Clean Animated Stats Strip (Fixed/Parallax Window) */}
      <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[520px] bg-[#0f0f0f] overflow-hidden flex flex-col justify-between">
        <ParallaxBackdrop
          mode="fixed-window"
          imageUrl="/images/video-teaser.jpg"
          alt="Dapur Crispy Geprek-in Aja Pagelaran Ciomas"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/82 shadow-[inset_0_18px_36px_rgba(0,0,0,0.48),inset_0_-18px_36px_rgba(0,0,0,0.48)] pointer-events-none" />

        {/* Clean Minimal Outlined Play Circle (exact reference look, zero ping animation) */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-12 sm:pt-16 pb-8 sm:pb-10">
          <Magnet padding={35} magnetStrength={6} scale={1.05}>
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Putar Video Dapur Geprek-in Aja"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/80 bg-black/25 backdrop-blur-xs text-white flex items-center justify-center hover:bg-white hover:text-[#141414] transition-all duration-300 cursor-pointer"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
            </button>
          </Magnet>
        </div>

        {/* Clean Restrained Animated Stats Bar (React Bits CountUp) */}
        <div className="relative z-10 border-t border-white/10 bg-black/45 backdrop-blur-xs">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div>
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-none whitespace-nowrap">
                <CountUp
                  to={stats.menuVariants}
                  suffix="+"
                  easing="expo"
                  duration={1.8}
                />
              </div>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/70 mt-1.5">
                Varian Menu
              </p>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-none whitespace-nowrap">
                Level 1–
                <CountUp
                  from={1}
                  to={stats.maxSpiceLevel}
                  easing="expo"
                  duration={1.6}
                />
              </div>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/70 mt-1.5">
                Pilihan Pedas
              </p>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-none whitespace-nowrap">
                <CountUp
                  to={stats.halalPercent}
                  suffix="%"
                  easing="expo"
                  duration={1.8}
                />
              </div>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/70 mt-1.5">
                Halal &amp; Segar
              </p>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-none whitespace-nowrap">
                <CountUp
                  to={stats.happyCustomers}
                  separator="."
                  suffix="+"
                  easing="expo"
                  duration={2.1}
                />
              </div>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/70 mt-1.5">
                Pelanggan Puas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dari Dapur Kami (Responsive 1-col mobile, 2-col tablet, 3-col desktop) */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="text-center mb-9 sm:mb-12">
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
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-7"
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

      {/* 6. Galeri Instagram — Responsive React Bits CircularGallery */}
      <section className="w-full pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center mb-3 sm:mb-4 space-y-1.5">
          <BlurText
            text="Galeri Kami"
            trigger="view"
            blur={4}
            distance={14}
            delay={50}
            stepDuration={0.38}
            className="text-xs font-medium italic tracking-wide text-primary justify-center"
          />
          <SplitText
            text="GALERI GEPREK-IN AJA"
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
            className="type-headline-lg uppercase text-on-surface block"
          />
          <p className="text-[11.5px] sm:text-xs text-on-surface-variant">
            Geser ke samping atau klik foto untuk melihat tampilan penuh
          </p>
        </div>

        <FadeContent
          effect="fade"
          duration={1.25}
          ease="power3.out"
          threshold={0.08}
          className="relative w-full h-[380px] sm:h-[470px] lg:h-[540px]"
        >
          <CircularGallery
            items={circularGalleryItems}
            bend={
              viewportTier === "mobile"
                ? 1.4
                : viewportTier === "tablet"
                ? 1.8
                : 2.2
            }
            textColor="#141414"
            borderRadius={0.05}
            font={
              viewportTier === "mobile"
                ? '600 16px "Plus Jakarta Sans", sans-serif'
                : viewportTier === "tablet"
                ? '600 19px "Plus Jakarta Sans", sans-serif'
                : '600 22px "Plus Jakarta Sans", sans-serif'
            }
            scrollSpeed={1.8}
            scrollEase={0.045}
            itemSize={
              viewportTier === "mobile"
                ? 0.82
                : viewportTier === "tablet"
                ? 0.9
                : 0.96
            }
            itemAspect={0.82}
            gap={
              viewportTier === "mobile"
                ? 0.16
                : viewportTier === "tablet"
                ? 0.2
                : 0.22
            }
            wave={0.65}
            fadeEdges={0.14}
            shadow={0.2}
            autoScroll={0.32}
            openOnClick
            intro
          />
        </FadeContent>

        <div className="mt-2 text-center px-6">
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
        className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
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
                      className={`w-4 h-4 ${star <= revRating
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

      {/* Real HD Video Player Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video Dapur Geprek-in Aja"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            onClick={() => setVideoModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-4xl rounded-xl bg-[#0e0e0e] text-white overflow-hidden shadow-2xl border border-white/10">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em]">
                  Video Dapur Geprek-in Aja Pagelaran Ciomas
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Tutup Video"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full aspect-video bg-black">
              <video
                src="/videos/geprekin-aja.mp4"
                poster="/images/video-teaser.jpg"
                controls
                autoPlay
                playsInline
                preload="auto"
                className="w-full h-full object-contain bg-black"
              >
                Browser Anda tidak mendukung pemutar video HTML5.
              </video>
            </div>

            <div className="px-5 py-3 bg-[#111111] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-white/65">
                Lihat video lainnya di media sosial resmi kami
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 text-white text-[11px] font-semibold uppercase tracking-wider hover:bg-primary transition-colors"
                >
                  <YouTubeIcon className="w-3.5 h-3.5" />
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={SITE_CONFIG.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 text-white text-[11px] font-semibold uppercase tracking-wider hover:bg-white hover:text-[#141414] transition-colors"
                >
                  <span>TikTok</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setActiveArticle(null)}
          />
          <article className="relative z-10 w-full sm:max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white shadow-2xl border border-outline-variant">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative w-full h-48 sm:h-64 bg-surface-container-low">
              <Image
                src={activeArticle.image}
                alt={activeArticle.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
            <div className="p-5 sm:p-8 space-y-4">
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
    </div>
  );
}
