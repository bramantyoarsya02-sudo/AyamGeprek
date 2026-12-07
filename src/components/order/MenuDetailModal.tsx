"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X, Flame, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/providers/CartContext";
import { formatRupiah } from "@/lib/utils";

const SPICE_LABELS: Record<number, string> = {
  1: "Pedas Santai",
  2: "Sedang Gurih",
  3: "Pedas Nampol",
  4: "Pedas Gahar",
  5: "Ekstra Pedas Juara",
};

export default function MenuDetailModal() {
  const { selectedMenuForModal, closeMenuModal, addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState(2);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (selectedMenuForModal) {
      setQuantity(1);
      setSpiceLevel(selectedMenuForModal.defaultSpiceLevel ?? 2);
      setNote("");
    }
  }, [selectedMenuForModal]);

  if (!selectedMenuForModal) return null;

  const item = selectedMenuForModal;
  const hasPromo =
    typeof item.originalPrice === "number" && item.originalPrice > item.price;
  const discountPercent = hasPromo
    ? Math.ceil(((item.originalPrice! - item.price) / item.originalPrice!) * 100)
    : null;

  const handleAdd = () => {
    addItem(item, {
      quantity,
      spiceLevel: item.hasSpiceLevel ? spiceLevel : undefined,
      note,
    });
    closeMenuModal();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        onClick={closeMenuModal}
      />

      <div className="relative z-10 w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40">
        <button
          type="button"
          onClick={closeMenuModal}
          aria-label="Tutup Detail Menu"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-inverse-surface/80 text-white flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full aspect-[4/3] max-h-[240px] sm:max-h-[290px] bg-surface-container">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-cover object-center"
          />
          <span className="absolute bottom-3 left-3.5 px-3 py-1 rounded-full bg-white/92 backdrop-blur-xs text-primary type-label-sm uppercase shadow">
            {item.badge}
          </span>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h3 className="type-headline-md uppercase text-on-surface leading-tight">
                {item.name}
              </h3>
              <div className="flex flex-col items-end shrink-0">
                <span className="type-title-lg text-primary whitespace-nowrap tabular-nums">
                  {formatRupiah(item.price)}
                </span>
                {hasPromo && (
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs text-on-surface-variant/70 line-through tabular-nums">
                      {formatRupiah(item.originalPrice!)}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold leading-none tabular-nums">
                      -{discountPercent}%
                    </span>
                  </div>
                )}
              </div>
            </div>
            <p className="type-body-md text-on-surface-variant mt-1.5">
              {item.description}
            </p>
          </div>

          {item.hasSpiceLevel && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <label className="type-label-lg text-on-surface flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-primary" />
                  <span>Pilih Level Pedas</span>
                </label>
                <span className="text-xs font-bold text-primary">
                  Level {spiceLevel} — {SPICE_LABELS[spiceLevel]}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSpiceLevel(lvl)}
                    className={`py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                      spiceLevel === lvl
                        ? "bg-primary text-white shadow-md scale-[1.03]"
                        : "bg-surface-container text-on-surface-variant hover:bg-secondary-fixed"
                    }`}
                  >
                    Lv {lvl}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-on-surface-variant">
              Catatan (Opsional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Misal: sambal dipisah, dada/paha, tambah kemangi..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 pt-1">
            <div className="flex items-center gap-2.5 sm:gap-3 px-2.5 sm:px-3 py-2 rounded-full bg-surface-container shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-bold w-5 sm:w-6 text-center text-sm sm:text-base">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 sm:px-5 rounded-full bg-primary text-on-primary text-xs sm:text-[13px] font-semibold tracking-wider uppercase hover:bg-primary-container transition-colors shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="truncate">
                Tambah • {formatRupiah(item.price * quantity)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
