import { getStorefrontData } from "@/lib/db";
import HomePageClient from "@/components/pages/HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getStorefrontData();

  return (
    <HomePageClient
      promos={data.promos}
      featuredMenu={data.featuredMenu}
      allMenu={data.menu}
      articles={data.articles}
      gallery={data.gallery}
      stats={data.stats}
      initialReviews={data.reviews}
    />
  );
}
