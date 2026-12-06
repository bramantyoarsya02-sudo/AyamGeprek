import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { buildWhatsAppUrl } from "@/lib/site-config";
import type { Order, OrderItem } from "@/lib/types";
import { formatRupiah } from "@/lib/utils";

export async function GET() {
  const db = await readDb();
  const orders = [...db.orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const totalRevenue = orders
    .filter((o) => o.status !== "dibatalkan")
    .reduce((sum, o) => sum + o.total, 0);

  return NextResponse.json({
    orders,
    summary: {
      totalOrders: orders.length,
      pendingOrders: orders.filter((o) => o.status === "menunggu").length,
      totalRevenue,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const customerName = String(body.customerName ?? "").trim();
    const customerPhone = String(body.customerPhone ?? "").trim();
    const deliveryType = (body.deliveryType ?? "delivery") as Order["deliveryType"];
    const address = String(body.address ?? "").trim();
    const notes = String(body.notes ?? "").trim();
    const promoCode = String(body.promoCode ?? "").trim().toUpperCase();
    const whatsappChannel = body.whatsappChannel === "cs2" ? "cs2" : "cs1";
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !customerPhone) {
      return NextResponse.json(
        { error: "Nama dan nomor WhatsApp pemesan wajib diisi." },
        { status: 400 }
      );
    }

    if (deliveryType === "delivery" && !address) {
      return NextResponse.json(
        { error: "Alamat pengantaran wajib diisi untuk pesanan delivery." },
        { status: 400 }
      );
    }

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Keranjang pesanan masih kosong." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const validatedItems: OrderItem[] = [];

    for (const raw of rawItems) {
      const menu = db.menu.find((m) => m.id === raw.menuId);
      const qty = Number(raw.quantity);
      if (!menu || !menu.available || !Number.isInteger(qty) || qty < 1) {
        continue;
      }
      const spiceLevel = menu.hasSpiceLevel
        ? Math.min(5, Math.max(1, Number(raw.spiceLevel) || menu.defaultSpiceLevel || 2))
        : undefined;

      validatedItems.push({
        menuId: menu.id,
        name: menu.name,
        price: menu.price,
        quantity: qty,
        spiceLevel,
        note: typeof raw.note === "string" ? raw.note.trim().slice(0, 120) : undefined,
        image: menu.image,
      });

      menu.orderCount += qty;
    }

    if (validatedItems.length === 0) {
      return NextResponse.json(
        { error: "Tidak ada item menu valid yang tersedia." },
        { status: 400 }
      );
    }

    const subtotal = validatedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const totalPortions = validatedItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    let deliveryFee = 0;
    if (deliveryType === "delivery") {
      // Gratis ongkir area Pagelaran Ciomas min 2 porsi atau pakai kode GRATISONGKIR
      deliveryFee =
        totalPortions >= 2 || promoCode === "GRATISONGKIR" ? 0 : 6000;
    }

    let discount = 0;
    if (promoCode === "AKHIRPEKAN20") {
      discount = Math.round(subtotal * 0.2);
    }

    const total = Math.max(0, subtotal - discount + deliveryFee);
    const seq = String(db.orders.length + 1).padStart(3, "0");
    const orderCode = `GPK-2026-${seq}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderCode,
      customerName,
      customerPhone,
      deliveryType,
      address:
        deliveryType === "delivery"
          ? address
          : deliveryType === "pickup"
          ? "Ambil di Outlet Pagelaran Ciomas"
          : "Makan di Tempat (Dine-in)",
      notes,
      promoCode: promoCode || undefined,
      items: validatedItems,
      subtotal,
      deliveryFee,
      discount,
      total,
      status: "menunggu",
      whatsappChannel,
      createdAt: new Date().toISOString(),
    };

    db.orders.unshift(newOrder);
    db.stats.happyCustomers += 1;
    await writeDb(db);

    const itemLines = validatedItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name}${item.spiceLevel ? ` (Level ${item.spiceLevel})` : ""} x${item.quantity} = ${formatRupiah(item.price * item.quantity)}${item.note ? `\n   Catatan: ${item.note}` : ""}`
      )
      .join("\n");

    const waText = [
      `Halo *Geprek-in Aja Pagelaran Ciomas*!`,
      `Saya baru saja membuat pesanan melalui website:`,
      ``,
      `*Kode Pesanan:* ${orderCode}`,
      `*Nama:* ${customerName}`,
      `*No. WA:* ${customerPhone}`,
      `*Tipe:* ${deliveryType === "delivery" ? "Delivery" : deliveryType === "pickup" ? "Ambil di Outlet" : "Makan di Tempat"}`,
      `*Alamat:* ${newOrder.address}`,
      ``,
      `*Daftar Pesanan:*`,
      itemLines,
      ``,
      `Subtotal: ${formatRupiah(subtotal)}`,
      discount > 0 ? `Diskon (${promoCode}): -${formatRupiah(discount)}` : null,
      `Ongkir: ${deliveryFee === 0 ? "GRATIS" : formatRupiah(deliveryFee)}`,
      `*Total Bayar: ${formatRupiah(total)}*`,
      notes ? `\nCatatan Tambahan: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        order: newOrder,
        whatsappUrl: buildWhatsAppUrl(waText, whatsappChannel),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses pesanan." },
      { status: 500 }
    );
  }
}
