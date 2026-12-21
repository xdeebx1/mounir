import type { Metadata } from "next";
import { SITE, SITE_URL } from "@/lib/seo";

/** Page head: a title, its own description, its own canonical URL. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL.replace(/\/$/, "")}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "ar_EG",
      title: `${title} — ${SITE.personAr}`,
      description,
      url,
      siteName: SITE.nameAr,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.shareAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE.personAr}`,
      description,
      images: ["/og.jpg"],
    },
  };
}
