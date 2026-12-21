import fs from "node:fs";

const raw = JSON.parse(fs.readFileSync("/downloads/01-mounir_discography_clean-68ea359f.json", "utf8"));

const COVERS = {
  3: "شبابيك.jpg",
  4: "اتكلمي.jpg",
  5: "برئ.jpg",
  6: "وسط_الدايرة.jpg",
  7: "شوكولاتة.jpg",
  8: "اسكندرية.jpg",
  9: "الملك.jpg",
  14: "الطول.jpg",
  15: "افتح_قلبك.jpg",
  20: "عشق_البنات.jpg",
  21: "مساكن_شعبية.jpg",
  22: "الارض_السلام.jpg",
  24: "امبارح.jpg",
  25: "طعم_البيوت.jpg",
  26: "رباعيات.jpg",
  27: "اهل_العرب.jpg",
  29: "وطن.jpg",
  30: "باب_الجمال.jpg",
};

const TITLES = {
  1: "علموني عنيكي",
  7: "شوكولاتة",
  5: "برئ",
  9: "الملك",
  12: "الليلة يا سمرا — الجزء الثاني",
  22: "الأرض .. السلام",
  24: "إمبارح كان عمري عشرين",
  27: "يا أهل العرب والطرب",
  11: "مشوار",
};

/**
 * Spellings the catalogue carried wrong, corrected at the source the site
 * reads so nothing downstream can reintroduce them.
 */
const TITLE_FIX = {
  "كريشدو": "كريشندو",
  "رمضانا معاك": "رمضاننا معاك",
  "الزوع العالي": "الذوق العالي",
};

const fixTitle = (t) => TITLE_FIX[t] ?? t;

const AR = "٠١٢٣٤٥٦٧٨٩";
const ar = (v) => String(v).replace(/\d/g, (d) => AR[+d]);

export const ALBUMS = raw.albums.map((a) => {
  const cover = COVERS[a.n];
  return {
    n: a.n,
    slug: String(a.n),
    title: TITLES[a.n] ?? a.title_ar,
    fullTitle: a.title_ar,
    year: ar(a.year),
    yearNum: a.year,
    label: a.label ?? "",
    note: a.note ?? "",
    cover: cover ? `/img/covers/${cover}` : null,
    // The four covers the design drew as type cards.
    designed: [1, 2, 10, 19].includes(a.n),
    noCover: !cover && ![1, 2, 10, 19].includes(a.n),
    tracks: (a.tracks ?? []).map((t) => ({
      no: t.track_no,
      title: fixTitle(t.title_ar.replace(/سمره/g, "سمرا")),
      note: t.note ?? "",
      // Availability comes from the catalogue: a track exists unless a source we
      // hold says no recording of it exists. The manifest overrides this with a
      // real file URL the moment the audio lands.
      hasFile: !(a.n === 3 && t.track_no === 4),
    })),
  };
});

export const getAlbum = (slug) => ALBUMS.find((a) => a.slug === slug) ?? null;

fs.writeFileSync(
  "/workspace/mounir-app/lib/catalogue.json",
  JSON.stringify(
    ALBUMS.map((a) => ({ ...a, tracks: a.tracks })),
    null,
    0
  )
);
console.log("albums", ALBUMS.length, "designed", ALBUMS.filter((a) => a.designed).length, "with cover", ALBUMS.filter((a) => a.cover).length);
console.log(ALBUMS[2].tracks.map((t) => `${t.no} ${t.title} ${t.hasFile}`).join("\n"));
