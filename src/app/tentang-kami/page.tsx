import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import AboutPageClient from "@/components/pages/AboutPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tentang Kami — Geprek-in Aja Pagelaran Ciomas",
  description:
    "Kenali cerita dapur, keunggulan bahan 100% halal & segar, serta tim chef dan peracik sambal Geprek-in Aja Pagelaran Ciomas.",
};

export default async function AboutPage() {
  const db = await readDb();
  return (
    <AboutPageClient
      stats={db.stats}
      team={db.team}
      initialReviews={db.reviews}
    />
  );
}
