export type MenuCategory =
  | "ayam-geprek"
  | "paket-hemat"
  | "lauk-camilan"
  | "minuman";

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: MenuCategory;
  badge: string;
  badgeTone: "spice" | "highlight" | "neutral" | "fresh";
  image: string;
  hasSpiceLevel: boolean;
  defaultSpiceLevel?: number;
  featured: boolean;
  featuredOrder?: number;
  available: boolean;
  orderCount: number;
}

export interface PromoBanner {
  id: string;
  badge: string;
  badgeColor: "secondary" | "primary";
  title: string;
  description: string;
  image: string;
  promoCode: string;
  ctaLabel: string;
}

export interface KitchenArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  category: string;
  readTime: string;
  publishedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  quote: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  caption: string;
  tag: string;
}

export interface OrderItem {
  menuId: string;
  name: string;
  price: number;
  quantity: number;
  spiceLevel?: number;
  note?: string;
  image: string;
}

export type OrderStatus =
  | "menunggu"
  | "diproses"
  | "diantar"
  | "selesai"
  | "dibatalkan";

export interface Order {
  id: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  deliveryType: "delivery" | "pickup" | "dine-in";
  address: string;
  notes: string;
  promoCode?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  whatsappChannel: "cs1" | "cs2";
  createdAt: string;
}

export type InquiryType = "pertanyaan" | "katering" | "kerjasama";
export type InquiryStatus = "baru" | "dibalas" | "selesai";

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  type: InquiryType;
  pax?: number;
  eventDate?: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  favoriteMenu: string;
  comment: string;
  createdAt: string;
}

export interface StoreStats {
  menuVariants: number;
  maxSpiceLevel: number;
  halalPercent: number;
  happyCustomers: number;
}

export interface DatabaseSchema {
  menu: MenuItem[];
  promos: PromoBanner[];
  articles: KitchenArticle[];
  team: TeamMember[];
  gallery: GalleryPhoto[];
  orders: Order[];
  inquiries: Inquiry[];
  reviews: CustomerReview[];
  stats: StoreStats;
}
