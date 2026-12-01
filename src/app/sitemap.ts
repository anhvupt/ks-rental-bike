import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/shop";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  return [
    {
      url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { vi: url, en: `${url}/en` } },
    },
    {
      url: `${url}/en`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { vi: url, en: `${url}/en` } },
    },
  ];
}
