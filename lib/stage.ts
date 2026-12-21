/* Every work in «السينما» as data: the section, the card and the work's own
   page all read this one list, so a card and its page can never disagree.
   `source` is the page the poster was taken from (printed on the work page and
   on the sources screen); a work without one shows its image with no link
   rather than a guessed citation. */

export type StageKind = "film" | "play" | "series";

export type Work = {
  slug: string;
  title: string;
  kind: StageKind;
  /** as the design prints it — «صورة من العرض» where there is no year */
  year?: string;
  img?: string;
  alt?: string;
  /** the designed card for a work with no image at all */
  noShot?: string;
  /** approved line only; nothing here is inferred */
  note?: string;
  source?: string;
  sourceName?: string;
};

export const KIND_LABEL: Record<StageKind, string> = {
  film: "فيلم",
  play: "مسرحية",
  series: "مسلسل",
};

export const FILMS: Work[] = [
  { slug: "film-1", title: "حدوتة مصرية", kind: "film", year: "١٩٨٢", img: "/img/stage/حدوتة-مصرية.webp", source: "https://elcinema.com/work/1010196/", note: "أول فيلم ليه مع يوسف شاهين، ١٩٨٢." },
  { slug: "film-2", title: "اليوم السادس", kind: "film", year: "١٩٨٦", img: "/img/stage/اليوم-السادس.webp", alt: "بوستر الفيلم بالفرنسية — Le Sixième Jour", source: "https://elcinema.com/work/1004617/", note: "الفيلم الثاني مع يوسف شاهين، ١٩٨٦." },
  { slug: "film-3", title: "الطوق والإسورة", kind: "film", year: "١٩٨٦", img: "/img/stage/الطوق-والإسورة.webp", source: "https://elcinema.com/work/1002169/" },
  { slug: "film-4", title: "يوم مر ويوم حلو", kind: "film", year: "١٩٨٨", img: "/img/stage/يوم-مر-ويوم-حلو.webp", source: "https://elcinema.com/work/1000336/" },
  { slug: "film-5", title: "شباب على كف عفريت", kind: "film", year: "١٩٩٠", img: "/img/stage/شباب-على-كف-عفريت.webp", source: "https://elcinema.com/work/1005864/" },
  { slug: "film-6", title: "حكايات الغريب", kind: "film", year: "١٩٩٢", img: "/img/stage/حكايات-الغريب.webp", source: "https://elcinema.com/work/1096573/" },
  { slug: "film-7", title: "ليه يا هرم", kind: "film", year: "١٩٩٣", img: "/img/stage/ليه-يا-هرم.webp", source: "https://elcinema.com/work/1004295/" },
  { slug: "film-8", title: "البحث عن توت عنخ آمون", kind: "film", year: "١٩٩٧", img: "/img/stage/البحث-عن-توت-عنخ-آمون.webp", source: "https://elcinema.com/work/1311057/" },
  { slug: "film-9", title: "المصير", kind: "film", year: "١٩٩٧", img: "/img/stage/المصير.webp", source: "https://elcinema.com/work/1010120/", note: "الفيلم الثالث مع يوسف شاهين، ١٩٩٧." },
  { slug: "film-10", title: "دنيا", kind: "film", year: "٢٠٠٥", img: "/img/stage/دنيا.webp", source: "https://elcinema.com/work/1010014/", alt: "غلاف DVD لفيلم دنيا" },
  { slug: "film-11", title: "مفيش غير كده", kind: "film", year: "٢٠٠٦", img: "/img/stage/مفيش-غير-كده.webp", source: "https://elcinema.com/work/1010848/" },
];

export const PLAYS: Work[] = [
  { slug: "play-1", title: "الملك هو الملك", kind: "play", year: "صورة من العرض", img: "/img/stage/الملك-هو-الملك.webp", alt: "صورة من عرض الملك هو الملك", source: "https://elcinema.com/work/1999268/", note: "ومن العرض ده جاله لقب «الكينج»." },
  { slug: "play-2", title: "الشحاتين", kind: "play", year: "١٩٨٨", img: "/img/stage/الشحاتين.webp", alt: "بوستر مسرحية الشحاتين", source: "https://elcinema.com/work/1010594/" },
  { slug: "play-3", title: "مساء الخير يا مصر", kind: "play", year: "١٩٩٥", noShot: "كارت تصميمي", source: "https://elcinema.com/work/2037510/" },
];

export const SERIES: Work[] = [
  { slug: "series-1", title: "علي عليوة", kind: "series", year: "١٩٩٢", img: "/img/stage/علي-عليوة.webp", alt: "صورة من مسلسل علي عليوة", source: "https://elcinema.com/work/1083907/" },
  { slug: "series-2", title: "جمهورية زفتى", kind: "series", year: "١٩٩٧", img: "/img/stage/جمهورية-زفتى.webp", alt: "صورة من مسلسل جمهورية زفتى", source: "https://elcinema.com/work/1101726/" },
  { slug: "series-3", title: "المغني", kind: "series", year: "٢٠١٦", img: "/img/stage/المغني.webp", alt: "صورة من مسلسل المغني", source: "https://elcinema.com/work/2041406/" },
];

export const WORKS: Work[] = [...FILMS, ...PLAYS, ...SERIES];

export const workBySlug = (slug: string): Work | undefined =>
  WORKS.find((w) => w.slug === slug);
