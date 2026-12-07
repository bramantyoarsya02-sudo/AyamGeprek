"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowDown, Star, Send, RotateCw, CheckCircle2 } from "lucide-react";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import AnimatedContent from "@/components/AnimatedContent";
import FadeContent from "@/components/FadeContent";
import CountUp from "@/components/CountUp";
import TiltedCard from "@/components/TiltedCard";
import Magnet from "@/components/Magnet";
import ParallaxBackdrop from "@/components/ParallaxBackdrop";
import type { CustomerReview, StoreStats, TeamMember } from "@/lib/types";

interface AboutPageClientProps {
  stats: StoreStats;
  team: TeamMember[];
  initialReviews: CustomerReview[];
}

export default function AboutPageClient({
  stats,
  team,
  initialReviews,
}: AboutPageClientProps) {
  const [reviews, setReviews] = useState<CustomerReview[]>(initialReviews);
  const [name, setName] = useState("");
  const [favoriteMenu, setFavoriteMenu] = useState(
    "Paket Geprek Jumbo (1 Ayam Jumbo)"
  );
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, favoriteMenu, rating, comment }),
      });
      if (res.ok) {
        const data = await res.json();
        setReviews((prev) => [data.review, ...prev]);
        setName("");
        setComment("");
        setRating(5);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full overflow-x-clip bg-white">
      {/* 1. Editorial Story Section */}
      <section className="w-full py-10 sm:py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Overlapping 2-Image Stack */}
          <div className="lg:col-span-6 relative pb-4 sm:pb-8 lg:pb-12">
            <AnimatedContent
              distance={50}
              scale={0.97}
              duration={1.3}
              ease="expo.out"
              trigger="mount"
              className="w-[92%] sm:w-11/12 aspect-[4/3] rounded-md overflow-hidden shadow-lg bg-surface-container-low relative"
            >
              <Image
                src="/images/about-main.jpg"
                alt="Ayam Geprek Crispy Geprek-in Aja Pagelaran Ciomas"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 45vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
              />
            </AnimatedContent>

            <AnimatedContent
              distance={58}
              scale={0.97}
              duration={1.35}
              ease="expo.out"
              delay={0.28}
              trigger="mount"
              className="w-[78%] sm:w-3/4 aspect-[16/10] rounded-md overflow-hidden shadow-xl bg-surface-container -mt-10 sm:-mt-16 lg:-mt-20 ml-auto relative z-10 ring-4 ring-white"
            >
              <Image
                src="/images/about-fry.jpg"
                alt="Proses penggorengan ayam tepung ekstra renyah"
                fill
                sizes="(max-width: 1024px) 75vw, 35vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
              />
            </AnimatedContent>
          </div>

          {/* Story Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <BlurText
                text="Tentang Kami"
                trigger="load"
                blur={4}
                distance={14}
                delay={55}
                stepDuration={0.4}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-primary"
              />
              <SplitText
                text="CITA RASA AYAM GEPREK RENYAH DENGAN SAMBAL ULEK DADAKAN"
                tag="h1"
                splitType="words"
                effect="rise"
                mask
                trigger="load"
                delay={65}
                duration={1.05}
                ease="expo.out"
                textAlign="left"
                className="type-headline-lg text-on-surface uppercase tracking-tight block"
              />
            </div>

            <FadeContent
              effect="fade"
              duration={1.2}
              ease="power3.out"
              delay={0.25}
              trigger="mount"
              className="space-y-4 type-body-lg text-on-surface-variant"
            >
              <p>
                Berawal dari dapur sederhana di Pagelaran, Ciomas,{" "}
                <strong className="text-on-surface font-semibold">
                  Geprek-in Aja
                </strong>{" "}
                hadir dengan satu misi sederhana: menyajikan ayam geprek yang
                benar-benar renyah di luar, lembut dan juicy di dalam, serta
                dipadukan dengan sambal ulek dadakan yang pedasnya bikin nagih.
              </p>
              <p>
                Kami hanya menggunakan daging ayam segar pilihan yang dimarinasi
                dengan bumbu rempah Nusantara, lalu digoreng menggunakan tepung
                rahasia hingga menghasilkan tekstur kriuk yang tahan lama.
                Setiap porsi sambal diulek langsung saat pesanan masuk
                menggunakan cabai rawit merah segar, bawang putih, dan sedikit
                minyak panas untuk aroma yang menggugah selera.
              </p>
              <p>
                Dari mahasiswa, pekerja, hingga keluarga di sekitar Ciomas dan
                Bogor, kami bangga menjadi pilihan utama untuk santapan harian
                yang praktis, halal, dan penuh cita rasa.
              </p>
            </FadeContent>

            <AnimatedContent
              distance={18}
              duration={0.65}
              delay={0.3}
              trigger="mount"
              className="pt-2"
            >
              <Magnet padding={28} magnetStrength={7} scale={1.02}>
                <a
                  href="#tim-dapur"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary transition-colors"
                >
                  <span>Kenali Tim Kami</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </Magnet>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 2. Clean Dark Animated Stats Banner (Fixed/Parallax Window + React Bits CountUp) */}
      <section className="relative w-full py-16 sm:py-24 lg:py-32 min-h-[280px] sm:min-h-[340px] lg:min-h-[390px] flex items-center overflow-hidden bg-[#120c08] text-white">
        <ParallaxBackdrop
          mode="fixed-window"
          imageUrl="/images/stats-bg.jpg"
          alt="Background kuliner Geprek-in Aja"
          imageOpacityClass="opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/42 to-black/55 shadow-[inset_0_14px_28px_rgba(0,0,0,0.42),inset_0_-14px_28px_rgba(0,0,0,0.42)] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-12 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
          <AnimatedContent
            distance={40}
            duration={1.15}
            ease="expo.out"
            stagger={0.14}
            threshold={0.1}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 text-center"
          >
            <div className="space-y-1.5">
              <div className="type-display-xl text-white whitespace-nowrap">
                <CountUp
                  to={stats.menuVariants}
                  suffix="+"
                  easing="expo"
                  duration={1.9}
                />
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-white/75 uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                Varian Menu
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="type-display-xl text-white whitespace-nowrap">
                Level 1–
                <CountUp
                  from={1}
                  to={stats.maxSpiceLevel}
                  easing="expo"
                  duration={1.6}
                />
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-white/75 uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                Pilihan Pedas
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="type-display-xl text-white whitespace-nowrap">
                <CountUp
                  to={stats.halalPercent}
                  suffix="%"
                  easing="expo"
                  duration={1.9}
                />
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-white/75 uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                Halal &amp; Segar
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="type-display-xl text-white whitespace-nowrap">
                <CountUp
                  to={stats.happyCustomers}
                  separator="."
                  suffix="+"
                  easing="expo"
                  duration={2.2}
                />
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-white/75 uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                Pelanggan Puas
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* 3. Tim Kami — Refined Subtle TiltedCard + Clean Editorial Grid */}
      <section
        id="tim-dapur"
        className="w-full py-12 sm:py-16 lg:py-24 bg-white scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
            <BlurText
              text="Tim Kami"
              trigger="view"
              blur={4}
              distance={10}
              delay={45}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-primary justify-center"
            />
            <SplitText
              text="JURU MASAK & PERACIK SAMBAL"
              tag="h2"
              splitType="words"
              effect="rise"
              mask
              trigger="view"
              rootMargin="0px"
              threshold={0.08}
              delay={50}
              duration={0.75}
              className="type-headline-lg text-on-surface uppercase tracking-tight block"
            />
            <p className="type-body-md text-on-surface-variant">
              Klik foto tim kami untuk melihat spesialisasi masing-masing di
              dapur Geprek-in Aja.
            </p>
          </div>

          <AnimatedContent
            distance={52}
            scale={0.97}
            duration={1.25}
            ease="expo.out"
            stagger={0.14}
            threshold={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
          >
            {team.map((member, index) => (
              <div
                key={member.id}
                className="flex flex-col items-center text-center max-w-[320px] sm:max-w-none w-full mx-auto"
              >
                <div className="w-full">
                  <TiltedCard
                    imageSrc={member.image}
                    altText={`${member.name} - ${member.role}`}
                    captionText={`Profil ${member.name}`}
                    showTooltip={false}
                    containerHeight="340px"
                    containerWidth="100%"
                    imageHeight="340px"
                    imageWidth="100%"
                    rotateAmplitude={4}
                    scaleOnHover={1.015}
                    glare={0.12}
                    glareColor="#ffffff"
                    shadow={0.2}
                    radius={8}
                    intro
                    introDelay={index * 90}
                    flipOnClick
                    backContent={
                      <div className="w-full h-full bg-[#141414] p-6 flex flex-col items-center justify-center text-center text-white gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary-container">
                          Tim Dapur Geprek-in Aja
                        </span>
                        <h4 className="type-headline-md uppercase text-white">
                          {member.name}
                        </h4>
                        <p className="text-xs font-medium text-white/70">
                          {member.specialty}
                        </p>
                        <p className="text-[13px] text-white/85 italic leading-relaxed">
                          &ldquo;{member.quote}&rdquo;
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] text-white/45 mt-2">
                          <RotateCw className="w-3 h-3" /> Klik untuk kembali
                        </span>
                      </div>
                    }
                  />
                </div>
                <div className="pt-4 space-y-0.5">
                  <h3 className="type-headline-sm text-on-surface uppercase">
                    {member.name}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* 4. Ulasan Pelanggan (Clean Minimal Cards) */}
      <section className="w-full py-16 bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Testimoni Pelanggan
              </span>
              <SplitText
                text="KATA WARGA PAGELARAN CIOMAS"
                tag="h2"
                splitType="words"
                effect="rise"
                mask
                trigger="view"
                rootMargin="0px"
                threshold={0.08}
                delay={45}
                className="type-headline-md uppercase text-on-surface block"
              />
            </div>

            <AnimatedContent
              distance={42}
              duration={1.15}
              ease="expo.out"
              stagger={0.12}
              threshold={0.06}
              className="space-y-3.5"
            >
              {reviews.slice(0, 5).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-lg p-5 bg-white border border-outline-variant/80"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-semibold text-sm text-on-surface">
                        {rev.name}
                      </h4>
                      <span className="text-xs text-on-surface-variant">
                        Menu favorit: {rev.favoriteMenu}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 text-secondary-container">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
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
            distance={28}
            threshold={0.08}
            className="lg:col-span-5 bg-white rounded-lg p-6 sm:p-7 border border-outline-variant"
          >
            <h3 className="type-headline-sm uppercase text-on-surface mb-1">
              Tulis Ulasan Kamu
            </h3>
            <p className="text-[13px] text-on-surface-variant mb-5">
              Sudah coba geprek kami? Bagikan pengalamanmu di sini.
            </p>
            <form onSubmit={handleReviewSubmit} className="space-y-3.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama kamu *"
                className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
              />
              <select
                value={favoriteMenu}
                onChange={(e) => setFavoriteMenu(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
              >
                <option>Paket Geprek Jumbo (1 Ayam Jumbo)</option>
                <option>Paket Crispy Jumbo (1 Ayam Jumbo)</option>
                <option>Geprek Hemat Berdua (2 Ayam Hemat)</option>
                <option>Geprek Hemat Bertiga (3 Ayam Hemat)</option>
                <option>Geprek Rame-Rame (2 Ayam Jumbo, 1 Ayam Hemat)</option>
                <option>Geprek Ijo Rame-Rame</option>
                <option>Gangnam Rame-Rame (2 Ayam Jumbo, 1 Ayam Hemat)</option>
                <option>Teh Pucuk</option>
              </select>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-on-surface-variant">
                  Rating:
                </span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= rating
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
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Ceritakan rasa ayam geprek & sambalnya *"
                className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
              />
              {submitted && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-2 rounded-md">
                  <CheckCircle2 className="w-4 h-4" />
                  Terima kasih! Ulasanmu sudah tersimpan.
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-primary transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? "Mengirim..." : "Kirim Ulasan"}</span>
              </button>
            </form>
          </AnimatedContent>
        </div>
      </section>
    </div>
  );
}
