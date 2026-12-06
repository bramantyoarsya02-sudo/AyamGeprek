"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { MenuItem } from "@/lib/types";

export interface CartItem {
  key: string;
  menuId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  hasSpiceLevel: boolean;
  spiceLevel?: number;
  note?: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  promoCode: string;
  selectedMenuForModal: MenuItem | null;
  toast: string | null;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  setPromoCode: (code: string) => void;
  openMenuModal: (item: MenuItem) => void;
  closeMenuModal: () => void;
  addItem: (
    item: MenuItem,
    options?: { quantity?: number; spiceLevel?: number; note?: string }
  ) => void;
  updateQuantity: (key: string, delta: number) => void;
  updateSpiceLevel: (key: string, level: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "geprekin_aja_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [selectedMenuForModal, setSelectedMenuForModal] =
    useState<MenuItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore invalid storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore quota error
    }
  }, [items, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const addItem = useCallback(
    (
      item: MenuItem,
      options?: { quantity?: number; spiceLevel?: number; note?: string }
    ) => {
      const qty = Math.max(1, options?.quantity ?? 1);
      const spice = item.hasSpiceLevel
        ? options?.spiceLevel ?? item.defaultSpiceLevel ?? 2
        : undefined;
      const note = options?.note?.trim() || "";
      const key = `${item.id}::lvl-${spice ?? "none"}::${note}`;

      setItems((prev) => {
        const idx = prev.findIndex((i) => i.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [
          ...prev,
          {
            key,
            menuId: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: qty,
            hasSpiceLevel: item.hasSpiceLevel,
            spiceLevel: spice,
            note: note || undefined,
          },
        ];
      });

      showToast(
        `${item.name}${spice ? ` (Level ${spice})` : ""} masuk keranjang!`
      );
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const updateSpiceLevel = useCallback((key: string, level: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, spiceLevel: level } : item
      )
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode("");
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      promoCode,
      selectedMenuForModal,
      toast,
      totalItems,
      subtotal,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      setPromoCode,
      openMenuModal: (item) => setSelectedMenuForModal(item),
      closeMenuModal: () => setSelectedMenuForModal(null),
      addItem,
      updateQuantity,
      updateSpiceLevel,
      removeItem,
      clearCart,
      showToast,
    }),
    [
      items,
      isOpen,
      promoCode,
      selectedMenuForModal,
      toast,
      totalItems,
      subtotal,
      addItem,
      updateQuantity,
      updateSpiceLevel,
      removeItem,
      clearCart,
      showToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
