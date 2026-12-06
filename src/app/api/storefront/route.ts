import { NextResponse } from "next/server";
import { getStorefrontData } from "@/lib/db";

export async function GET() {
  const data = await getStorefrontData();
  return NextResponse.json(data);
}
