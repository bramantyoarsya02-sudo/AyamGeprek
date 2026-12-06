"use client";

import React from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { MenuItem } from "@/lib/types";
import { formatRupiah } from "@/lib/utils";
import { useCart } from "@/components/providers/CartContext";

interface MenuCardProps {
  item: MenuItem;
  variant?: "home" | "catalog";
}

export default function MenuCard({ item, variant = "home" }: MenuCardProps) {
  const { openMenuModal, addItem } = useCart();

  return (
    <article
      onClick={() => openMenuModal(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openMenuModal(item);
        }
      }}
      className="group flex flex-col cursor-pointer focus:outline-none"
    >
      {/* Borderless Flush Square Food Photography (exact clean editorial style) */}
      <div className="relative w-full aspect-square rounded-md overflow-hidden bg-surface-container-low mb-3.5">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
        />

        {/* Subtle Level Pill only on Catalog view */}
        {variant === "catalog" && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/92 backdrop-blur-xs text-[11px] font-medium text-on-surface shadow-2xs">
            {item.badge}
          </span>
        )}

        {/* Quiet Hover Quick-Add Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (item.hasSpiceLevel) {
              openMenuModal(item);
            } else {
              addItem(item, { quantity: 1 });
            }
          }}
          aria-label={`Tambah ${item.name} ke keranjang`}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#141414]/90 text-white shadow-md flex items-center justify-center opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-primary transition-all duration-300 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>

        {!item.available && (
          <div className="absolute inset-0 bg-black/55 flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-white text-on-surface text-[11px] font-semibold uppercase tracking-wider">
              Stok Habis
            </span>
          </div>
        )}
      </div>

      {/* Minimal Centered Editorial Text */}
      <div className="flex flex-col items-center text-center space-y-1 px-1">
        <h3 className="text-[15px] font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
          {item.name}
        </h3>

        {variant === "catalog" && (
          <p className="text-[13px] text-on-surface-variant line-clamp-2 max-w-[260px]">
            {item.description}
          </p>
        )}

        <div className="flex items-center justify-center gap-2 text-[13px] pt-0.5">
          <span className="font-semibold text-primary tabular-nums">
            {formatRupiah(item.price)}
          </span>
          {variant === "home" && (
            <>
              <span className="text-outline-variant">•</span>
              <span className="text-[12px] text-on-surface-variant">
                {item.badge}
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
