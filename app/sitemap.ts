import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "./siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-09-16T00:00:00+09:00");

  return [
    {
      url: SITE_ORIGIN,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_ORIGIN}/guide`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
