import { NextRequest, NextResponse } from "next/server";
import { updateInquiryStatus } from "@/lib/db";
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

    const inquiry = await updateInquiryStatus(id, status);
    if (!inquiry) {
      return NextResponse.json(
        { error: "Pesan tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ inquiry });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui status pesan." },
      { status: 500 }
    );
  }
}
