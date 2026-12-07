import type { Metadata } from "next";
import { getMenuItems } from "@/lib/db";
import MenuPageClient from "@/components/pages/MenuPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar Menu — Geprek-in Aja Pagelaran Ciomas",
  description:
    "Daftar menu resmi Geprek-in Aja: Paket Geprek Jumbo, Paket Crispy Jumbo, Geprek Hemat Berdua & Bertiga, Paket Rame-Rame, Gangnam, Sambal Ijo, Nasi Putih, dan Teh Pucuk.",
};

export default async function MenuPage() {
  const menu = await getMenuItems();
  return <MenuPageClient initialMenu={menu} />;
}
