import { NextRequest, NextResponse } from "next/server";
import { deleteMenuItem, updateMenuItem } from "@/lib/db";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const updated = await updateMenuItem(id, {
      name: typeof body.name === "string" ? body.name : undefined,
      description:
        typeof body.description === "string" ? body.description : undefined,
      price: typeof body.price === "number" ? body.price : undefined,
      available:
        typeof body.available === "boolean" ? body.available : undefined,
      featured: typeof body.featured === "boolean" ? body.featured : undefined,
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Menu tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ item: updated });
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
  const deleted = await deleteMenuItem(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Menu tidak ditemukan." },
      { status: 404 }
    );
  }
  return NextResponse.json({ deleted: true, id });
}
