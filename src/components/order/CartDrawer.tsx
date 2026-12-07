"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Flame,
  Tag,
  CheckCircle2,
  ExternalLink,
  Truck,
  Store,
  Utensils,
} from "lucide-react";
import { useCart } from "@/components/providers/CartContext";
import { formatRupiah } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/BrandIcons";
import type { Order } from "@/lib/types";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    promoCode,
    subtotal,
    totalItems,
    closeCart,
    setPromoCode,
    updateQuantity,
    updateSpiceLevel,
    removeItem,
    clearCart,
    showToast,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryType, setDeliveryType] = useState<
    "delivery" | "pickup" | "dine-in"
  >("delivery");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [whatsappChannel, setWhatsappChannel] = useState<"cs1" | "cs2">("cs1");
  const [promoInput, setPromoInput] = useState(promoCode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<{
    order: Order;
    whatsappUrl: string;
  } | null>(null);

  if (!isOpen) return null;

  const normalizedPromo = promoCode.trim().toUpperCase();
  const discount =
    normalizedPromo === "AKHIRPEKAN20" ? Math.round(subtotal * 0.2) : 0;
  const deliveryFee =
    deliveryType === "delivery"
      ? totalItems >= 2 || normalizedPromo === "GRATISONGKIR"
        ? 0
        : 6000
      : 0;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);

  const applyPromo = (code: string) => {
    const clean = code.trim().toUpperCase();
    setPromoInput(clean);
    setPromoCode(clean);
    if (clean === "AKHIRPEKAN20") {
      showToast("Promo Akhir Pekan Diskon 20% aktif!");
    } else if (clean === "GRATISONGKIR") {
      showToast("Promo Gratis Ongkir Ciomas aktif!");
    } else if (clean) {
      showToast(`Kode ${clean} diterapkan.`);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          deliveryType,
          address,
          notes,
          promoCode: normalizedPromo,
          whatsappChannel,
          items: items.map((item) => ({
            menuId: item.menuId,
            quantity: item.quantity,
            spiceLevel: item.spiceLevel,
            note: item.note,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal membuat pesanan.");
        return;
      }
      setCompletedOrder({ order: data.order, whatsappUrl: data.whatsappUrl });
      clearCart();
      setCustomerName("");
      setCustomerPhone("");
      setAddress("");
      setNotes("");
    } catch {
      setError("Koneksi gagal. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => {
          setCompletedOrder(null);
          closeCart();
        }}
      />

      <aside className="relative z-10 w-full max-w-[100vw] sm:max-w-md bg-surface h-[100dvh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-inverse-surface text-inverse-on-surface px-4 sm:px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-secondary-container" />
            <h2 className="type-headline-sm uppercase">
              Keranjang Pesanan {totalItems > 0 ? `(${totalItems})` : ""}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setCompletedOrder(null);
              closeCart();
            }}
            aria-label="Tutup Keranjang"
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
          {completedOrder ? (
            <div className="space-y-5 text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <span className="inline-block px-3 py-1 rounded-full bg-secondary-fixed text-primary type-label-sm uppercase">
                  Pesanan Tercatat di Dapur
                </span>
                <h3 className="type-headline-md uppercase text-on-surface">
                  {completedOrder.order.orderCode}
                </h3>
                <p className="type-body-md text-on-surface-variant">
                  Terima kasih,{" "}
                  <strong>{completedOrder.order.customerName}</strong>! Total
                  pesanan{" "}
                  <strong className="text-primary">
                    {formatRupiah(completedOrder.order.total)}
                  </strong>{" "}
                  sudah masuk ke sistem dapur kami.
                </p>
              </div>

              <div className="rounded-xl bg-surface-container-low p-4 text-left space-y-2 text-sm">
                {completedOrder.order.items.map((item, idx) => (
                  <div
                    key={`${item.menuId}-${idx}`}
                    className="flex justify-between gap-2"
                  >
                    <span>
                      {item.name}
                      {item.spiceLevel ? ` (Lv.${item.spiceLevel})` : ""} ×
                      {item.quantity}
                    </span>
                    <span className="font-semibold">
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-outline-variant/40 flex justify-between font-bold text-primary">
                  <span>Total Bayar</span>
                  <span>{formatRupiah(completedOrder.order.total)}</span>
                </div>
              </div>

              <a
                href={completedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white type-label-lg uppercase hover:bg-[#1ebe5d] transition-colors shadow-lg"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Kirim Konfirmasi ke WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setCompletedOrder(null);
                  closeCart();
                }}
                className="text-sm text-on-surface-variant hover:text-primary underline cursor-pointer"
              >
                Lanjut Jelajahi Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-surface-container mx-auto flex items-center justify-center text-on-surface-variant">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="type-headline-sm uppercase text-on-surface">
                  Keranjang Masih Kosong
                </h3>
                <p className="type-body-md text-on-surface-variant">
                  Pilih ayam geprek favoritmu dan atur level pedas sesuai
                  selera!
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary type-label-lg uppercase hover:bg-primary-container transition-colors cursor-pointer"
              >
                Lihat Menu
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3 p-3 rounded-xl bg-surface-container-lowest shadow-xs border border-outline-variant/30"
                  >
                    <div className="relative w-20 h-[60px] rounded-lg overflow-hidden shrink-0 bg-surface-container">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm text-on-surface leading-tight">
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Hapus ${item.name}`}
                          className="text-on-surface-variant/60 hover:text-primary cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.hasSpiceLevel && (
                        <div className="flex items-center gap-1 flex-wrap">
                          <Flame className="w-3.5 h-3.5 text-primary shrink-0" />
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => updateSpiceLevel(item.key, lvl)}
                              className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                                item.spiceLevel === lvl
                                  ? "bg-primary text-white"
                                  : "bg-surface-container text-on-surface-variant hover:bg-secondary-fixed"
                              }`}
                            >
                              L{lvl}
                            </button>
                          ))}
                        </div>
                      )}

                      {item.note && (
                        <p className="text-xs text-on-surface-variant italic truncate">
                          Catatan: {item.note}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <span className="font-bold text-sm text-primary">
                          {formatRupiah(item.price * item.quantity)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, -1)}
                            className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-bold w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, 1)}
                            className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Box */}
              <div className="p-3.5 rounded-xl bg-surface-container-low space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-on-surface-variant">
                  <Tag className="w-3.5 h-3.5 text-primary" />
                  <span>Kode Promo</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Contoh: AKHIRPEKAN20"
                    className="flex-1 px-3 py-2 rounded-lg bg-white border border-outline-variant/60 text-sm uppercase focus:outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => applyPromo(promoInput)}
                    className="px-4 py-2 rounded-lg bg-inverse-surface text-inverse-on-surface text-xs font-bold uppercase hover:bg-primary transition-colors cursor-pointer"
                  >
                    Pakai
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyPromo("AKHIRPEKAN20")}
                    className="px-2.5 py-1 rounded-full bg-secondary-fixed text-primary text-[11px] font-bold hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors cursor-pointer"
                  >
                    AKHIRPEKAN20 (-20%)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPromo("GRATISONGKIR")}
                    className="px-2.5 py-1 rounded-full bg-secondary-fixed text-primary text-[11px] font-bold hover:bg-secondary-container hover:text-on-secondary-fixed transition-colors cursor-pointer"
                  >
                    GRATISONGKIR
                  </button>
                </div>
              </div>

              {/* Price Summary */}
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40 space-y-2 text-sm">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal ({totalItems} item)</span>
                  <span>{formatRupiah(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Diskon ({normalizedPromo})</span>
                    <span>-{formatRupiah(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-on-surface-variant">
                  <span>Ongkir Area Ciomas</span>
                  <span
                    className={
                      deliveryFee === 0 ? "text-emerald-700 font-semibold" : ""
                    }
                  >
                    {deliveryFee === 0 ? "GRATIS" : formatRupiah(deliveryFee)}
                  </span>
                </div>
                {deliveryType === "delivery" &&
                  totalItems < 2 &&
                  deliveryFee > 0 && (
                    <p className="text-[11px] text-secondary font-medium">
                      Tip: Tambah 1 item lagi untuk Gratis Ongkir area Pagelaran
                      Ciomas!
                    </p>
                  )}
                <div className="pt-2 border-t border-outline-variant/40 flex justify-between font-bold text-base text-on-surface">
                  <span>Total Pembayaran</span>
                  <span className="text-primary">{formatRupiah(grandTotal)}</span>
                </div>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleCheckout} className="space-y-3.5">
                <h3 className="type-headline-sm uppercase text-on-surface">
                  Detail Pengiriman
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "delivery", label: "Delivery", icon: Truck },
                    { id: "pickup", label: "Ambil", icon: Store },
                    { id: "dine-in", label: "Dine-in", icon: Utensils },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setDeliveryType(
                            opt.id as "delivery" | "pickup" | "dine-in"
                          )
                        }
                        className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                          deliveryType === opt.id
                            ? "bg-primary text-white border-primary shadow-sm"
                            : "bg-white text-on-surface-variant border-outline-variant/50 hover:border-primary"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama Lengkap Anda *"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                />

                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Nomor WhatsApp (cth: 0812xxxx) *"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                />

                {deliveryType === "delivery" && (
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Alamat lengkap pengantaran di Pagelaran / Ciomas *"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                  />
                )}

                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Catatan tambahan (opsional, misal sambal dipisah)"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                />

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant">
                    Kirim Konfirmasi ke Admin WhatsApp:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["cs1", "cs2"] as const).map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setWhatsappChannel(ch)}
                        className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                          whatsappChannel === ch
                            ? "border-primary bg-secondary-fixed/60 text-primary"
                            : "border-outline-variant/50 bg-white text-on-surface-variant"
                        }`}
                      >
                        {SITE_CONFIG.whatsapp[ch].display}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-error font-semibold bg-error-container px-3 py-2 rounded-lg">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-full bg-primary text-on-primary type-label-lg uppercase tracking-wider hover:bg-primary-container transition-colors shadow-lg disabled:opacity-60 cursor-pointer"
                >
                  {submitting
                    ? "Memproses Pesanan..."
                    : `Buat Pesanan • ${formatRupiah(grandTotal)}`}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
