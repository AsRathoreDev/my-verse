import { MetadataRoute } from "next";
import { db } from "@/db";
import { verses } from "@/db/schema";
import { eq } from "drizzle-orm";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://myverse.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/explore`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/submit`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Dynamic verse routes
  const allVerses = await db
    .select({
      slug: verses.slug,
      updatedAt: verses.updatedAt,
    })
    .from(verses)
    .where(eq(verses.isPublished, true));

  const verseRoutes: MetadataRoute.Sitemap = allVerses.map((verse) => ({
    url: `${BASE_URL}/verse/${verse.slug}`,
    lastModified: verse.updatedAt ?? new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...verseRoutes];
}