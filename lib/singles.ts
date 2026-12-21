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
  "سيكر": "/img/singles/sekr.webp",
  "يسألوا عنك": "/img/singles/yesaalo-3ank.webp",
  "حراس الحياة / فلسطيني (مع فنانين)": "/img/singles/harres-el-hayah.webp",
  "الذوق العالي": "/img/singles/el-zoua-el-aaly.webp",
  "رمضاننا معاك": "/img/singles/ramadanna.webp",
  "في حته لوحدي": "/img/singles/fi-hetta-lwahdi.webp",
  "تِعب (تتر حد أقصى)": "/img/singles/taab.webp",
  "Bet3ally (بتعلي)": "/img/singles/bet3ally.webp",
  "Makani (feat. Mohamed Mounir)": "/img/singles/makani.webp",
  "Kalam Forsan (feat. Mohamed Mounir)": "/img/singles/kalam-forsan.webp",
  "Ben El Benen": "/img/singles/ben-el-benen.webp",
  "Ana Allazy": "/img/singles/ana-allazy.webp",
  "Malamehna": "/img/singles/malamehna.webp",
  "ضيّ (من فيلم سيرة أهل الضيّ)": "/img/singles/daye.webp",
};

/**
 * The size each cover actually exists at. None of these are presented as a
 * master: 1400 is Apple's ceiling for «في حته لوحدي», and the two 720s are
 * smaller than a print asset. The thumbs shipped here are 240px squares.
 */
const SOURCE_DIM: Record<string, string> = {
  "في حته لوحدي": "1400×1400",
  "ضيّ (من فيلم سيرة أهل الضيّ)": "720×720",
};

/** Rows that are not Mounir's own single, or not single artwork at all. */
const NOTES: Record<string, string> = {
  "Makani (feat. Mohamed Mounir)": "منفردة FIFA Sound وRedOne لكأس العرب ٢٠٢٥ — منير ضيف عليها",
  "Kalam Forsan (feat. Mohamed Mounir)": "منفردة Wegz بمشاركة منير",
  "ضيّ (من فيلم سيرة أهل الضيّ)": "من كادر الفيلم — مفيش إصدار منفرد للأغنية",
};

/** Landscape frames that must not be cropped to the square box. */
const FIT = new Set(["رمضاننا معاك"]);

/** Documented singles with no recording at all. */
const SILENT = ["سيكر", "يسألوا عنك", "الذوق العالي"];

export type Single = {
  title: string;
  year: string;
  src?: string;
  cover?: string;
  fit?: boolean;
  sourceDim?: string;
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
        fit: FIT.has(title),
        sourceDim: SOURCE_DIM[title],
        note: title === EVENT ? EVENT_NOTE : NOTES[title],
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
