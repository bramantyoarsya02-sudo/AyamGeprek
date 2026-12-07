"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Navigation,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import AnimatedContent from "@/components/AnimatedContent";
import FadeContent from "@/components/FadeContent";
import Magnet from "@/components/Magnet";
import ParallaxBackdrop from "@/components/ParallaxBackdrop";
import {
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/BrandIcons";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import type { InquiryType } from "@/lib/types";

export default function ContactPageClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState<InquiryType>("katering");
  const [pax, setPax] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successWaUrl, setSuccessWaUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          type,
          pax: pax ? Number(pax) : undefined,
          eventDate: eventDate || undefined,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim pesan.");
        return;
      }
      setSuccessWaUrl(data.whatsappUrl);
      setName("");
      setPhone("");
      setPax("");
      setEventDate("");
      setMessage("");
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full overflow-x-clip bg-white">
      {/* 1. Split 2-Column Interactive Map + Contact Details */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
        {/* Left: Real Embedded Google Maps + Clean Floating Location Card (stacks cleanly on mobile so map stays usable) */}
        <div className="relative w-full bg-white sm:bg-surface-container-low sm:min-h-[460px] lg:min-h-[620px]">
          <div className="w-full h-[320px] sm:h-full sm:min-h-[460px] lg:min-h-[620px] overflow-hidden bg-surface-container-low">
            <iframe
              title="Lokasi Geprek-in Aja Pagelaran Ciomas"
              src={SITE_CONFIG.mapsEmbedUrl}
              className="w-full h-full min-h-[320px] sm:min-h-[460px] lg:min-h-[620px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <AnimatedContent
            trigger="mount"
            distance={36}
            scale={0.98}
            duration={1.15}
            ease="expo.out"
            className="relative z-10 mx-4 -mt-8 sm:m-0 sm:absolute sm:top-6 sm:left-6 sm:w-80 bg-white/95 backdrop-blur-md rounded-lg p-4 sm:p-5 shadow-xl border border-outline-variant/60"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-on-surface">
                  Geprek-in Aja — Pagelaran Ciomas
                </h2>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {SITE_CONFIG.shortLocation}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-wider hover:bg-primary transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Buka di Google Maps</span>
              </a>
            </div>
          </AnimatedContent>
        </div>

        {/* Right: Clean Contact Details */}
        <div className="w-full flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14 lg:px-16 lg:py-20 bg-white">
          <div className="w-full max-w-lg space-y-7">
            <div className="space-y-2">
              <BlurText
                text="Informasi"
                trigger="load"
                blur={4}
                distance={10}
                delay={40}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-primary"
              />
              <SplitText
                text="HUBUNGI KAMI"
                tag="h1"
                splitType="words"
                effect="rise"
                mask
                trigger="load"
                delay={45}
                duration={0.8}
                textAlign="left"
                className="type-headline-lg uppercase text-on-surface block"
              />
              <FadeContent effect="fade" duration={0.75} trigger="mount">
                <p className="type-body-md text-on-surface-variant">
                  Punya pertanyaan seputar menu, level pedas, atau ingin memesan
                  dalam jumlah banyak? Hubungi kami melalui detail kontak di
                  bawah ini.
                </p>
              </FadeContent>
            </div>

            <AnimatedContent
              trigger="mount"
              distance={36}
              duration={1.15}
              ease="expo.out"
              stagger={0.14}
              className="space-y-6 pt-1"
            >
              {/* Lokasi Outlet */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-low border border-outline-variant text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="type-headline-sm uppercase text-on-surface">
                    Lokasi Outlet
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    {SITE_CONFIG.shortLocation}
                  </p>
                  <a
                    href={SITE_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary hover:underline pt-0.5"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Petunjuk Arah GPS</span>
                  </a>
                </div>
              </div>

              {/* Nomor WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-low border border-outline-variant text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="type-headline-sm uppercase text-on-surface">
                    Nomor WhatsApp
                  </h3>
                  <div className="flex flex-col gap-1">
                    <a
                      href={buildWhatsAppUrl(
                        "Halo Geprek-in Aja Pagelaran Ciomas (CS 1), saya ingin bertanya.",
                        "cs1"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors tabular-nums"
                    >
                      <span>{SITE_CONFIG.whatsapp.cs1.display}</span>
                      <span className="text-[11px] font-medium text-on-surface-variant/70">
                        (CS 1)
                      </span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        "Halo Geprek-in Aja Pagelaran Ciomas (CS 2), saya ingin bertanya.",
                        "cs2"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors tabular-nums"
                    >
                      <span>{SITE_CONFIG.whatsapp.cs2.display}</span>
                      <span className="text-[11px] font-medium text-on-surface-variant/70">
                        (CS 2)
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Jam Operasional */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-low border border-outline-variant text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="type-headline-sm uppercase text-on-surface">
                    Jam Operasional
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    Setiap Hari, 10.00 - 22.00 WIB
                  </p>
                </div>
              </div>

              {/* Clean Social Links */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-variant text-on-surface text-xs font-medium hover:border-[#141414] hover:bg-[#141414] hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>{SITE_CONFIG.socials.instagramHandle}</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-variant text-on-surface text-xs font-medium hover:border-[#141414] hover:bg-[#141414] hover:text-white transition-colors"
                >
                  <TikTokIcon className="w-3.5 h-3.5" />
                  <span>TikTok</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-outline-variant text-on-surface text-xs font-medium hover:border-[#141414] hover:bg-[#141414] hover:text-white transition-colors"
                >
                  <YouTubeIcon className="w-3.5 h-3.5" />
                  <span>YouTube</span>
                </a>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 2. Full-Bleed Dark Catering Banner (Fixed/Parallax Layer Behind Content) */}
      <section className="relative w-full py-20 sm:py-28 lg:py-36 min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] flex items-center px-4 sm:px-6 lg:px-12 overflow-hidden bg-[#120c08]">
        <ParallaxBackdrop
          mode="fixed-window"
          imageUrl="/images/kontak-banner.jpg"
          alt="Pesan Katering Ayam Geprek-in Aja"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/48 via-black/38 to-black/52 shadow-[inset_0_14px_28px_rgba(0,0,0,0.42),inset_0_-14px_28px_rgba(0,0,0,0.42)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5 sm:space-y-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
          <SplitText
            text="ADA PERTANYAAN ATAU MAU PESAN KATERING?"
            tag="h2"
            splitType="words"
            effect="rise"
            mask
            trigger="view"
            rootMargin="0px"
            threshold={0.08}
            delay={45}
            className="type-headline-lg uppercase text-white tracking-wide block"
          />

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Magnet padding={28} magnetStrength={7} scale={1.02}>
              <a
                href={buildWhatsAppUrl(
                  "Halo Geprek-in Aja Pagelaran Ciomas, saya mau tanya / pesan katering!",
                  "cs1"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-white/75 text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white hover:text-[#141414] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat WhatsApp Sekarang</span>
              </a>
            </Magnet>
            <Magnet padding={28} magnetStrength={7} scale={1.02}>
              <a
                href="#form-katering"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary-container transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Isi Form Katering</span>
              </a>
            </Magnet>
          </div>
        </div>
      </section>

      {/* 3. Clean Catering & Inquiry Form */}
      <section
        id="form-katering"
        className="w-full py-16 bg-surface-container-low scroll-mt-16"
      >
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <AnimatedContent
            distance={48}
            scale={0.98}
            duration={1.2}
            ease="expo.out"
            threshold={0.08}
            className="bg-white rounded-lg p-6 sm:p-10 border border-outline-variant"
          >
            <div className="text-center space-y-1.5 mb-8">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Formulir Online
              </span>
              <h2 className="type-headline-md uppercase text-on-surface">
                Kirim Pesan atau Request Katering
              </h2>
              <p className="type-body-md text-on-surface-variant">
                Cocok untuk pesanan nasi box pengajian, ulang tahun, kantor,
                atau acara kampus di sekitar Ciomas &amp; Bogor.
              </p>
            </div>

            {successWaUrl ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="type-headline-sm uppercase text-on-surface">
                  Pesan Berhasil Tersimpan
                </h3>
                <p className="type-body-md text-on-surface-variant max-w-md mx-auto">
                  Tim Geprek-in Aja sudah menerima pesanmu. Mau respon lebih
                  cepat? Klik tombol di bawah untuk lanjut via WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={successWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Lanjut ke WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSuccessWaUrl(null)}
                    className="px-6 py-2.5 rounded-full bg-surface-container text-on-surface text-xs font-semibold uppercase tracking-wider hover:bg-surface-container-high cursor-pointer"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      Nomor WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xx-xxxx-xxxx"
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      Keperluan
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as InquiryType)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
                    >
                      <option value="katering">Pesan Katering / Box</option>
                      <option value="pertanyaan">Pertanyaan Umum</option>
                      <option value="kerjasama">Kerjasama / Event</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      Jumlah Porsi (Opsional)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={pax}
                      onChange={(e) => setPax(e.target.value)}
                      placeholder="Misal: 50"
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      Tanggal Acara (Opsional)
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                    Detail Pesan *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan menu yang diinginkan, level pedas, atau pertanyaan lainnya..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:border-[#141414]"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-error bg-error-container px-3 py-2 rounded-md">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-primary transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {submitting ? "Mengirim Pesan..." : "Kirim ke Dapur Kami"}
                  </span>
                </button>
              </form>
            )}
          </AnimatedContent>
        </div>
      </section>
    </div>
  );
}
