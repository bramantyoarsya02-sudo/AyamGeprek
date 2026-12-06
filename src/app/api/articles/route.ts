import { NextResponse } from "next/server";
import { KITCHEN_ARTICLES } from "@/lib/static-content";

export async function GET() {
  return NextResponse.json({
    articles: KITCHEN_ARTICLES,
    total: KITCHEN_ARTICLES.length,
  });
}
