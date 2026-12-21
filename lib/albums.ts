import { ALBUMS, ar, type CatalogueAlbum } from "./catalogue";
import type { ManifestEntry } from "./audio";
import { buildIndex } from "./tracks";

export type AlbumTrack = {
  no: number;
  title: string;
  hasFile: boolean;
  src?: string;
  note?: string;
  /** the whole album in one file */
  continuous?: boolean;
};

export type AlbumDetail = {
  slug: string;
  title: string;
  year: string;
  img?: string;
  designed: boolean;
  noCover: boolean;
  meta?: string;
  lede?: string;
  tracks: AlbumTrack[];
  /** how many songs the album has, whatever the file layout */
  songCount: number;
  /** one continuous recording instead of one file per song */
  continuous: boolean;
  complete: boolean;
};

/**
 * Editorial copy the design board carries for شبابيك ١٩٨١ (screen 10). Every
 * other album page runs on the catalogue alone: year, count, and the full
 * track list in album order, with no invented sleeve notes.
 */
const META: Record<number, string> = {
  3: "مع يحيى خليل · الجاز يدخل الأغنية المصرية",
};

const LEDE: Record<number, string> = {
  3: "الألبوم ده هو النقطة اللي بعدها بقى منير صوت مختلف: نوبة، وجاز، وأغنية مصرية في حاجة واحدة.",
};

/** Verified notes only, keyed «album:track». Rows without one stay quiet. */
const NOTES: Record<string, string> = {
  "3:1": "اختيارها ضمن أفضل ١٠٠ أغنية عربية في BBC",
  "3:4": "من الأغاني اللي اتسجلت في الألبوم وفضلت بره الطبعات الجديدة",
  "3:8": "أغنية نوبية جابت لمنير جمهور جديد",
};

/** Tracks a source we hold says no recording of exists — never a play button. */
const NO_RECORDING = new Set<string>([]);

function build(a: CatalogueAlbum, entries: ManifestEntry[]): AlbumDetail {
  const index = buildIndex(entries).filter((t) => t.albumNo === a.n);
  const cont = index.find((t) => t.continuous && t.src);

  if (cont) {
    return {
      slug: a.slug,
      title: a.title,
      year: a.year,
      img: a.cover ?? undefined,
      designed: a.designed,
      noCover: a.noCover,
      meta: META[a.n],
      lede: LEDE[a.n],
      songCount: a.tracks.length,
      continuous: true,
      tracks: [
        {
          no: 1,
          title: "الألبوم كامل — تسجيل متصل",
          note: `${ar(a.tracks.length)} أغانٍ في تسجيل واحد متصل`,
          hasFile: true,
          src: cont.src,
          continuous: true,
        },
      ],
      complete: true,
    };
  }

  const tracks: AlbumTrack[] = a.tracks.map((t) => {
    const key = `${a.n}:${t.no}`;
    const src = NO_RECORDING.has(key) ? undefined : index.find((x) => x.no === t.no)?.src;
    return {
      no: t.no,
      title: t.title,
      note: NOTES[key] ?? t.note ?? "",
      hasFile: Boolean(src),
      src,
    };
  });

  return {
    slug: a.slug,
    title: a.title,
    year: a.year,
    img: a.cover ?? undefined,
    designed: a.designed,
    noCover: a.noCover,
    meta: META[a.n],
    lede: LEDE[a.n],
    songCount: a.tracks.length,
    continuous: false,
    tracks,
    complete: tracks.length > 0,
  };
}

export function getAlbum(slug: string, entries: ManifestEntry[] = []): AlbumDetail | null {
  const a = ALBUMS.find((x) => x.slug === slug);
  return a ? build(a, entries) : null;
}

export function allAlbumSlugs(): string[] {
  return ALBUMS.map((a) => a.slug);
}

export const countLine = (d: AlbumDetail): string => {
  if (d.continuous) return `${ar(d.songCount)} أغانٍ في تسجيل واحد متصل`;
  const playable = d.tracks.filter((t) => t.hasFile).length;
  return `${ar(d.songCount)} أغانٍ، ${ar(playable)} متاحة للاستماع`;
};
