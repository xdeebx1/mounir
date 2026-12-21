import { SONGS, SONGS_META } from "@/lib/content";
import { ar } from "@/lib/catalogue";
import { getManifest } from "@/lib/audio";
import { buildIndex, trackByTitle } from "@/lib/tracks";
import SongSearch, { type SongRow } from "@/components/SongSearch";
import Themes, { type ThemeRow } from "@/components/Themes";
import { THEMES } from "@/lib/themes";
import { singles } from "@/lib/singles";

/* The songs he knows first, then the rest of the curated list. Every row takes
   its album and its file from the catalogue, and the search box reads the whole
   library from /songs.json. */
const FAMOUS = ["يا حمام", "علي صوتك بالغنا", "الليلة يا سمرا", "حدوتة مصرية", "شبابيك", "لو بطلنا نحلم"];

export default async function Songs() {
  const manifest = await getManifest();
  const index = buildIndex(manifest.entries);

  // A row is only a row if it can play: every one of these takes its album, its
  // year and its file from the catalogue, and a title the archive has no file
  // for never reaches the page.
  const rows: SongRow[] = SONGS.flatMap((s) => {
    const hit = trackByTitle(index, s.title);
    if (!hit?.src) return [];
    return [
      {
        n: s.n,
        title: hit.title || s.title,
        album: hit.albumTitle,
        year: hit.year,
        href: `/album/${hit.albumSlug}`,
        src: hit.src,
      },
    ];
  });

  // themes: the ones the archive holds audio for, and no others
  const norm = (v: string) => v.replace(/[\u064B-\u0652\u0640]/g, "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
  const themeRows: ThemeRow[] = [
    ...singles(manifest.entries)
      .filter((s) => s.src && s.title.includes("تتر"))
      .map((s) => ({ key: norm(s.title), title: s.title, work: "حد أقصى", year: "٢٠٢٥", src: s.src as string })),
    ...THEMES.map((t) => {
      const hit = manifest.entries.find((e) => e.url && e.title && norm(e.title).includes(norm(t.title)));
      return hit ? { key: norm(t.title), title: t.title, work: t.work, year: t.year, note: t.note, src: hit.url as string } : null;
    }).filter((v): v is ThemeRow => Boolean(v)),
  ];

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
            <span className="count">{ar(rows.length)} أغنية</span>
          </div>
          <div className="rule" />
        </div>
        <p className="songs__hint">{SONGS_META.hint}</p>
        <SongSearch rows={ordered} />
        <Themes rows={themeRows} />
      </div>
    </section>
  );
}
