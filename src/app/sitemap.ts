import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PROJECTS } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/voice`, changeFrequency: "monthly", priority: 0.7 },
    ...PROJECTS.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
}
