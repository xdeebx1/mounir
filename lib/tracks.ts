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
};

export const trackId = (albumNo: number, no: number): string =>
  `${albumNo}-${String(no).padStart(2, "0")}`;

const norm = (s: string): string =>
  s
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]/gu, "")
    .toLowerCase();

function matchFor(album: CatalogueAlbum, no: number, title: string, entries: ManifestEntry[]) {
  const id = trackId(album.n, no);
  return (
    entries.find((e) => e.id === id) ??
    entries.find((e) => e.albumNo === album.n && e.no === no) ??
    entries.find(
      (e) => e.no === no && e.albumTitle && norm(e.albumTitle) === norm(album.title)
    ) ??
    entries.find(
      (e) => !e.albumNo && !e.albumTitle && e.title && norm(e.title) === norm(title)
    )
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
