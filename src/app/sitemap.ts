import type { MetadataRoute } from "next";
import { apps } from "./apps-data";
import { slugify } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

  const appUrls = apps.map((app) => ({
    url: `${siteUrl}/apps/${slugify(app.name)}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const staticUrls = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 1.0,
    }
  ]

  return [...staticUrls, ...appUrls];
}
