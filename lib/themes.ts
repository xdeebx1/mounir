/* Series and film themes as a group of their own, inside the songs area.
   A theme only becomes a row when the archive actually holds its audio, so the
   section never shows a row that cannot play. The two بكار themes are listed
   here already: the moment their files land in the manifest they appear, with
   no code change. */

export type Theme = { title: string; work: string; year: string; note?: string };

export const THEMES: Theme[] = [
  {
    title: "من قلبه وروحه مصري",
    work: "بكار",
    year: "١٩٩٨",
    note: "تتر البداية — كلمات كوثر مصطفى، ألحان عمرو أبو ذكرى",
  },
  {
    title: "بكار",
    work: "بكار",
    year: "١٩٩٨",
    note: "تتر النهاية — كلمات كوثر مصطفى، ألحان عمرو أبو ذكرى",
  },
];

export const THEMES_META = {
  eyebrow: "تترات",
  title: "تترات المسلسلات والأفلام",
  hint: "التترات اللي في الأرشيف، لوحدها بعيد عن الألبومات. اللي مش في الأرشيف مش بنعرضه.",
};
