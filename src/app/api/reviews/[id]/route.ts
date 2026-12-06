import { NextRequest, NextResponse } from "next/server";
import { deleteReview } from "@/lib/db";

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const deleted = await deleteReview(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Komentar tidak ditemukan." },
      { status: 404 }
    );
  }
  return NextResponse.json({ deleted: true, id });
}
