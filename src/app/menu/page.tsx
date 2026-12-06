import type { Metadata } from "next";
import { getMenuItems } from "@/lib/db";
import MenuPageClient from "@/components/pages/MenuPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar Menu — Geprek-in Aja Pagelaran Ciomas",
  description:
    "Daftar menu lengkap Geprek-in Aja: Ayam Geprek Original, Sambal Korek, Sambal Ijo, Keju Mozarella, Paket Komplit, Lauk, dan Minuman Segar.",
};

export default async function MenuPage() {
  const menu = await getMenuItems();
  return <MenuPageClient initialMenu={menu} />;
}
