/** One place for the site's identity: head, manifest, structured data, sitemap. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const SITE = {
  nameAr: "محمد منير — الكينج",
  nameShort: "منير",
  personAr: "محمد منير",
  personEn: "Mohamed Mounir",
  born: "1954-10-10",
  died: "2026-12-21",
  bornPlace: "منشية النوبة، أسوان، مصر",
  lang: "ar",
  title: "محمد منير — الكينج",
  description:
    "أرشيف لمحمد منير: صوته، أغانيه، ألبوماته، أفلامه، ومشواره من منشية النوبة في أسوان إلى المسرح. ١٠ أكتوبر ١٩٥٤ — ٢١ ديسمبر ٢٠٢٦.",
  shareAlt: "محمد منير — الكينج",
};

export const SECTIONS = [
  { id: "songs", name: "أشهر أغانيه", desc: "أربعة وعشرين أغنية، كل واحدة بألبومها وسنتها." },
  { id: "life", name: "الحكاية", desc: "من منشية النوبة في أسوان إلى القاهرة والمسرح." },
  { id: "albums", name: "الألبومات", desc: "من «علموني عنيكي» ١٩٧٧ وعمر كامل من الغنا." },
  { id: "stage", name: "السينما", desc: "أفلام ومسرحيات ومسلسلات محمد منير." },
  { id: "road", name: "المشوار", desc: "محطات المشوار سنة بسنة." },
  { id: "words", name: "كلامه", desc: "كلام محمد منير عن نفسه وعن الغنا." },
  { id: "src", name: "المصادر", desc: "مصادر المعلومات والصور في الموقع." },
];
