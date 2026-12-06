import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const db = await readDb();
    const idx = db.menu.findIndex((m) => m.id === id);

    if (idx === -1) {
      return NextResponse.json(
        { error: "Menu tidak ditemukan." },
        { status: 404 }
      );
    }

    const current = db.menu[idx];
    db.menu[idx] = {
      ...current,
      name: typeof body.name === "string" && body.name.trim() ? body.name.trim() : current.name,
      description:
        typeof body.description === "string" && body.description.trim()
          ? body.description.trim()
          : current.description,
      price:
        typeof body.price === "number" && body.price > 0
          ? Math.round(body.price)
          : current.price,
      available:
        typeof body.available === "boolean" ? body.available : current.available,
      featured:
        typeof body.featured === "boolean" ? body.featured : current.featured,
    };

    await writeDb(db);
    return NextResponse.json({ item: db.menu[idx] });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui menu." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = await readDb();
  const nextMenu = db.menu.filter((m) => m.id !== id);
  if (nextMenu.length === db.menu.length) {
    return NextResponse.json(
      { error: "Menu tidak ditemukan." },
      { status: 404 }
    );
  }
  db.menu = nextMenu;
  await writeDb(db);
  return NextResponse.json({ deleted: true, id });
}
