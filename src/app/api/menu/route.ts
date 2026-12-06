import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { MenuCategory, MenuItem } from "@/lib/types";

export async function GET(request: NextRequest) {
  const db = await readDb();
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const query = searchParams.get("q")?.trim().toLowerCase();

  let items = [...db.menu];

  if (category && category !== "semua") {
    items = items.filter((item) => item.category === category);
  }

  if (featured === "true") {
    items = items
      .filter((item) => item.featured)
      .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
  }

  if (query) {
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.badge.toLowerCase().includes(query)
    );
  }

  return NextResponse.json({
    items,
    total: items.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const description = String(body.description ?? "").trim();
    const price = Number(body.price);
    const category = body.category as MenuCategory;

    if (!name || !description || !Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "Nama, deskripsi, dan harga menu wajib diisi dengan benar." },
        { status: 400 }
      );
    }

    const validCategories: MenuCategory[] = [
      "ayam-geprek",
      "paket-hemat",
      "lauk-camilan",
      "minuman",
    ];
    if (!validCategories.includes(category)) {
      return NextResponse.json(
        { error: "Kategori menu tidak valid." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const newItem: MenuItem = {
      id: `menu-${Date.now()}`,
      slug,
      name,
      description,
      price: Math.round(price),
      category,
      badge: String(body.badge ?? (category === "minuman" ? "Segar" : "Level 1 – 5")),
      badgeTone: category === "minuman" ? "fresh" : "spice",
      image: String(body.image || "/images/menu/original.jpg"),
      hasSpiceLevel: body.hasSpiceLevel ?? category !== "minuman",
      defaultSpiceLevel: category === "minuman" ? undefined : 2,
      featured: Boolean(body.featured),
      available: true,
      orderCount: 0,
    };

    db.menu.push(newItem);
    await writeDb(db);

    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan menu baru." },
      { status: 500 }
    );
  }
}
