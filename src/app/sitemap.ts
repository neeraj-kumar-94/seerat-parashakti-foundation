import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// One page for now; add new routes here as the site grows.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/opengraph-image.jpg`],
    },
  ];
}
