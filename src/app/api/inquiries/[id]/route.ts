import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { InquiryStatus } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const status = body.status as InquiryStatus;

    if (!["baru", "dibalas", "selesai"].includes(status)) {
      return NextResponse.json(
        { error: "Status pesan tidak valid." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const inquiry = db.inquiries.find((i) => i.id === id);
    if (!inquiry) {
      return NextResponse.json(
        { error: "Pesan tidak ditemukan." },
        { status: 404 }
      );
    }

    inquiry.status = status;
    await writeDb(db);
    return NextResponse.json({ inquiry });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui status pesan." },
      { status: 500 }
    );
  }
}
