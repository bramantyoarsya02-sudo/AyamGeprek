import { NextRequest, NextResponse } from "next/server";
import { createReview, getReviews } from "@/lib/db";
import type { CustomerReview } from "@/lib/types";

export async function GET() {
  const reviews = await getReviews();
  const averageRating =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        )
      : 5.0;

  return NextResponse.json({
    reviews,
    averageRating,
    total: reviews.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const comment = String(body.comment ?? "").trim();
    const favoriteMenu = String(
      body.favoriteMenu ?? "Paket Geprek Jumbo (1 Ayam Jumbo)"
    ).trim();
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    if (!name || !comment) {
      return NextResponse.json(
        { error: "Nama dan komentar/ulasan wajib diisi." },
        { status: 400 }
      );
    }

    const review: CustomerReview = {
      id: `rev-${Date.now()}`,
      name: name.slice(0, 80),
      rating,
      favoriteMenu: favoriteMenu.slice(0, 80),
      comment: comment.slice(0, 600),
      createdAt: new Date().toISOString(),
    };

    await createReview(review);
    return NextResponse.json({ review }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan komentar ke database SQLite." },
      { status: 500 }
    );
  }
}
