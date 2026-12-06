import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { DatabaseSchema } from "./types";

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.join(os.tmpdir(), "geprekin-aja")
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

let memoryFallback: DatabaseSchema | null = null;

const INITIAL_DATA: DatabaseSchema = {
  stats: {
    menuVariants: 25,
    maxSpiceLevel: 5,
    halalPercent: 100,
    happyCustomers: 5000,
  },
  promos: [
    {
      id: "promo-weekend",
      badge: "Akhir Pekan",
      badgeColor: "secondary",
      title: "Promo Hemat Akhir Pekan Diskon 20%",
      description:
        "Berlaku setiap Sabtu & Minggu untuk pembelian langsung di outlet Pagelaran atau gunakan kode AKHIRPEKAN20.",
      image: "/images/promos/weekend.jpg",
      promoCode: "AKHIRPEKAN20",
      ctaLabel: "Pakai Promo",
    },
    {
      id: "promo-komplit",
      badge: "Paket Kenyang",
      badgeColor: "primary",
      title: "Paket Geprek Komplit + Es Teh Rp 18.000",
      description:
        "Nasi hangat, ayam geprek crispy, lalapan segar, dan es teh manis jumbo.",
      image: "/images/promos/komplit.jpg",
      promoCode: "KOMPLIT18",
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
  ],
  menu: [
    {
      id: "menu-original",
      slug: "ayam-geprek-original",
      name: "Ayam Geprek Original",
      description:
        "Ayam goreng tepung renyah digeprek dengan sambal bawang ulek segar.",
      price: 15000,
      category: "ayam-geprek",
      badge: "Level 1 – 5",
      badgeTone: "spice",
      image: "/images/menu/original.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 2,
      featured: true,
      featuredOrder: 1,
      available: true,
      orderCount: 1420,
    },
    {
      id: "menu-korek",
      slug: "geprek-sambal-korek",
      name: "Geprek Sambal Korek",
      description:
        "Perpaduan ayam crispy dengan siraman sambal korek minyak panas yang pedas nendang.",
      price: 16000,
      category: "ayam-geprek",
      badge: "Level 3 – 5",
      badgeTone: "spice",
      image: "/images/menu/korek.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 4,
      featured: true,
      featuredOrder: 2,
      available: true,
      orderCount: 1185,
    },
    {
      id: "menu-ijo",
      slug: "geprek-sambal-ijo",
      name: "Geprek Sambal Ijo",
      description:
        "Ayam geprek renyah dengan sambal cabai hijau ulek yang gurih dan harum.",
      price: 16000,
      category: "ayam-geprek",
      badge: "Level 1 – 3",
      badgeTone: "spice",
      image: "/images/menu/ijo.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 2,
      featured: true,
      featuredOrder: 3,
      available: true,
      orderCount: 890,
    },
    {
      id: "menu-moza",
      slug: "geprek-keju-mozarella",
      name: "Geprek Keju Mozarella",
      description:
        "Ayam geprek pedas berpadu dengan lelehan keju mozarella panggang yang lumer.",
      price: 20000,
      category: "ayam-geprek",
      badge: "Favorit",
      badgeTone: "highlight",
      image: "/images/menu/moza.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 2,
      featured: true,
      featuredOrder: 4,
      available: true,
      orderCount: 1310,
    },
    {
      id: "menu-komplit",
      slug: "paket-geprek-komplit",
      name: "Paket Geprek Komplit",
      description:
        "Nasi putih hangat + Ayam Geprek Crispy + Lalapan segar + Es Teh Manis Jumbo.",
      price: 18000,
      category: "paket-hemat",
      badge: "Hemat",
      badgeTone: "highlight",
      image: "/images/menu/komplit.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 2,
      featured: true,
      featuredOrder: 5,
      available: true,
      orderCount: 1640,
    },
    {
      id: "menu-kulit",
      slug: "kulit-ayam-crispy",
      name: "Kulit Ayam Crispy",
      description:
        "Kulit ayam goreng super renyah berpadu dengan sambal geprek pedas gurih.",
      price: 12000,
      category: "lauk-camilan",
      badge: "Ekstra Renyah",
      badgeTone: "spice",
      image: "/images/menu/kulit.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 2,
      featured: true,
      featuredOrder: 6,
      available: true,
      orderCount: 970,
    },
    {
      id: "menu-bakar",
      slug: "ayam-geprek-bakar",
      name: "Ayam Geprek Bakar",
      description:
        "Ayam geprek panggang berbumbu kecap manis pedas dengan aroma smoky menggugah selera.",
      price: 17000,
      category: "ayam-geprek",
      badge: "Smoky Pedas",
      badgeTone: "spice",
      image: "/images/menu/bakar.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 3,
      featured: true,
      featuredOrder: 7,
      available: true,
      orderCount: 745,
    },
    {
      id: "menu-jamur",
      slug: "jamur-crispy-geprek",
      name: "Jamur Crispy Geprek",
      description:
        "Jamur tiram goreng tepung renyah dengan cocolan atau lumuran sambal pedas.",
      price: 10000,
      category: "lauk-camilan",
      badge: "Camilan",
      badgeTone: "spice",
      image: "/images/menu/jamur.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 1,
      featured: true,
      featuredOrder: 8,
      available: true,
      orderCount: 620,
    },
    {
      id: "menu-jumbo",
      slug: "paket-geprek-jumbo",
      name: "Paket Geprek Jumbo",
      description:
        "Porsi besar ayam geprek pilihan dengan nasi hangat, tahu, tempe, dan lalapan segar.",
      price: 25000,
      category: "paket-hemat",
      badge: "Level 1 – 5",
      badgeTone: "spice",
      image: "/images/menu/jumbo.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 3,
      featured: false,
      available: true,
      orderCount: 530,
    },
    {
      id: "menu-tahu-tempe",
      slug: "tahu-tempe-geprek",
      name: "Tahu & Tempe Geprek",
      description:
        "Tahu dan tempe goreng tepung renyah yang digeprek dengan sambal ulek bawang.",
      price: 10000,
      category: "lauk-camilan",
      badge: "Level 1 – 5",
      badgeTone: "spice",
      image: "/images/menu/tahu-tempe.jpg",
      hasSpiceLevel: true,
      defaultSpiceLevel: 2,
      featured: false,
      available: true,
      orderCount: 480,
    },
    {
      id: "menu-nasi",
      slug: "nasi-putih-hangat",
      name: "Nasi Putih Hangat",
      description:
        "Nasi putih pulen dan hangat, pasangan wajib untuk setiap porsi ayam geprek.",
      price: 5000,
      category: "lauk-camilan",
      badge: "Pelengkap",
      badgeTone: "neutral",
      image: "/images/menu/nasi.jpg",
      hasSpiceLevel: false,
      featured: false,
      available: true,
      orderCount: 1850,
    },
    {
      id: "menu-es-teh",
      slug: "es-teh-manis-jumbo",
      name: "Es Teh Manis Jumbo",
      description:
        "Teh manis dingin ukuran jumbo yang menyegarkan setelah makan pedas.",
      price: 5000,
      category: "minuman",
      badge: "Segar",
      badgeTone: "fresh",
      image: "/images/menu/es-teh.jpg",
      hasSpiceLevel: false,
      featured: false,
      available: true,
      orderCount: 2140,
    },
    {
      id: "menu-es-jeruk",
      slug: "es-jeruk-segar",
      name: "Es Jeruk Segar",
      description:
        "Perasan jeruk manis asli dengan es batu, kaya vitamin C dan menyegarkan.",
      price: 7000,
      category: "minuman",
      badge: "Segar",
      badgeTone: "fresh",
      image: "/images/menu/es-jeruk.jpg",
      hasSpiceLevel: false,
      featured: false,
      available: true,
      orderCount: 890,
    },
  ],
  articles: [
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
  ],
  team: [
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
  ],
  gallery: [
    {
      id: "gal-1",
      image: "/images/gallery/1.jpg",
      caption: "Sayap ayam crispy pedas manis bertabur wijen sangrai",
      tag: "#GeprekinAja",
    },
    {
      id: "gal-2",
      image: "/images/gallery/2.jpg",
      caption: "Ayam Geprek Sambal Korek ulek dadakan favorit warga Ciomas",
      tag: "#SambalKorek",
    },
    {
      id: "gal-3",
      image: "/images/gallery/3.jpg",
      caption: "Tekstur renyah berlumur sambal merah menyala",
      tag: "#PedasNagih",
    },
    {
      id: "gal-4",
      image: "/images/gallery/4.jpg",
      caption: "Olesan bumbu rahasia panas langsung dari dapur",
      tag: "#DapurGeprekin",
    },
    {
      id: "gal-5",
      image: "/images/gallery/5.jpg",
      caption: "Paket crispy combo cocok buat nongkrong rame-rame",
      tag: "#KulinerBogor",
    },
    {
      id: "gal-6",
      image: "/images/gallery/6.jpg",
      caption: "Platter geprek pedas untuk acara kumpul keluarga",
      tag: "#KateringCiomas",
    },
    {
      id: "gal-7",
      image: "/images/gallery/7.jpg",
      caption: "Makan bareng teman paling pas di Geprek-in Aja Pagelaran",
      tag: "#PagelaranCiomas",
    },
    {
      id: "gal-8",
      image: "/images/gallery/8.jpg",
      caption: "Ayam goreng renyah baru diangkat dari penggorengan",
      tag: "#CrispyJuara",
    },
  ],
  orders: [
    {
      id: "ord-seed-1",
      orderCode: "GPK-2026-001",
      customerName: "Rizky Pratama",
      customerPhone: "0812-9001-4421",
      deliveryType: "delivery",
      address: "Perum Pagelaran Indah Blok C4 No. 12, Ciomas",
      notes: "Sambal dipisah untuk 1 porsi ya kak",
      promoCode: "GRATISONGKIR",
      items: [
        {
          menuId: "menu-komplit",
          name: "Paket Geprek Komplit",
          price: 18000,
          quantity: 2,
          spiceLevel: 3,
          image: "/images/menu/komplit.jpg",
        },
        {
          menuId: "menu-kulit",
          name: "Kulit Ayam Crispy",
          price: 12000,
          quantity: 1,
          spiceLevel: 2,
          image: "/images/menu/kulit.jpg",
        },
      ],
      subtotal: 48000,
      deliveryFee: 0,
      discount: 0,
      total: 48000,
      status: "selesai",
      whatsappChannel: "cs1",
      createdAt: "2026-11-27T11:30:00.000Z",
    },
  ],
  inquiries: [
    {
      id: "inq-seed-1",
      name: "Dina Kartika",
      phone: "0857-1122-3344",
      type: "katering",
      pax: 40,
      eventDate: "2026-12-05",
      message:
        "Halo kak, mau tanya paket nasi box Paket Geprek Komplit untuk acara pengajian 40 porsi di Ciomas.",
      status: "baru",
      createdAt: "2026-11-27T09:15:00.000Z",
    },
  ],
  reviews: [
    {
      id: "rev-1",
      name: "Nadia Rahmawati",
      rating: 5,
      favoriteMenu: "Geprek Keju Mozarella",
      comment:
        "Ayamnya beneran kriuk tahan lama, keju mozarellanya melimpah banget! Sambal level 3-nya pas pedas gurih.",
      createdAt: "2026-11-25T14:20:00.000Z",
    },
    {
      id: "rev-2",
      name: "Fajar Nugroho",
      rating: 5,
      favoriteMenu: "Geprek Sambal Korek",
      comment:
        "Langganan tiap minggu di Pagelaran Ciomas. Level 5-nya bikin keringetan tapi nagih parah, harga ramah di kantong!",
      createdAt: "2026-11-26T12:10:00.000Z",
    },
    {
      id: "rev-3",
      name: "Siti Aisyah",
      rating: 5,
      favoriteMenu: "Paket Geprek Komplit",
      comment:
        "Pesan 2 paket langsung gratis ongkir ke rumah, nyampe masih panas dan renyah. Es teh jumbonya mantap!",
      createdAt: "2026-11-26T18:45:00.000Z",
    },
  ],
};

let writeQueue = Promise.resolve();

export async function readDb(): Promise<DatabaseSchema> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as DatabaseSchema;
    memoryFallback = parsed;
    return parsed;
  } catch {
    const seed = memoryFallback
      ? structuredClone(memoryFallback)
      : structuredClone(INITIAL_DATA);
    memoryFallback = seed;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DB_PATH, JSON.stringify(seed, null, 2), "utf8");
    } catch {
      // Fallback to in-memory store on read-only environments
    }
    return seed;
  }
}

export async function writeDb(data: DatabaseSchema): Promise<void> {
  memoryFallback = structuredClone(data);
  writeQueue = writeQueue.then(async () => {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const tmpPath = `${DB_PATH}.tmp`;
      await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
      await fs.rename(tmpPath, DB_PATH);
    } catch {
      // Keep updated in-memory snapshot if disk write is unavailable
    }
  });
  await writeQueue;
}
