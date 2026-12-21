"use client";
import { parseManifest } from "./audio";
import { buildIndex } from "./tracks";
import { AUDIO_MANIFEST_URL, OPENING_TRACK } from "./config";
import { getState, play } from "./player";

/**
 * «اللي غايب (لقيتك فين)» — track 10 of «الروح للروح دايماً بتحن».
 * Starts on the first scroll or tap (browsers block audio before an
 * interaction), and only when the manifest actually holds the file: no file,
 * no playback, and the dock stays honest about it.
 */
export async function playOpening(): Promise<boolean> {
  if (getState().track) return false;
  try {
    const res = await fetch(AUDIO_MANIFEST_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return false;
    const manifest = parseManifest(await res.json());
    const opening = buildIndex(manifest.entries).find(
      (t) => t.albumNo === OPENING_TRACK.albumNo && t.no === OPENING_TRACK.no
    );
    if (!opening?.src) return false;
    play({
      id: opening.id,
      title: opening.title,
      album: opening.albumTitle,
      year: opening.year,
      src: opening.src,
    });
    return true;
  } catch {
    return false;
  }
}
