import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { CustomerReview } from "@/lib/types";

export async function GET() {
  const db = await readDb();
  const reviews = [...db.reviews].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const avgRating =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        )
      : 5.0;

  return NextResponse.json({
    reviews,
    averageRating: avgRating,
    total: reviews.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const comment = String(body.comment ?? "").trim();
    const favoriteMenu = String(body.favoriteMenu ?? "Ayam Geprek Original").trim();
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    if (!name || !comment) {
      return NextResponse.json(
        { error: "Nama dan ulasan wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const review: CustomerReview = {
      id: `rev-${Date.now()}`,
      name,
      rating,
      favoriteMenu,
      comment,
      createdAt: new Date().toISOString(),
    };

    db.reviews.unshift(review);
    await writeDb(db);

    return NextResponse.json({ review }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan ulasan." },
      { status: 500 }
    );
  }
}
