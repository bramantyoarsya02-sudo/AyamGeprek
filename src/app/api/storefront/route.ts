import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export async function GET() {
  const db = await readDb();
  const featuredMenu = db.menu
    .filter((m) => m.featured && m.available)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

  return NextResponse.json({
    stats: db.stats,
    promos: db.promos,
    featuredMenu,
    articles: db.articles,
    team: db.team,
    gallery: db.gallery,
    reviews: db.reviews,
  });
}
