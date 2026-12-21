p = '/workspace/mounir-app/lib/albums.ts'
s = open(p, encoding='utf-8').read()

s = s.replace('''export type AlbumTrack = { title: string; hasFile: boolean; src?: string };''',
'''export type AlbumTrack = { title: string; hasFile: boolean; src?: string; note?: string };''')

s = s.replace('''export type AlbumDetail = {
  slug: string;
  title: string;
  year: string;
  img?: string;
  designed: boolean;
  tracks: AlbumTrack[];
  /** true when the track list is the album's full order from a source we hold */
  complete: boolean;
};''','''export type AlbumDetail = {
  slug: string;
  title: string;
  year: string;
  img?: string;
  designed: boolean;
  meta?: string;
  lede?: string;
  tracks: AlbumTrack[];
  /** true when the track list is the album's full order from a source we hold */
  complete: boolean;
};

/** شبابيك ١٩٨١ — the album screen 10 is built on. */
const SHBABIK: AlbumDetail = {
  slug: "shbabik",
  title: "شبابيك",
  year: "١٩٨١",
  img: "/img/covers/شبابيك.jpg",
  designed: false,
  meta: "مع يحيى خليل · الجاز يدخل الأغنية المصرية",
  lede: "الألبوم ده هو النقطة اللي بعدها بقى منير صوت مختلف: نوبة، وجاز، وأغنية مصرية في حاجة واحدة.",
  tracks: [
    { title: "شبابيك", hasFile: false },
    { title: "الليلة يا سمرا", hasFile: false },
    { title: "شجر الليمون", hasFile: false },
    { title: "كريشدو", hasFile: false, note: "مفيش تسجيل للأغنية دي في أي مصدر اشتغلنا عليه" },
    { title: "الكون كله بيدور", hasFile: false },
  ],
  complete: false,
};''')

s = s.replace('''export function getAlbum(slug: string, manifest: ManifestSong[] = []): AlbumDetail | null {
  const a = bySlug(slug);''','''export function getAlbum(slug: string, manifest: ManifestSong[] = []): AlbumDetail | null {
  if (slug === "shbabik") {
    const tracks = SHBABIK.tracks.map((t) => {
      const m = manifest.find((x) => x.id === t.title || x.id.includes("shbabik"));
      return { ...t, hasFile: Boolean(m) && !t.note, src: m && !t.note ? songUrl(m) : undefined };
    });
    return { ...SHBABIK, tracks };
  }
  const a = bySlug(slug);''')

s = s.replace('''export function allAlbumSlugs(): string[] {
  return ALBUMS.grid.map((a) => a.slug);
}''','''export function allAlbumSlugs(): string[] {
  return ["shbabik", ...ALBUMS.grid.map((a) => a.slug)];
}''')
open(p, 'w', encoding='utf-8').write(s)
print('albums ok')
