import type { Metadata } from "next";
import { getReviews, getStoreStats } from "@/lib/db";
import { TEAM_MEMBERS } from "@/lib/static-content";
import AboutPageClient from "@/components/pages/AboutPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tentang Kami — Geprek-in Aja Pagelaran Ciomas",
  description:
    "Kenali cerita dapur, keunggulan bahan 100% halal & segar, serta tim chef dan peracik sambal Geprek-in Aja Pagelaran Ciomas.",
};

export default async function AboutPage() {
  const [stats, reviews] = await Promise.all([getStoreStats(), getReviews()]);
  return (
    <AboutPageClient
      stats={stats}
      team={TEAM_MEMBERS}
      initialReviews={reviews}
    />
  );
}
