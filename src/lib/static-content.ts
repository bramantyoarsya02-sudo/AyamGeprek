import type {
  GalleryPhoto,
  KitchenArticle,
  PromoBanner,
  TeamMember,
} from "./types";

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: "promo-weekend",
    badge: "Hemat Hingga 59%",
    badgeColor: "secondary",
    title: "Paket Crispy & Geprek Jumbo Mulai Rp 8.040",
    description:
      "Nikmati 1 Ayam Jumbo crispy lengkap nasi pulen dengan harga promo spesial langsung dari dapur kami.",
    image: "/images/promos/weekend.jpg",
    promoCode: "AKHIRPEKAN20",
    ctaLabel: "Pesan Promo",
  },
  {
    id: "promo-komplit",
    badge: "Porsi Rame-Rame",
    badgeColor: "primary",
    title: "Geprek & Gangnam Rame-Rame Hemat 56%",
    description:
      "2 Ayam Jumbo + 1 Ayam Hemat lengkap sambal bawang, sambal ijo Padang, atau saus gangnam mulai Rp 27.140.",
    image: "/images/promos/komplit.jpg",
    promoCode: "RAMERAME",
    ctaLabel: "Pesan Paket",
  },
  {
    id: "promo-ongkir",
    badge: "Khusus Ciomas",
    badgeColor: "secondary",
    title: "Gratis Ongkir Area Pagelaran Ciomas",
    description:
      "Minimal pesan 2 porsi langsung diantar hangat ke rumah Anda tanpa biaya kirim.",
    image: "/images/promos/ongkir.jpg",
    promoCode: "GRATISONGKIR",
    ctaLabel: "Pesan Delivery",
  },
];

export const KITCHEN_ARTICLES: KitchenArticle[] = [
  {
    id: "art-sambal",
    slug: "rahasia-sambal-ulek-dadakan",
    title: "Rahasia Sambal Ulek Dadakan yang Bikin Nagih",
    excerpt:
      "Kami hanya menggunakan cabai rawit merah segar pilihan yang diulek langsung saat pesanan masuk agar aroma pedasnya tetap maksimal.",
    content: [
      "Kunci kenikmatan seporsi ayam geprek bukan cuma pada ayamnya, melainkan pada sambal yang baru saja turun dari cobek batu. Di dapur Geprek-in Aja Pagelaran Ciomas, kami tidak pernah menyetok sambal lama dari hari sebelumnya.",
      "Setiap pagi, tim kami memilih cabai rawit merah segar berkualitas tinggi dan bawang putih pilihan. Begitu pesanan masuk, cabai diulek kasar di atas cobek agar tekstur dan sari pedas alaminya keluar sempurna, lalu disiram sedikit minyak goreng panas bekas menggoreng ayam berbumbu.",
      "Hasilnya adalah aroma wangi yang langsung menggugah selera dan rasa pedas yang bersih, gurih, serta menyatu sempurna ke sela-sela kulit ayam yang super renyah.",
    ],
    image: "/images/articles/sambal.jpg",
    category: "Rahasia Dapur",
    readTime: "3 menit baca",
    publishedAt: "2026-11-20",
  },
  {
    id: "art-crispy",
    slug: "teknik-tepung-crispy-tahan-lama",
    title: "Teknik Tepung Crispy Renyah Tahan Lama",
    excerpt:
      "Racikan tepung berbumbu khas Geprek-in Aja menjaga kerenyahan kulit ayam di luar sambil mempertahankan daging yang juicy di dalam.",
    content: [
      "Banyak ayam goreng tepung kehilangan kerenyahannya hanya 15 menit setelah diangkat. Karena itulah kami mengembangkan teknik penepungan dua tahap dan marinasi rempah Nusantara selama minimal 6 jam sebelum penggorengan.",
      "Suhu minyak dijaga konstan di angka ideal sehingga tepung langsung membentuk keriting renyah berwarna kuning keemasan tanpa menyerap minyak berlebih. Bagian dalam daging tetap lembut dan juicy hingga gigitan terakhir.",
      "Bahkan setelah digeprek bersama sambal ulek panas atau diantar ke rumah pelanggan di area Ciomas, teksturnya tetap kriuk dan memuaskan!",
    ],
    image: "/images/articles/crispy.jpg",
    category: "Teknik Masak",
    readTime: "4 menit baca",
    publishedAt: "2026-11-22",
  },
  {
    id: "art-level",
    slug: "tips-memilih-level-pedas",
    title: "Tips Memilih Level Pedas Sesuai Selera Anda",
    excerpt:
      "Dari Level 1 yang ramah di lidah hingga Level 5 ekstra pedas untuk para penantang sejati di Pagelaran Ciomas.",
    content: [
      "Setiap orang punya batas toleransi pedas yang berbeda. Di Geprek-in Aja, kami menyediakan 5 tingkatan pedas terukur agar kamu bisa menikmati makanan dengan nyaman sekaligus menantang.",
      "Level 1 (Pedas Santai, ~3 cabai) cocok untuk anak-anak atau penikmat gurih. Level 2 (Sedang, ~6 cabai) adalah favorit pelanggan harian. Level 3 (Nampol, ~10 cabai) menghadirkan sensasi hangat dan harum bawang yang kuat.",
      "Untuk pecinta pedas sejati, Level 4 (Gahar, ~15 cabai) dan Level 5 (Ekstra Pedas Juara, 20+ cabai rawit merah) siap menguji adrenalinmu — jangan lupa padukan dengan Es Teh Manis Jumbo atau Es Jeruk Segar!",
    ],
    image: "/images/articles/level.jpg",
    category: "Panduan Pedas",
    readTime: "3 menit baca",
    publishedAt: "2026-11-25",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-bramantyo",
    name: "Bramantyo",
    role: "Founder & Head Chef",
    specialty: "Peracik Resep Utama & Standar Rasa",
    quote: "Renyah di luar, juicy di dalam, sambal wajib ulek dadakan!",
    image: "/images/team/bramantyo.jpg",
  },
  {
    id: "team-alif",
    name: "Alif",
    role: "Spesialis Sambal Ulek",
    specialty: "Master Cobek Level 1–5",
    quote: "Satu cobek cabai segar bikin setiap suapan makin nagih.",
    image: "/images/team/alif.jpg",
  },
  {
    id: "team-abyan",
    name: "Abyan",
    role: "Kepala Dapur",
    specialty: "Kontrol Kualitas & Marinasi Rempah",
    quote: "Bahan segar 100% halal setiap pagi tanpa kompromi.",
    image: "/images/team/abyan.jpg",
  },
  {
    id: "team-uddin",
    name: "Uddin",
    role: "Koki Goreng Crispy",
    specialty: "Teknik Tepung Kriuk Keemasan",
    quote: "Suhu pas, kriuk maksimal sampai gigitan terakhir!",
    image: "/images/team/uddin.jpg",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    image: "/images/gallery/1.jpg",
    caption: "Spesialis Ayam Geprek — Ayam Crispy, Gangnam Chicken & Ayam Geprek",
    tag: "#SpesialisGeprek",
  },
  {
    id: "gal-2",
    image: "/images/gallery/2.jpg",
    caption: "Promo Geprek Rame-Rame & Double Geprek hemat hingga 53%",
    tag: "#GeprekRameRame",
  },
  {
    id: "gal-3",
    image: "/images/gallery/3.jpg",
    caption: "Sepaket Lebih Hemat lengkap dengan Teh / Mineral mulai 12K",
    tag: "#SepaketHemat",
  },
  {
    id: "gal-4",
    image: "/images/gallery/4.jpg",
    caption: "Geprekinaja Wrapped: 4 varian menu terfavorit pilihan pelanggan",
    tag: "#GeprekinWrapped",
  },
  {
    id: "gal-5",
    image: "/images/gallery/5.jpg",
    caption: "Promo spesial ramah di kantong dari Geprek-in Aja",
    tag: "#PromoGeprekin",
  },
  {
    id: "gal-6",
    image: "/images/gallery/6.jpg",
    caption: "Keluarga Cemara — momen makan bareng keluarga makin hangat",
    tag: "#KeluargaCemara",
  },
  {
    id: "gal-7",
    image: "/images/gallery/7.jpg",
    caption: "Kata Mereka? Testimoni jujur pelanggan setia Geprek-in Aja",
    tag: "#KataMereka",
  },
  {
    id: "gal-8",
    image: "/images/gallery/8.jpg",
    caption: "Gangnam Rame-Rame berbalut saus pedas manis khas Geprek-in Aja",
    tag: "#GangnamChicken",
  },
];
