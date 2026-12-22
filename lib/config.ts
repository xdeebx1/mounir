/**
 * Audio hosting — the one place to change when the songs land.
 *
 * The audio files never live in the code repo. They live in the separate media
 * repo `xdeebx1/mounir-media`, served through a free CDN that reads straight
 * from the branch. Nothing here uses GitHub Releases.
 *
 * To switch host later: change AUDIO_BASE_URL only. Song paths come from the
 * manifest, so no component changes.
 */
const MEDIA_CDN = "https://cdn.jsdelivr.net/gh/xdeebx1/mounir-media";

/**
 * The songs are read from the media repo's `audio` ref, which is the ref that
 * actually holds the 330 files: main was left with only the films and the
 * manifest, so every song on it answered 404. The ref points at the last commit
 * that carried the audio (e2bca55c), and it can be moved to main the day the
 * files are back there — no component changes, one line here.
 */
export const AUDIO_BASE_URL =
  process.env.NEXT_PUBLIC_AUDIO_BASE_URL ?? `${MEDIA_CDN}@audio`;

/** The films never left main, so they keep reading from it. */
export const FILM_BASE_URL =
  process.env.NEXT_PUBLIC_FILM_BASE_URL ?? `${MEDIA_CDN}@main`;

/** Where the manifest that maps each song to its file lives. */
export const AUDIO_MANIFEST_URL = `${AUDIO_BASE_URL}/manifest.json`;

/** Public page of the media repo, for the sources screen. */
export const MEDIA_REPO_URL = "https://github.com/xdeebx1/mounir-media";

export const SITE = {
  repo: "https://github.com/xdeebx1/mounir",
  born: "١ أكتوبر ١٩٥٤",
  died: "٢١ ديسمبر ٢٠٢٦",
  years: "١٩٥٤ — ٢٠٢٦",
};

/**
 * The opening song: «اللي غايب (لقيتك فين)» from «الروح للروح دايماً بتحن» ٢٠١٧, track 10. It is the track
 * the player holds when the site opens, and it starts on the first scroll or
 * tap — browsers refuse audio before any interaction, so page load cannot.
 * Wired by id, not by URL: its file path comes from the manifest like every
 * other song.
 */
/** Track 10 of «الروح للروح دايماً بتحن» ٢٠١٧, by catalogue coordinates. */
export const OPENING_TRACK = { albumNo: 28, no: 10 };
