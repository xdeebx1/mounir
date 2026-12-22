import { AUDIO_BASE_URL, AUDIO_MANIFEST_URL } from "./config";

/**
 * Audio is data, not markup.
 *
 * The files live in `xdeebx1/mounir-media` and are read through the CDN base in
 * `config.ts`. This module owns the one manifest shape the site reads, and
 * normalises whatever the archive hands us into it, so a new manifest is a URL
 * swap and never a code change.
 *
 * Accepted on the way in:
 *   { "songs":  [ { "id": "3-01", "file": "shababik/01.mp3", "bytes": 1 } ] }
 *   { "tracks": [ { "album_no": 3, "track_no": 1, "title": "…", "url": "https://…" } ] }
 *   { "tracks": [ { "album": "شبابيك", "track_no": 1, "title": "…", "file": "shababik/01.mp3" } ] }
 *   a bare array of any of the above.
 *
 * Out comes one normalised entry per track:
 *   { id?, albumNo?, albumTitle?, no?, title?, url }
 */
export type ManifestEntry = {
  /** our track id, when the manifest carries one */
  id?: string;
  albumNo?: number;
  albumTitle?: string;
  no?: number;
  title?: string;
  /** absolute URL, or a path relative to AUDIO_BASE_URL */
  url?: string;
  /** one file holds the whole album as a continuous recording */
  continuous?: boolean;
};

export type AudioManifest = { entries: ManifestEntry[] };

export const EMPTY_MANIFEST: AudioManifest = { entries: [] };

const num = (v: unknown): number | undefined => {
  const n = typeof v === "string" ? Number(v.replace(/[^\d]/g, "")) : Number(v);
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;

/** A manifest entry that points into the media repo, on any ref or host. */
const MEDIA_URL =
  /^https?:\/\/(?:cdn\.jsdelivr\.net\/gh\/xdeebx1\/mounir-media@[^/]+|raw\.githubusercontent\.com\/xdeebx1\/mounir-media\/[^/]+)\//i;

/**
 * Every song resolves against the audio base, whatever ref the manifest was
 * generated against. The manifest's own URLs say `@main`, and main no longer
 * holds the files; the path is the part that matters, so it is kept and the
 * ref is the one in config.
 */
export function resolveUrl(raw: string): string {
  const base = AUDIO_BASE_URL.replace(/\/$/, "");
  const hit = raw.match(MEDIA_URL);
  if (hit) return `${base}/${raw.slice(hit[0].length)}`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${base}/${raw.replace(/^\//, "")}`;
}

function normalise(row: Record<string, unknown>): ManifestEntry | null {
  const url = str(row.url) ?? str(row.src) ?? str(row.audio_url) ?? str(row.file);
  const id = str(row.id) ?? str(row.track_id);
  const albumNo = num(row.album_no ?? row.albumNo ?? row.album_number);
  const no = num(row.track_no ?? row.trackNo ?? row.track ?? row.no ?? row.position);
  const title = str(row.title_ar) ?? str(row.title) ?? str(row.name);
  const albumTitle = str(row.album_title) ?? str(row.album) ?? str(row.album_ar);
  const continuous = row.continuous_album === true || row.continuous === true;
  if (!id && !albumNo && !albumTitle && !title) return null;
  return {
    id,
    albumNo,
    albumTitle,
    no,
    title,
    url: url ? resolveUrl(url) : undefined,
    continuous: continuous || undefined,
  };
}

export function parseManifest(data: unknown): AudioManifest {
  const rows: unknown[] = Array.isArray(data)
    ? data
    : Array.isArray((data as { songs?: unknown[] })?.songs)
      ? (data as { songs: unknown[] }).songs
      : Array.isArray((data as { tracks?: unknown[] })?.tracks)
        ? (data as { tracks: unknown[] }).tracks
        : [];
  const entries: ManifestEntry[] = [];
  for (const row of rows) {
    if (row && typeof row === "object") {
      const e = normalise(row as Record<string, unknown>);
      if (e) entries.push(e);
    }
  }
  return { entries };
}

/** Read the manifest. Empty until the files land — never a thrown page. */
export async function getManifest(): Promise<AudioManifest> {
  try {
    const res = await fetch(AUDIO_MANIFEST_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return EMPTY_MANIFEST;
    return parseManifest(await res.json());
  } catch {
    return EMPTY_MANIFEST;
  }
}
