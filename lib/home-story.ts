/* The three beats the home page opens on, after the hero. Each word is its own
   span so the ink can cross them one by one as he scrolls. The copy is the
   site's own, lifted from الحكاية and from the dates page — no new claim. */

type Word = { t: string; hl?: boolean; sun?: boolean };
type Beat = { id: string; words: Word[] };

const w = (t: string, flags: { hl?: boolean; sun?: boolean } = {}): Word => ({ t, ...flags });

export const HOME_STORY = {
  eyebrow: "من حياته",
  title: "تلات محطات",
  beats: [
    {
      id: "death",
      words: [
        w("مات"), w("محمد"), w("منير"), w("يوم"), w("٢١"), w("ديسمبر"), w("٢٠٢٦،"),
        w("عن"), w("٧٢"), w("سنة."),
        w("يومها"), w("مصر"), w("كلها"), w("سكتت.", { sun: true }),
      ],
    },
    {
      id: "gesture",
      words: [
        w("وإيده"), w("اللي"), w("عرفوه"), w("بيها:", { hl: true }),
        w("صباعين"), w("مرفوعين,"), w("والإبهام"), w("والصباع"),
        w("قافلين"), w("دايرة."),
        w("نفس"), w("الحركة"), w("اللي"), w("الموقع"), w("شايلها"), w("في"), w("أيقونته."),
      ],
    },
    {
      id: "life",
      words: [
        w("اتولد"), w("في"), w("منشية"), w("النوبة"), w("بأسوان،", { hl: true }),
        w("ولما"), w("اتبنى"), w("السد"), w("العالي"), w("وغرقت"), w("قرى"), w("النوبة،"),
        w("انتقلت"), w("أسرته"), w("للقاهرة."),
        w("درس"), w("في"), w("كلية"), w("الفنون"), w("التطبيقية"), w("بحلوان،"),
        w("وسمع"), w("صوته"), w("عبد"), w("الرحيم"), w("منصور"), w("وأحمد"), w("منيب."),
        w("وفي"), w("١٩٧٧"), w("طلع"), w("أول"), w("ألبوم:"), w("«علموني"), w("عنيكي».", { hl: true }),
        w("وفي"), w("١٩٨١"), w("جه"), w("«شبابيك»"), w("مع"), w("يحيى"), w("خليل،"),
        w("وبقى"), w("الصوت"), w("اللي"), w("جيل"), w("كامل"), w("لقي"), w("نفسه"), w("فيه.", { sun: true }),
      ],
    },
  ] as Beat[],
  note: "التواريخ من المصادر المنشورة على صفحة المصادر.",
};
