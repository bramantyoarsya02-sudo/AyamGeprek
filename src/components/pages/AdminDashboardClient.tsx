"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ClipboardList,
  UtensilsCrossed,
  MessageSquare,
  Star,
  Plus,
  RefreshCw,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Trash2,
} from "lucide-react";
import SplitText from "@/components/SplitText";
import CountUp from "@/components/CountUp";
import AnimatedContent from "@/components/AnimatedContent";
import { formatRupiah } from "@/lib/utils";
import type {
  CustomerReview,
  Inquiry,
  InquiryStatus,
  MenuCategory,
  MenuItem,
  Order,
  OrderStatus,
} from "@/lib/types";

interface AdminDashboardClientProps {
  initialOrders: Order[];
  initialMenu: MenuItem[];
  initialInquiries: Inquiry[];
  initialReviews: CustomerReview[];
}

const ORDER_STATUS_BADGE: Record<OrderStatus, string> = {
  menunggu: "bg-amber-100 text-amber-800",
  diproses: "bg-blue-100 text-blue-800",
  diantar: "bg-purple-100 text-purple-800",
  selesai: "bg-emerald-100 text-emerald-800",
  dibatalkan: "bg-red-100 text-red-800",
};

export default function AdminDashboardClient({
  initialOrders,
  initialMenu,
  initialInquiries,
  initialReviews,
}: AdminDashboardClientProps) {
  const [tab, setTab] = useState<"orders" | "menu" | "inquiries" | "reviews">(
    "orders"
  );
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [menu, setMenu] = useState<MenuItem[]>(initialMenu);
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [reviews, setReviews] = useState<CustomerReview[]>(initialReviews);
  const [refreshing, setRefreshing] = useState(false);

  // Add menu form state
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState<MenuCategory>("ayam-geprek");
  const [newDesc, setNewDesc] = useState("");
  const [addingMenu, setAddingMenu] = useState(false);

  const totalRevenue = orders
    .filter((o) => o.status !== "dibatalkan")
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "menunggu").length;
  const newInquiries = inquiries.filter((i) => i.status === "baru").length;

  const refreshAll = async () => {
    setRefreshing(true);
    try {
      const [oRes, mRes, iRes, rRes] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/menu"),
        fetch("/api/inquiries"),
        fetch("/api/reviews"),
      ]);
      const [oData, mData, iData, rData] = await Promise.all([
        oRes.json(),
        mRes.json(),
        iRes.json(),
        rRes.json(),
      ]);
      if (oData.orders) setOrders(oData.orders);
      if (mData.items) setMenu(mData.items);
      if (iData.inquiries) setInquiries(iData.inquiries);
      if (rData.reviews) setReviews(rData.reviews);
    } finally {
      setRefreshing(false);
    }
  };

  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    }
  };

  const toggleMenuAvailability = async (item: MenuItem) => {
    const nextAvail = !item.available;
    const res = await fetch(`/api/menu/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ available: nextAvail }),
    });
    if (res.ok) {
      setMenu((prev) =>
        prev.map((m) =>
          m.id === item.id ? { ...m, available: nextAvail } : m
        )
      );
    }
  };

  const handleAddMenu = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingMenu(true);
    try {
      const res = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          price: Number(newPrice),
          category: newCategory,
          description: newDesc,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setMenu((prev) => [...prev, data.item]);
        setNewName("");
        setNewPrice("");
        setNewDesc("");
      }
    } finally {
      setAddingMenu(false);
    }
  };

  const updateInquiryStatus = async (id: string, status: InquiryStatus) => {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status } : i))
      );
    }
  };

  const handleDeleteReview = async (id: string) => {
    const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-7 sm:py-10 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Dashboard Operasional · SQLite Database
          </span>
          <SplitText
            text="PANEL DAPUR GEPREK-IN AJA"
            tag="h1"
            splitType="words"
            effect="rise"
            mask
            trigger="load"
            delay={45}
            textAlign="left"
            className="type-headline-lg uppercase text-on-surface block"
          />
        </div>
        <button
          type="button"
          onClick={refreshAll}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-wider hover:bg-primary transition-colors cursor-pointer disabled:opacity-60"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
          />
          <span>Muat Ulang Data</span>
        </button>
      </div>

      {/* KPI Cards */}
      <AnimatedContent
        trigger="mount"
        distance={30}
        duration={1.0}
        ease="expo.out"
        stagger={0.09}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="p-5 rounded-lg bg-white border border-outline-variant">
          <p className="text-xs font-semibold uppercase text-on-surface-variant">
            Total Pesanan
          </p>
          <p className="type-headline-lg text-on-surface mt-1">
            <CountUp to={orders.length} easing="expo" duration={1.4} />
          </p>
        </div>
        <div className="p-5 rounded-lg bg-white border border-outline-variant">
          <p className="text-xs font-semibold uppercase text-on-surface-variant">
            Menunggu Diproses
          </p>
          <p className="type-headline-lg text-primary mt-1">
            <CountUp to={pendingOrders} easing="expo" duration={1.4} />
          </p>
        </div>
        <div className="p-5 rounded-lg bg-white border border-outline-variant">
          <p className="text-xs font-semibold uppercase text-on-surface-variant flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            Total Omzet
          </p>
          <p className="type-headline-md text-emerald-700 mt-1">
            <CountUp
              to={totalRevenue}
              prefix="Rp "
              separator="."
              easing="expo"
              duration={1.8}
            />
          </p>
        </div>
        <div className="p-5 rounded-lg bg-white border border-outline-variant">
          <p className="text-xs font-semibold uppercase text-on-surface-variant">
            Komentar &amp; Pesan Baru
          </p>
          <p className="type-headline-lg text-secondary mt-1">
            <CountUp
              to={reviews.length + newInquiries}
              easing="expo"
              duration={1.4}
            />
          </p>
        </div>
      </AnimatedContent>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 border-b border-outline-variant pb-3">
        {[
          {
            id: "orders",
            label: `Pesanan Masuk (${orders.length})`,
            icon: ClipboardList,
          },
          {
            id: "menu",
            label: `Kelola Menu (${menu.length})`,
            icon: UtensilsCrossed,
          },
          {
            id: "inquiries",
            label: `Pesan & Katering (${inquiries.length})`,
            icon: MessageSquare,
          },
          {
            id: "reviews",
            label: `Komentar & Ulasan (${reviews.length})`,
            icon: Star,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-[#141414] text-white"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Orders */}
      {tab === "orders" && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <p className="text-center py-12 text-on-surface-variant">
              Belum ada pesanan masuk.
            </p>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="p-5 rounded-lg bg-white border border-outline-variant space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="type-headline-sm text-primary">
                      {order.orderCode}
                    </span>
                    <span
                      className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase ${
                        ORDER_STATUS_BADGE[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="px-3 py-1.5 rounded-md bg-surface-container-low border border-outline-variant text-xs font-semibold uppercase"
                  >
                    <option value="menunggu">Menunggu</option>
                    <option value="diproses">Diproses</option>
                    <option value="diantar">Diantar</option>
                    <option value="selesai">Selesai</option>
                    <option value="dibatalkan">Dibatalkan</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="space-y-0.5 text-on-surface-variant">
                    <p>
                      <strong className="text-on-surface">Pemesan:</strong>{" "}
                      {order.customerName} ({order.customerPhone})
                    </p>
                    <p>
                      <strong className="text-on-surface">Pengantaran:</strong>{" "}
                      {order.deliveryType.toUpperCase()} — {order.address}
                    </p>
                    {order.notes && (
                      <p>
                        <strong className="text-on-surface">Catatan:</strong>{" "}
                        {order.notes}
                      </p>
                    )}
                  </div>
                  <div className="bg-surface-container-low rounded-md p-3 space-y-1">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-xs">
                        <span>
                          {it.name}
                          {it.spiceLevel ? ` (Lv.${it.spiceLevel})` : ""} ×
                          {it.quantity}
                        </span>
                        <span className="font-semibold">
                          {formatRupiah(it.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                    <div className="pt-1.5 border-t border-outline-variant flex justify-between font-bold text-primary">
                      <span>Total</span>
                      <span>{formatRupiah(order.total)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Menu Manager */}
      {tab === "menu" && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddMenu}
            className="p-5 rounded-lg bg-white border border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
          >
            <div>
              <label className="text-xs font-semibold text-on-surface-variant">
                Nama Menu Baru
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Cth: Geprek Sambal Matah"
                className="w-full mt-1 px-3 py-2 rounded-md bg-surface-container-low border border-outline-variant text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-on-surface-variant">
                Harga (Rp)
              </label>
              <input
                type="number"
                required
                min={1000}
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="18000"
                className="w-full mt-1 px-3 py-2 rounded-md bg-surface-container-low border border-outline-variant text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-on-surface-variant">
                Kategori
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as MenuCategory)}
                className="w-full mt-1 px-3 py-2 rounded-md bg-surface-container-low border border-outline-variant text-sm"
              >
                <option value="ayam-geprek">Rame-Rame / Ayam Geprek</option>
                <option value="paket-hemat">Paket Hemat</option>
                <option value="lauk-camilan">Sambal &amp; Pelengkap</option>
                <option value="minuman">Minuman</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-on-surface-variant">
                Deskripsi Singkat
              </label>
              <input
                type="text"
                required
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Sambal matah segar khas Bali..."
                className="w-full mt-1 px-3 py-2 rounded-md bg-surface-container-low border border-outline-variant text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={addingMenu}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-md bg-[#141414] text-white text-xs font-bold uppercase hover:bg-primary cursor-pointer disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              <span>{addingMenu ? "Menyimpan..." : "Tambah Menu"}</span>
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menu.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3.5 rounded-lg bg-white border border-outline-variant"
              >
                <div className="relative w-20 h-[60px] rounded-md overflow-hidden shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-on-surface truncate">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs text-primary font-bold tabular-nums">
                      {formatRupiah(item.price)}
                    </p>
                    {item.originalPrice && item.originalPrice > item.price && (
                      <span className="text-[11px] text-on-surface-variant/65 line-through tabular-nums">
                        {formatRupiah(item.originalPrice)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-on-surface-variant">
                    Terjual: {item.orderCount} porsi
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMenuAvailability(item)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                    item.available
                      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                      : "bg-red-100 text-red-800 hover:bg-red-200"
                  }`}
                >
                  {item.available ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Tersedia</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Habis</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Inquiries */}
      {tab === "inquiries" && (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="p-5 rounded-lg bg-white border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-primary text-xs font-bold uppercase">
                    {inq.type}
                  </span>
                  <span className="font-bold text-on-surface">{inq.name}</span>
                  <span className="text-xs text-on-surface-variant">
                    ({inq.phone})
                  </span>
                </div>
                {(inq.pax || inq.eventDate) && (
                  <p className="text-xs font-semibold text-primary">
                    {inq.pax ? `${inq.pax} Porsi` : ""}{" "}
                    {inq.eventDate ? `• Acara: ${inq.eventDate}` : ""}
                  </p>
                )}
                <p className="text-sm text-on-surface-variant">{inq.message}</p>
              </div>
              <select
                value={inq.status}
                onChange={(e) =>
                  updateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                }
                className="px-3 py-2 rounded-md bg-surface-container-low border border-outline-variant text-xs font-semibold uppercase shrink-0"
              >
                <option value="baru">Baru</option>
                <option value="dibalas">Sudah Dibalas</option>
                <option value="selesai">Selesai</option>
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: SQLite Reviews & Comments Moderation */}
      {tab === "reviews" && (
        <div className="space-y-3.5">
          {reviews.length === 0 ? (
            <p className="text-center py-12 text-on-surface-variant">
              Belum ada komentar pelanggan.
            </p>
          ) : (
            reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-lg bg-white border border-outline-variant flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm text-on-surface">
                      {rev.name}
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      · {rev.favoriteMenu}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-secondary-container">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-current"
                        />
                      ))}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteReview(rev.id)}
                  aria-label={`Hapus komentar ${rev.name}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-50 text-red-700 hover:bg-red-100 text-xs font-semibold cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
