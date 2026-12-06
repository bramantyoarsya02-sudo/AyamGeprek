export const SITE_CONFIG = {
  brandName: "Geprek-in Aja",
  tagline: "Geprek-in Aja Pagelaran Ciomas — Pedasnya Bikin Nagih!",
  shortLocation: "Pagelaran, Kec. Ciomas, Kabupaten Bogor, Jawa Barat",
  operatingHours: "Setiap Hari: 10.00 - 22.00 WIB",
  mapsUrl: "https://share.google/BXq6yqnNOvmHAv2BL",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Geprekin-Aja+Pagelaran+Ciomas&t=&z=16&ie=UTF8&iwloc=&output=embed",
  whatsapp: {
    cs1: {
      label: "WhatsApp 1",
      display: "0896-6798-1666",
      internationalDisplay: "+62 896-6798-1666",
      number: "6289667981666",
      url: "https://wa.me/6289667981666",
    },
    cs2: {
      label: "WhatsApp 2",
      display: "0818-0617-6666",
      internationalDisplay: "+62 818-0617-6666",
      number: "6281806176666",
      url: "https://wa.me/6281806176666",
    },
  },
  socials: {
    instagram: "https://www.instagram.com/geprekin.chicken/",
    instagramHandle: "@geprekin.chicken",
    tiktok: "https://www.tiktok.com/@geprekin.chicken",
    tiktokHandle: "@geprekin.chicken",
    youtube: "https://www.youtube.com/@Geprekin.chicken",
    youtubeHandle: "@Geprekin.chicken",
  },
} as const;

export function buildWhatsAppUrl(
  message: string,
  channel: "cs1" | "cs2" = "cs1"
): string {
  const num = SITE_CONFIG.whatsapp[channel].number;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
