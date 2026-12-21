import type { ManifestEntry } from "./audio";

/**
 * The 2025–2026 singles. They are not on any album, so they get their own list
 * on the albums index. Spellings are the corrected ones; the manifest spelling
 * is only used to find the file.
 */
const FIX: Record<string, string> = {
  "رمضانا معاك": "رمضاننا معاك",
  "الزوع العالي": "الذوق العالي",
  "حراس الحياة فلسطيني (مع فنانين)": "حراس الحياة / فلسطيني (مع فنانين)",
};

/** Event recording, not the studio single — it plays, and it says what it is. */
const EVENT = "حراس الحياة / فلسطيني (مع فنانين)";
const EVENT_NOTE = "تسجيل احتفالية «مصر وطن السلام» ٢٠٢٥ — مش نسخة الاستوديو";

/**
 * Covers, by corrected title. «رمضاننا معاك» has no artwork yet, so it falls
 * back to the neutral placeholder in the list rather than borrowing anything.
 */
const COVERS: Record<string, string> = {
  "سيكر": "/img/singles/sekr.jpg",
  "يسألوا عنك": "/img/singles/yesaalo-3ank.jpg",
  "حراس الحياة / فلسطيني (مع فنانين)": "/img/singles/harres-el-hayah.jpg",
  "الذوق العالي": "/img/singles/el-zoua-el-aaly.jpg",
};

/** Documented singles with no recording at all. */
const SILENT = ["سيكر", "يسألوا عنك", "الذوق العالي"];

export type Single = {
  title: string;
  year: string;
  src?: string;
  cover?: string;
  note?: string;
  plays: boolean;
};

const norm = (s: string) => s.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();

export function singles(entries: ManifestEntry[]): Single[] {
  const rows = entries
    .filter((e) => e.albumTitle && norm(e.albumTitle).includes("سنغلات"))
    .sort((a, b) => (a.no ?? 0) - (b.no ?? 0))
    .map<Single>((e) => {
      const title = FIX[e.title ?? ""] ?? e.title ?? "";
      return {
        title,
        year: "٢٠٢٥ — ٢٠٢٦",
        src: e.url,
        cover: COVERS[title],
        note: title === EVENT ? EVENT_NOTE : undefined,
        plays: Boolean(e.url),
      };
    });

  for (const t of SILENT) {
    if (!rows.some((r) => norm(r.title).includes(norm(t)))) {
      rows.push({ title: t, year: "٢٠٢٥ — ٢٠٢٦", cover: COVERS[t], plays: false });
    }
  }
  return rows;
}
