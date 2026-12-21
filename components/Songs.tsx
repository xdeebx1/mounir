import { SONGS, SONGS_META } from "@/lib/content";
import { getManifest } from "@/lib/audio";
import { buildIndex, trackByTitle } from "@/lib/tracks";
import SongSearch, { type SongRow } from "@/components/SongSearch";

/* The songs he knows first, then the rest of the curated list. Every row takes
   its album and its file from the catalogue, and the search box reads the whole
   library from /songs.json. */
const FAMOUS = ["يا حمام", "علي صوتك بالغنا", "الليلة يا سمرا", "حدوتة مصرية", "شبابيك", "لو بطلنا نحلم"];

export default async function Songs() {
  const manifest = await getManifest();
  const index = buildIndex(manifest.entries);

  const rows: SongRow[] = SONGS.map((s) => {
    const hit = trackByTitle(index, s.title);
    return {
      n: s.n,
      title: s.title,
      album: hit?.albumTitle ?? s.album,
      year: hit?.year ?? s.year,
      href: hit ? `/album/${hit.albumSlug}` : "/albums",
      src: hit?.src,
    };
  });

  const rank = (title: string) => {
    const i = FAMOUS.findIndex((f) => title.includes(f));
    return i === -1 ? FAMOUS.length + 1 : i;
  };
  const ordered = [...rows].sort((a, b) => rank(a.title) - rank(b.title));

  return (
    <section className="sec songs dz" id="songs">
      <div className="wrap">
        <div className="sec__head">
          <span className="eyebrow">{SONGS_META.eyebrow}</span>
          <div className="row">
            <h2 className="h2">{SONGS_META.title}</h2>
            <span className="count">{SONGS_META.count}</span>
          </div>
          <div className="rule" />
        </div>
        <p className="songs__hint">{SONGS_META.hint}</p>
        <SongSearch rows={ordered} />
      </div>
    </section>
  );
}
