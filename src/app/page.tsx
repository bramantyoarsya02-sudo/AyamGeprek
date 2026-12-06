import { readDb } from "@/lib/db";
import HomePageClient from "@/components/pages/HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDb();
  const featuredMenu = db.menu
    .filter((item) => item.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

  return (
    <HomePageClient
      promos={db.promos}
      featuredMenu={featuredMenu}
      allMenu={db.menu}
      articles={db.articles}
      gallery={db.gallery}
      stats={db.stats}
    />
  );
}
