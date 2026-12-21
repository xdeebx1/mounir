import { getManifest } from "@/lib/audio";
import { buildIndex } from "@/lib/tracks";

/** Every song on the site, as data: the search box reads this once, on first
 *  focus, instead of shipping 316 rows inside the page. */
export const dynamic = "force-static";

export async function GET() {
  const manifest = await getManifest();
  const rows = buildIndex(manifest.entries)
    .filter((t) => t.src)
    .map((t) => ({
      i: t.id,
      t: t.title,
      a: t.albumTitle,
      y: t.year,
      s: t.albumSlug,
      u: t.src,
    }));
  return Response.json({ count: rows.length, rows });
}
