import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createClient, type Client, type Row } from "@libsql/client";
import {
  GALLERY_PHOTOS,
  KITCHEN_ARTICLES,
  PROMO_BANNERS,
  TEAM_MEMBERS,
} from "./static-content";
import type {
  CustomerReview,
  Inquiry,
  InquiryStatus,
  InquiryType,
  MenuCategory,
  MenuItem,
  Order,
  OrderItem,
  OrderStatus,
  StoreStats,
} from "./types";

const SEED_MENU: MenuItem[] = [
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
];

const SEED_REVIEWS: CustomerReview[] = [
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
];

const SEED_ORDER: Order = {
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
};

const SEED_INQUIRY: Inquiry = {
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
};

let clientInstance: Client | null = null;
let initPromise: Promise<void> | null = null;

function resolveDatabaseConfig(): { url: string; authToken?: string } {
  const remoteUrl = process.env.TURSO_DATABASE_URL?.trim();
  if (remoteUrl) {
    return {
      url: remoteUrl,
      authToken: process.env.TURSO_AUTH_TOKEN?.trim() || undefined,
    };
  }

  const isVercel = Boolean(process.env.VERCEL);
  const dataDir = isVercel
    ? path.join(os.tmpdir(), "geprekin-aja")
    : path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  const filePath = path.join(dataDir, "geprekin.sqlite").replace(/\\/g, "/");
  return { url: `file:${filePath}` };
}

function getClient(): Client {
  if (!clientInstance) {
    const cfg = resolveDatabaseConfig();
    clientInstance = createClient(cfg);
  }
  return clientInstance;
}

async function ensureInitialized(): Promise<Client> {
  const db = getClient();
  if (!initPromise) {
    initPromise = (async () => {
      await db.executeMultiple(`
        PRAGMA foreign_keys = ON;

        CREATE TABLE IF NOT EXISTS menu_items (
          id TEXT PRIMARY KEY,
          slug TEXT NOT NULL UNIQUE,
          name TEXT NOT NULL,
          description TEXT NOT NULL,
          price INTEGER NOT NULL,
          category TEXT NOT NULL,
          badge TEXT NOT NULL,
          badge_tone TEXT NOT NULL,
          image TEXT NOT NULL,
          has_spice_level INTEGER NOT NULL DEFAULT 1,
          default_spice_level INTEGER,
          featured INTEGER NOT NULL DEFAULT 0,
          featured_order INTEGER,
          available INTEGER NOT NULL DEFAULT 1,
          order_count INTEGER NOT NULL DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS orders (
          id TEXT PRIMARY KEY,
          order_code TEXT NOT NULL UNIQUE,
          customer_name TEXT NOT NULL,
          customer_phone TEXT NOT NULL,
          delivery_type TEXT NOT NULL,
          address TEXT NOT NULL,
          notes TEXT NOT NULL DEFAULT '',
          promo_code TEXT,
          subtotal INTEGER NOT NULL,
          delivery_fee INTEGER NOT NULL,
          discount INTEGER NOT NULL,
          total INTEGER NOT NULL,
          status TEXT NOT NULL DEFAULT 'menunggu',
          whatsapp_channel TEXT NOT NULL DEFAULT 'cs1',
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS order_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
          menu_id TEXT NOT NULL,
          name TEXT NOT NULL,
          price INTEGER NOT NULL,
          quantity INTEGER NOT NULL,
          spice_level INTEGER,
          note TEXT,
          image TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS inquiries (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          type TEXT NOT NULL,
          pax INTEGER,
          event_date TEXT,
          message TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'baru',
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS reviews (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          rating INTEGER NOT NULL,
          favorite_menu TEXT NOT NULL,
          comment TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS store_meta (
          key TEXT PRIMARY KEY,
          value INTEGER NOT NULL
        );
      `);

      const countRes = await db.execute(
        "SELECT COUNT(*) AS count FROM menu_items"
      );
      const count = Number(countRes.rows[0]?.count ?? 0);

      if (count === 0) {
        const statements: Array<{ sql: string; args: (string | number | null)[] }> = [
          {
            sql: "INSERT OR IGNORE INTO store_meta (key, value) VALUES (?, ?), (?, ?), (?, ?), (?, ?)",
            args: [
              "menu_variants",
              25,
              "max_spice_level",
              5,
              "halal_percent",
              100,
              "happy_customers",
              5000,
            ],
          },
        ];

        for (const item of SEED_MENU) {
          statements.push({
            sql: `INSERT OR IGNORE INTO menu_items
              (id, slug, name, description, price, category, badge, badge_tone, image, has_spice_level, default_spice_level, featured, featured_order, available, order_count)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            args: [
              item.id,
              item.slug,
              item.name,
              item.description,
              item.price,
              item.category,
              item.badge,
              item.badgeTone,
              item.image,
              item.hasSpiceLevel ? 1 : 0,
              item.defaultSpiceLevel ?? null,
              item.featured ? 1 : 0,
              item.featuredOrder ?? null,
              item.available ? 1 : 0,
              item.orderCount,
            ],
          });
        }

        for (const rev of SEED_REVIEWS) {
          statements.push({
            sql: `INSERT OR IGNORE INTO reviews (id, name, rating, favorite_menu, comment, created_at)
              VALUES (?, ?, ?, ?, ?, ?)`,
            args: [
              rev.id,
              rev.name,
              rev.rating,
              rev.favoriteMenu,
              rev.comment,
              rev.createdAt,
            ],
          });
        }

        statements.push({
          sql: `INSERT OR IGNORE INTO orders
            (id, order_code, customer_name, customer_phone, delivery_type, address, notes, promo_code, subtotal, delivery_fee, discount, total, status, whatsapp_channel, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [
            SEED_ORDER.id,
            SEED_ORDER.orderCode,
            SEED_ORDER.customerName,
            SEED_ORDER.customerPhone,
            SEED_ORDER.deliveryType,
            SEED_ORDER.address,
            SEED_ORDER.notes,
            SEED_ORDER.promoCode ?? null,
            SEED_ORDER.subtotal,
            SEED_ORDER.deliveryFee,
            SEED_ORDER.discount,
            SEED_ORDER.total,
            SEED_ORDER.status,
            SEED_ORDER.whatsappChannel,
            SEED_ORDER.createdAt,
          ],
        });

        for (const oi of SEED_ORDER.items) {
          statements.push({
            sql: `INSERT INTO order_items (order_id, menu_id, name, price, quantity, spice_level, note, image)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            args: [
              SEED_ORDER.id,
              oi.menuId,
              oi.name,
              oi.price,
              oi.quantity,
              oi.spiceLevel ?? null,
              oi.note ?? null,
              oi.image,
            ],
          });
        }

        statements.push({
          sql: `INSERT OR IGNORE INTO inquiries (id, name, phone, type, pax, event_date, message, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [
            SEED_INQUIRY.id,
            SEED_INQUIRY.name,
            SEED_INQUIRY.phone,
            SEED_INQUIRY.type,
            SEED_INQUIRY.pax ?? null,
            SEED_INQUIRY.eventDate ?? null,
            SEED_INQUIRY.message,
            SEED_INQUIRY.status,
            SEED_INQUIRY.createdAt,
          ],
        });

        await db.batch(statements, "write");
      }
    })();
  }
  await initPromise;
  return db;
}

function mapMenuRow(row: Row): MenuItem {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    description: String(row.description),
    price: Number(row.price),
    category: String(row.category) as MenuCategory,
    badge: String(row.badge),
    badgeTone: String(row.badge_tone) as MenuItem["badgeTone"],
    image: String(row.image),
    hasSpiceLevel: Number(row.has_spice_level) === 1,
    defaultSpiceLevel:
      row.default_spice_level !== null && row.default_spice_level !== undefined
        ? Number(row.default_spice_level)
        : undefined,
    featured: Number(row.featured) === 1,
    featuredOrder:
      row.featured_order !== null && row.featured_order !== undefined
        ? Number(row.featured_order)
        : undefined,
    available: Number(row.available) === 1,
    orderCount: Number(row.order_count),
  };
}

function mapReviewRow(row: Row): CustomerReview {
  return {
    id: String(row.id),
    name: String(row.name),
    rating: Number(row.rating),
    favoriteMenu: String(row.favorite_menu),
    comment: String(row.comment),
    createdAt: String(row.created_at),
  };
}

function mapInquiryRow(row: Row): Inquiry {
  return {
    id: String(row.id),
    name: String(row.name),
    phone: String(row.phone),
    type: String(row.type) as InquiryType,
    pax: row.pax !== null && row.pax !== undefined ? Number(row.pax) : undefined,
    eventDate:
      row.event_date !== null && row.event_date !== undefined
        ? String(row.event_date)
        : undefined,
    message: String(row.message),
    status: String(row.status) as InquiryStatus,
    createdAt: String(row.created_at),
  };
}

export async function getMenuItems(filters?: {
  category?: string | null;
  featured?: boolean;
  query?: string;
}): Promise<MenuItem[]> {
  const db = await ensureInitialized();
  const clauses: string[] = [];
  const args: (string | number)[] = [];

  if (filters?.category && filters.category !== "semua") {
    clauses.push("category = ?");
    args.push(filters.category);
  }
  if (filters?.featured) {
    clauses.push("featured = 1");
  }
  if (filters?.query) {
    const q = `%${filters.query.toLowerCase()}%`;
    clauses.push(
      "(LOWER(name) LIKE ? OR LOWER(description) LIKE ? OR LOWER(badge) LIKE ?)"
    );
    args.push(q, q, q);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const orderBy = filters?.featured
    ? "ORDER BY COALESCE(featured_order, 999) ASC"
    : "ORDER BY COALESCE(featured_order, 999) ASC, rowid ASC";

  const res = await db.execute({
    sql: `SELECT * FROM menu_items ${where} ${orderBy}`,
    args,
  });
  return res.rows.map(mapMenuRow);
}

export async function getMenuItemById(id: string): Promise<MenuItem | null> {
  const db = await ensureInitialized();
  const res = await db.execute({
    sql: "SELECT * FROM menu_items WHERE id = ?",
    args: [id],
  });
  return res.rows[0] ? mapMenuRow(res.rows[0]) : null;
}

export async function createMenuItem(item: MenuItem): Promise<MenuItem> {
  const db = await ensureInitialized();
  await db.execute({
    sql: `INSERT INTO menu_items
      (id, slug, name, description, price, category, badge, badge_tone, image, has_spice_level, default_spice_level, featured, featured_order, available, order_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      item.id,
      item.slug,
      item.name,
      item.description,
      item.price,
      item.category,
      item.badge,
      item.badgeTone,
      item.image,
      item.hasSpiceLevel ? 1 : 0,
      item.defaultSpiceLevel ?? null,
      item.featured ? 1 : 0,
      item.featuredOrder ?? null,
      item.available ? 1 : 0,
      item.orderCount,
    ],
  });
  return item;
}

export async function updateMenuItem(
  id: string,
  patch: Partial<Pick<MenuItem, "name" | "description" | "price" | "available" | "featured">>
): Promise<MenuItem | null> {
  const existing = await getMenuItemById(id);
  if (!existing) return null;

  const updated: MenuItem = {
    ...existing,
    name: patch.name?.trim() || existing.name,
    description: patch.description?.trim() || existing.description,
    price:
      typeof patch.price === "number" && patch.price > 0
        ? Math.round(patch.price)
        : existing.price,
    available:
      typeof patch.available === "boolean" ? patch.available : existing.available,
    featured:
      typeof patch.featured === "boolean" ? patch.featured : existing.featured,
  };

  const db = await ensureInitialized();
  await db.execute({
    sql: `UPDATE menu_items
      SET name = ?, description = ?, price = ?, available = ?, featured = ?
      WHERE id = ?`,
    args: [
      updated.name,
      updated.description,
      updated.price,
      updated.available ? 1 : 0,
      updated.featured ? 1 : 0,
      id,
    ],
  });
  return updated;
}

export async function deleteMenuItem(id: string): Promise<boolean> {
  const db = await ensureInitialized();
  const res = await db.execute({
    sql: "DELETE FROM menu_items WHERE id = ?",
    args: [id],
  });
  return (res.rowsAffected ?? 0) > 0;
}

export async function getOrders(): Promise<Order[]> {
  const db = await ensureInitialized();
  const [ordersRes, itemsRes] = await Promise.all([
    db.execute("SELECT * FROM orders ORDER BY created_at DESC"),
    db.execute("SELECT * FROM order_items ORDER BY id ASC"),
  ]);

  const itemsByOrder = new Map<string, OrderItem[]>();
  for (const row of itemsRes.rows) {
    const orderId = String(row.order_id);
    const list = itemsByOrder.get(orderId) ?? [];
    list.push({
      menuId: String(row.menu_id),
      name: String(row.name),
      price: Number(row.price),
      quantity: Number(row.quantity),
      spiceLevel:
        row.spice_level !== null && row.spice_level !== undefined
          ? Number(row.spice_level)
          : undefined,
      note:
        row.note !== null && row.note !== undefined ? String(row.note) : undefined,
      image: String(row.image),
    });
    itemsByOrder.set(orderId, list);
  }

  return ordersRes.rows.map((row) => ({
    id: String(row.id),
    orderCode: String(row.order_code),
    customerName: String(row.customer_name),
    customerPhone: String(row.customer_phone),
    deliveryType: String(row.delivery_type) as Order["deliveryType"],
    address: String(row.address),
    notes: String(row.notes ?? ""),
    promoCode:
      row.promo_code !== null && row.promo_code !== undefined
        ? String(row.promo_code)
        : undefined,
    items: itemsByOrder.get(String(row.id)) ?? [],
    subtotal: Number(row.subtotal),
    deliveryFee: Number(row.delivery_fee),
    discount: Number(row.discount),
    total: Number(row.total),
    status: String(row.status) as OrderStatus,
    whatsappChannel: (String(row.whatsapp_channel) === "cs2"
      ? "cs2"
      : "cs1") as "cs1" | "cs2",
    createdAt: String(row.created_at),
  }));
}

export async function getNextOrderCode(): Promise<string> {
  const db = await ensureInitialized();
  const res = await db.execute("SELECT COUNT(*) AS count FROM orders");
  const count = Number(res.rows[0]?.count ?? 0);
  const seq = String(count + 1).padStart(3, "0");
  return `GPK-2026-${seq}`;
}

export async function createOrder(order: Order): Promise<Order> {
  const db = await ensureInitialized();
  const statements: Array<{ sql: string; args: (string | number | null)[] }> = [
    {
      sql: `INSERT INTO orders
        (id, order_code, customer_name, customer_phone, delivery_type, address, notes, promo_code, subtotal, delivery_fee, discount, total, status, whatsapp_channel, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        order.id,
        order.orderCode,
        order.customerName,
        order.customerPhone,
        order.deliveryType,
        order.address,
        order.notes,
        order.promoCode ?? null,
        order.subtotal,
        order.deliveryFee,
        order.discount,
        order.total,
        order.status,
        order.whatsappChannel,
        order.createdAt,
      ],
    },
  ];

  for (const item of order.items) {
    statements.push({
      sql: `INSERT INTO order_items (order_id, menu_id, name, price, quantity, spice_level, note, image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        order.id,
        item.menuId,
        item.name,
        item.price,
        item.quantity,
        item.spiceLevel ?? null,
        item.note ?? null,
        item.image,
      ],
    });
    statements.push({
      sql: "UPDATE menu_items SET order_count = order_count + ? WHERE id = ?",
      args: [item.quantity, item.menuId],
    });
  }

  statements.push({
    sql: "UPDATE store_meta SET value = value + 1 WHERE key = 'happy_customers'",
    args: [],
  });

  await db.batch(statements, "write");
  return order;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<Order | null> {
  const db = await ensureInitialized();
  const res = await db.execute({
    sql: "UPDATE orders SET status = ? WHERE id = ?",
    args: [status, id],
  });
  if ((res.rowsAffected ?? 0) === 0) return null;
  const all = await getOrders();
  return all.find((o) => o.id === id) ?? null;
}

export async function getInquiries(): Promise<Inquiry[]> {
  const db = await ensureInitialized();
  const res = await db.execute(
    "SELECT * FROM inquiries ORDER BY created_at DESC"
  );
  return res.rows.map(mapInquiryRow);
}

export async function createInquiry(inquiry: Inquiry): Promise<Inquiry> {
  const db = await ensureInitialized();
  await db.execute({
    sql: `INSERT INTO inquiries (id, name, phone, type, pax, event_date, message, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      inquiry.id,
      inquiry.name,
      inquiry.phone,
      inquiry.type,
      inquiry.pax ?? null,
      inquiry.eventDate ?? null,
      inquiry.message,
      inquiry.status,
      inquiry.createdAt,
    ],
  });
  return inquiry;
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus
): Promise<Inquiry | null> {
  const db = await ensureInitialized();
  const res = await db.execute({
    sql: "UPDATE inquiries SET status = ? WHERE id = ?",
    args: [status, id],
  });
  if ((res.rowsAffected ?? 0) === 0) return null;
  const rowRes = await db.execute({
    sql: "SELECT * FROM inquiries WHERE id = ?",
    args: [id],
  });
  return rowRes.rows[0] ? mapInquiryRow(rowRes.rows[0]) : null;
}

export async function getReviews(): Promise<CustomerReview[]> {
  const db = await ensureInitialized();
  const res = await db.execute(
    "SELECT * FROM reviews ORDER BY created_at DESC"
  );
  return res.rows.map(mapReviewRow);
}

export async function createReview(
  review: CustomerReview
): Promise<CustomerReview> {
  const db = await ensureInitialized();
  await db.execute({
    sql: `INSERT INTO reviews (id, name, rating, favorite_menu, comment, created_at)
      VALUES (?, ?, ?, ?, ?, ?)`,
    args: [
      review.id,
      review.name,
      review.rating,
      review.favoriteMenu,
      review.comment,
      review.createdAt,
    ],
  });
  return review;
}

export async function deleteReview(id: string): Promise<boolean> {
  const db = await ensureInitialized();
  const res = await db.execute({
    sql: "DELETE FROM reviews WHERE id = ?",
    args: [id],
  });
  return (res.rowsAffected ?? 0) > 0;
}

export async function getStoreStats(): Promise<StoreStats> {
  const db = await ensureInitialized();
  const res = await db.execute("SELECT key, value FROM store_meta");
  const map = new Map<string, number>();
  for (const row of res.rows) {
    map.set(String(row.key), Number(row.value));
  }
  return {
    menuVariants: map.get("menu_variants") ?? 25,
    maxSpiceLevel: map.get("max_spice_level") ?? 5,
    halalPercent: map.get("halal_percent") ?? 100,
    happyCustomers: map.get("happy_customers") ?? 5000,
  };
}

export async function getStorefrontData() {
  const [menu, reviews, stats] = await Promise.all([
    getMenuItems(),
    getReviews(),
    getStoreStats(),
  ]);
  const featuredMenu = menu
    .filter((m) => m.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

  return {
    stats,
    promos: PROMO_BANNERS,
    menu,
    featuredMenu,
    articles: KITCHEN_ARTICLES,
    team: TEAM_MEMBERS,
    gallery: GALLERY_PHOTOS,
    reviews,
  };
}
