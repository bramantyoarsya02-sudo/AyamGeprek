import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { OrderStatus } from "@/lib/types";

const VALID_STATUSES: OrderStatus[] = [
  "menunggu",
  "diproses",
  "diantar",
  "selesai",
  "dibatalkan",
];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const status = body.status as OrderStatus;

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Status pesanan tidak valid." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const order = db.orders.find((o) => o.id === id);
    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    order.status = status;
    await writeDb(db);
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengubah status pesanan." },
      { status: 500 }
    );
  }
}
