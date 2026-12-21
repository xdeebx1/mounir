import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { NAV_LINKS } from "@/lib/nav";
import { ALBUMS } from "@/lib/catalogue";
import { WORKS } from "@/lib/stage";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = SITE_URL.replace(/\/$/, "");
  return [
    { url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...NAV_LINKS.map((n) => ({
      url: `${url}${n.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${url}/sources`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    },
    ...ALBUMS.map((a) => ({
      url: `${url}/album/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...WORKS.map((w) => ({
      url: `${url}/stage/${w.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
