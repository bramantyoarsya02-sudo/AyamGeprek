import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { buildWhatsAppUrl } from "@/lib/site-config";
import type { Inquiry, InquiryType } from "@/lib/types";

export async function GET() {
  const db = await readDb();
  const inquiries = [...db.inquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return NextResponse.json({ inquiries, total: inquiries.length });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const type = (["pertanyaan", "katering", "kerjasama"].includes(body.type)
      ? body.type
      : "pertanyaan") as InquiryType;
    const pax = body.pax ? Number(body.pax) : undefined;
    const eventDate = body.eventDate ? String(body.eventDate).trim() : undefined;

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Nama, nomor WhatsApp, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const inquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      name,
      phone,
      type,
      pax: pax && Number.isFinite(pax) ? pax : undefined,
      eventDate: eventDate || undefined,
      message,
      status: "baru",
      createdAt: new Date().toISOString(),
    };

    db.inquiries.unshift(inquiry);
    await writeDb(db);

    const waText = [
      `Halo *Geprek-in Aja Pagelaran Ciomas*!`,
      `Tipe: *${type.toUpperCase()}*`,
      `Nama: ${name}`,
      `No. WA: ${phone}`,
      pax ? `Perkiraan Porsi: ${pax} porsi` : null,
      eventDate ? `Tanggal Acara: ${eventDate}` : null,
      `Pesan: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        inquiry,
        whatsappUrl: buildWhatsAppUrl(waText, "cs1"),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal mengirim pesan." },
      { status: 500 }
    );
  }
}
