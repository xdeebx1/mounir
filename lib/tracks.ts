import { ALBUMS, type CatalogueAlbum } from "./catalogue";
import type { ManifestEntry } from "./audio";

/**
 * The track index: every track of every album, in catalogue order, with its
 * audio URL where the manifest has one. Album pages, the vinyl player and the
 * opening song all read from here, so titles, numbers and order can never
 * drift apart from the discography.
 */
export type TrackEntry = {
  /** stable id, `{album number}-{track number}` — e.g. "3-01" */
  id: string;
  albumNo: number;
  albumSlug: string;
  albumTitle: string;
  year: string;
  no: number;
  title: string;
  /** absolute audio URL from the manifest, when the file exists */
  src?: string;
  /** the album ships as one continuous recording under this file */
  continuous?: boolean;
};

export const trackId = (albumNo: number, no: number): string =>
  `${albumNo}-${String(no).padStart(2, "0")}`;

/** Manifest spellings that are not a spelling of the catalogue title. */
const ALIASES: Record<string, string[]> = {
  "قلب الحياة": ["سر الحياة"],
  "يا لا للي": ["اه يا لالي", "آه يا لالي", "يا لا لالى"],
  "سيه سيه": ["سيا سيا"],
};

const norm = (s: string): string =>
  s
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]/gu, "")
    .toLowerCase();

const aliasOf = (catalogueTitle: string, manifestTitle: string): boolean =>
  (ALIASES[catalogueTitle] ?? []).some((a) => norm(a) === norm(manifestTitle));

/** Manifest album names → catalogue album number, matched on either title. */
const ALBUM_NO = new Map<string, number>();
for (const a of ALBUMS) {
  ALBUM_NO.set(norm(a.title), a.n);
  ALBUM_NO.set(norm(a.fullTitle), a.n);
}

const albumNoOf = (e: ManifestEntry): number | undefined =>
  e.albumNo ?? (e.albumTitle ? ALBUM_NO.get(norm(e.albumTitle)) : undefined);

function matchFor(album: CatalogueAlbum, no: number, title: string, entries: ManifestEntry[]) {
  const id = trackId(album.n, no);
  return (
    entries.find((e) => e.id === id) ??
    entries.find((e) => albumNoOf(e) === album.n && e.no === no) ??
    entries.find((e) => e.no === no && e.albumTitle && norm(e.albumTitle) === norm(album.title)) ??
    entries.find(
      (e) =>
        e.no === no &&
        e.title &&
        (norm(e.title) === norm(title) || aliasOf(title, e.title))
    ) ??
    entries.find((e) => e.title && norm(e.title) === norm(title)) ??
    entries.find((e) => e.title && aliasOf(title, e.title)) ??
    // a continuous album file may carry no track number at all
    entries.find((e) => e.continuous && albumNoOf(e) === album.n)
  );
}

export function buildIndex(entries: ManifestEntry[]): TrackEntry[] {
  const out: TrackEntry[] = [];
  for (const album of ALBUMS) {
    for (const t of album.tracks) {
      const hit = matchFor(album, t.no, t.title, entries);
      out.push({
        id: trackId(album.n, t.no),
        albumNo: album.n,
        albumSlug: album.slug,
        albumTitle: album.title,
        year: album.year,
        no: t.no,
        title: t.title,
        src: hit?.url,
        continuous: hit?.continuous || undefined,
      });
    }
  }
  return out;
}

export const indexById = (index: TrackEntry[]): Map<string, TrackEntry> =>
  new Map(index.map((t) => [t.id, t]));

/** The album's tracks in album order, with whatever audio the manifest holds. */
export function albumTracks(album: CatalogueAlbum, entries: ManifestEntry[]): TrackEntry[] {
  return buildIndex(entries).filter((t) => t.albumNo === album.n);
}

/** A title with its parenthetical dropped: «اللي غايب (لقيتك فين)» → «اللي غايب». */
const baseNorm = (s: string): string => norm(s.replace(/\([^)]*\)|\[[^\]]*\]/g, ""));

/**
 * The catalogue entry for a song named only by its title — the «أشهر أغانيه»
 * list names songs, not albums. A match that actually has a file wins, so the
 * row can play; the album slug it carries is the one its album page lives at.
 */
export function trackByTitle(index: TrackEntry[], title: string): TrackEntry | undefined {
  const exact = index.filter((t) => norm(t.title) === norm(title));
  const loose = exact.length ? exact : index.filter((t) => baseNorm(t.title) === baseNorm(title));
  const alias = loose.length ? loose : index.filter((t) => aliasOf(title, t.title));
  return alias.find((t) => t.src) ?? alias[0];
}
