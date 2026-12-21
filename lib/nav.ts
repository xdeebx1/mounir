/** The site's pages, in the design's own nav order. One page per section. */
export const NAV_LINKS = [
  { href: "/life", label: "الحكاية", side: "start" },
  { href: "/albums", label: "الألبومات", side: "start" },
  { href: "/film", label: "الفيلم", side: "end" },
  { href: "/stage", label: "السينما", side: "end" },
  { href: "/road", label: "المشوار", side: "end" },
  { href: "/words", label: "كلامه", side: "end" },
] as const;
