import { SONGS, SONGS_META } from "@/lib/content";
import { getManifest } from "@/lib/audio";
import { buildIndex, trackByTitle } from "@/lib/tracks";
import SongsList, { type SongRow } from "@/components/SongsList";

/* The design side's songs section. Two things are ours and both come from the
   catalogue, not from the copy: each row links to the album page it actually
   lives on, and each row plays its own file when the manifest has one. */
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
        <SongsList rows={rows} />
      </div>
    </section>
  );
}
