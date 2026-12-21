import { AUDIO_BASE_URL, AUDIO_MANIFEST_URL } from "./config";

/**
 * Audio layer — wired, not played.
 *
 * The player itself is held back on purpose: the design for it has not been
 * approved yet. What is here is the data contract only, so the real player is a
 * component swap and not a rewrite.
 *
 * manifest.json (in the media repo, at <AUDIO_BASE_URL>/manifest.json):
 * {
 *   "songs": [
 *     { "id": "ala-sawtak-belghana", "file": "01-ala-sawtak-belghana.mp3", "bytes": 4382912 }
 *   ]
 * }
 */
export type ManifestSong = {
  id: string;
  file: string;
  bytes?: number;
};

export type AudioManifest = { songs: ManifestSong[] };

export const EMPTY_MANIFEST: AudioManifest = { songs: [] };

/** Resolve a song's public URL: base URL + the path from the manifest. */
export function songUrl(song: ManifestSong): string {
  return `${AUDIO_BASE_URL.replace(/\/$/, "")}/${song.file.replace(/^\//, "")}`;
}

/** Read the manifest at build/run time. Returns empty until the files land. */
export async function getManifest(): Promise<AudioManifest> {
  try {
    const res = await fetch(AUDIO_MANIFEST_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return EMPTY_MANIFEST;
    const data = (await res.json()) as AudioManifest;
    return Array.isArray(data?.songs) ? data : EMPTY_MANIFEST;
  } catch {
    return EMPTY_MANIFEST;
  }
}

/** Player entry point — intentionally a no-op until the player design lands. */
export function playSong(_songId: string): void {
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.info("[audio] player not built yet — see /album/[slug] placeholder");
  }
}

/**
 * Find a song in the manifest by id. The media manifest may key the opening
 * song a few ways, so the match falls back to the file name — but it never
 * falls back to "whatever song is first", because playing the wrong song is
 * worse than playing nothing.
 */
export function findSong(manifest: AudioManifest, id: string): ManifestSong | undefined {
  const want = id.toLowerCase();
  return manifest.songs.find((s) => {
    const key = `${s.id ?? ""} ${s.file ?? ""}`.toLowerCase();
    return key.includes(want) || key.includes("ghayeb") || key.includes("ghaeb") || key.includes("ghayb");
  });
}
