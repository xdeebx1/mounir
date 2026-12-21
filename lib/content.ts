// All copy on the site lives here. The screens are the source: wording, order
// and years are transcribed from the approved design package as-is.

export const NAV = [
  { label: "الحكاية", href: "#life", id: "life" },
  { label: "الألبومات", href: "#albums", id: "albums" },
  { label: "السينما", href: "#stage", id: "stage" },
  { label: "المشوار", href: "#road", id: "road" },
  { label: "كلامه", href: "#words", id: "words" },
];

export const HERO = {
  kicker: "الكينج",
  title: ["صوت النوبة اللي غنّى مصر", "كلها"],
  dates: "١٠ أكتوبر ١٩٥٤ — ٢١ ديسمبر ٢٠٢٦",
  place: "منشية النوبة، أسوان",
  cta: "شغّل الغنا",
  tag: "خلفية توضيحية — صورة مولّدة",
  // منـــير — U+0645 U+0646 U+0640 U+0640 U+0640 U+064A U+0631. The three tatweels
  // (U+0640) are what make the wordmark wide, as on the board. An editor that
  // normalises Arabic will silently eat them and the word goes narrow again.
  word: "منـــير",
};

export type Song = { n: string; title: string; album: string; year: string };

export const SONGS: Song[] = [
  { n: "١", title: "علي صوتك بالغنا", album: "المصير — أغاني الفيلم", year: "١٩٩٧" },
  { n: "٢", title: "الليلة يا سمرا", album: "شبابيك", year: "١٩٨١" },
  { n: "٣", title: "حدوتة مصرية", album: "حدوتة مصرية — أغاني الفيلم", year: "١٩٨٢" },
  { n: "٤", title: "يا عروسة النيل", album: "بنتولد", year: "١٩٧٨" },
  { n: "٥", title: "أمانة يا بحر", album: "علموني عنيكي", year: "١٩٧٧" },
  { n: "٦", title: "الكون كله بيدور", album: "شبابيك", year: "١٩٨١" },
  { n: "٧", title: "يونس", album: "طعم البيوت", year: "٢٠٠٨" },
  { n: "٨", title: "إزاي", album: "منفردة", year: "٢٠١١" },
  { n: "٩", title: "مدد يا رسول الله", album: "الأرض.. السلام", year: "٢٠٠٢" },
  { n: "١٠", title: "لو بطلنا نحلم نموت", album: "إفتح قلبك", year: "١٩٩٤" },
  { n: "١١", title: "سو يا سو", album: "أنا قلبي مساكن شعبية", year: "٢٠٠١" },
  { n: "١٢", title: "ربك لما يريد", album: "في عشق البنات", year: "٢٠٠٠" },
  { n: "١٣", title: "شجر الليمون", album: "شبابيك", year: "١٩٨١" },
  { n: "١٤", title: "شبابيك", album: "شبابيك", year: "١٩٨١" },
  { n: "١٥", title: "شتا", album: "ممكن", year: "١٩٩٥" },
  { n: "١٦", title: "علموني عنيكي", album: "علموني عنيكي", year: "١٩٧٧" },
  { n: "١٧", title: "أنا بعشق البحر", album: "في عشق البنات", year: "٢٠٠٠" },
  { n: "١٨", title: "يا العمارة", album: "شوكولاتة", year: "١٩٨٩" },
  { n: "١٩", title: "قلبي مساكن شعبية", album: "أنا قلبي مساكن شعبية", year: "٢٠٠١" },
  { n: "٢٠", title: "شمندورة", album: "أحمر شفايف", year: "٢٠٠٣" },
  { n: "٢١", title: "المريلة الكحلي", album: "يا إسكندرية", year: "١٩٩٠" },
  { n: "٢٢", title: "كان فاضل", album: "طعم البيوت", year: "٢٠٠٨" },
  { n: "٢٣", title: "لما النسيم", album: "أنا قلبي مساكن شعبية", year: "٢٠٠١" },
  { n: "٢٤", title: "طاق طاقية", album: "وطن", year: "٢٠١٨" },
];

export const SONGS_META = {
  eyebrow: "أشهر أغانيه",
  title: "الأغاني اللي الناس جت عشانها",
  count: "٢٤ أغنية",
  hint: "كل أغنية معاها ألبومها وسنتها، والضغط عليها بيفتح الألبوم.",
};

export const LIFE = {
  eyebrow: "الحكاية",
  para: [
    "اتولد محمد منير في منشية النوبة بأسوان، في بيت كان الغنا فيه جزء من العادات والحياة. ولما اتبنى السد العالي وغرقت قرى النوبة، انتقلت أسرته مع أهلها واستقرّت في أسوان. بعدها نزل القاهرة يكمّل دراسته في كلية الفنون التطبيقية بجامعة حلوان، قسم التصوير والسينما والتليفزيون. سمع صوته زكي مراد، فوضّى عبد الرحيم منصور يسمعه، وكبرت الدايرة لـ أحمد منيب اللي درّبه على ألحانه وعلى ألحان النوبة. ومن أول ألبوم، «علموني عنيكي» سنة ١٩٧٧، وهو يبني صوت بين النوبة والأغنية المصرية. ولما جه «شبابيك» سنة ١٩٨١ مع يحيى خليل، بقى الصوت اللي جيل كامل لقي نفسه فيه.",
  ],
  figureTitle: "النوبة، والنيل، والقاهرة",
  figureText:
    "القرية اللي اتولد فيها بقيت تحت الماية. لكنها فضلت في صوته: النغمة، واللغة، والحكاية. نزل القاهرة يدرس، ورجع للجذور من باب النوبة.",
  figureTag: "صورة توضيحية",
  facts: [
    { k: "الميلاد", v: "١٠ أكتوبر ١٩٥٤" },
    { k: "المنشأ", v: "منشية النوبة، أسوان" },
    { k: "الدراسة", v: "فنون تطبيقية، حلوان" },
    { k: "أول ألبوم", v: "«علموني عنيكي» ١٩٧٧" },
  ],
};

export type AlbumCard = {
  title: string;
  year: string;
  kind: "real" | "designed";
  slug: string;
  img?: string;
};

export const ALBUMS = {
  eyebrow: "الألبومات",
  title: "وعمر كامل من الغنا",
  note: "من «علموني عنيكي» ١٩٧٧",
  hero: {
    title: "شبابيك",
    img: "/img/covers/شبابيك.webp",
    year: "١٩٨١",
    pill: "١٩٨١ — الألبوم اللي غير الحكاية",
    h3: ["مع يحيى خليل، دخل الجاز على", "الأغنية المصرية"],
    tracks: [
      { t: "الليلة يا سمرا", s: "من أغاني الألبوم" },
      { t: "شجر الليمون", s: "من أغاني الألبوم" },
    ],
    para: "الألبوم ده هو النقطة اللي بعدها بقى منير صوت مختلف: نوبة، وجاز، وأغنية مصرية في حاجة واحدة.",
  },
  grid: [
    { title: "علموني عنيكي", year: "١٩٧٧", kind: "designed", slug: "alamouni-eneiky" },
    { title: "بنتولد", year: "١٩٨٠", kind: "designed", slug: "bentweled" },
    { title: "إتكلمي", year: "١٩٨٤", kind: "real", slug: "etkallemi", img: "/img/covers/اتكلمي.webp" },
    { title: "برئ", year: "١٩٨٢", kind: "real", slug: "baree", img: "/img/covers/برئ.webp" },
    { title: "وسط الدايرة", year: "١٩٨٧", kind: "real", slug: "wist-el-dayra", img: "/img/covers/وسط_الدايرة.webp" },
    { title: "شوكولاتة", year: "١٩٨٩", kind: "real", slug: "chocolate", img: "/img/covers/شوكولاتة.webp" },
    { title: "أسامينا", year: "١٩٩١", kind: "designed", slug: "asameena" },
    { title: "الطول واللون والحرية", year: "١٩٩٢", kind: "real", slug: "el-tool-wel-loon", img: "/img/covers/الطول.webp" },
    { title: "إفتح قلبك", year: "١٩٩٤", kind: "real", slug: "eftah-albak", img: "/img/covers/افتح_قلبك.webp" },
    { title: "الفرحة", year: "١٩٩٩", kind: "designed", slug: "el-farha" },
    { title: "في عشق البنات", year: "٢٠٠٣", kind: "real", slug: "fi-eshq-el-banat", img: "/img/covers/عشق_البنات.webp" },
  ] as AlbumCard[],
};

export type Film = { title: string; year: string; workId: string; img?: string };

export const STAGE = {
  eyebrow: "السينما والمسرح والتليفزيون",
  title: "مش بس صوت",
  count: "١١ فيلم، ٣ مسرحيات، ٣ مسلسلات",
  films: [
    { title: "حدوتة مصرية", img: "/img/stage/حدوتة-مصرية.webp", year: "١٩٨٢", workId: "1010196" },
    { title: "اليوم السادس", img: "/img/stage/اليوم-السادس.webp", year: "١٩٨٦", workId: "1004617" },
    { title: "يوم مر ويوم حلو", img: "/img/stage/يوم-مر-ويوم-حلو.webp", year: "١٩٨٨", workId: "1000336" },
    { title: "شباب ع كف عفريت", img: "/img/stage/شباب-ع-كف-عفريت.webp", year: "١٩٩١", workId: "1005864" },
    { title: "اشتباه", img: "/img/stage/اشتباه.webp", year: "١٩٩١", workId: "1010383" },
    { title: "حكايات الغريب", img: "/img/stage/حكايات-الغريب.webp", year: "١٩٩٢", workId: "1096573" },
    { title: "ليه يا هرم", img: "/img/stage/ليه-يا-هرم.webp", year: "١٩٩٣", workId: "1004295" },
    { title: "البحث عن توت عنخ آمون", img: "/img/stage/البحث-عن-توت-عنخ-آمون.webp", year: "١٩٩٦ / ١٩٩٧", workId: "1311057" },
    { title: "المصير", img: "/img/stage/المصير.webp", year: "١٩٩٧", workId: "1010120" },
    { title: "دنيا", img: "/img/stage/دنيا.webp", year: "٢٠٠٥ / ٢٠٠٦", workId: "1010014" },
    { title: "مفيش غير كده", img: "/img/stage/مفيش-غير-كده.webp", year: "٢٠٠٦", workId: "1010848" },
  ] as Film[],
  plays: [
    { title: "الملك هو الملك", img: "/img/stage/الملك-هو-الملك.webp", year: "٢٠٠٦", kind: "real", note: "صورة من عرض «الكينج»", workId: "1999268" },
    { title: "ملك الشحاتين", img: "/img/stage/ملك-الشحاتين.webp", year: "١٩٩٦ / ١٩٩٧", kind: "real", note: "مسرحية", workId: "1936465" },
    { title: "مساء الخير يا مصر", year: "١٩٩٥ / ١٩٩٦", kind: "typo", note: "مفيش صورة متاحة للعرض", workId: "2037510" },
  ],
  series: [
    { title: "علي عليوة", img: "/img/stage/علي-عليوة.webp", year: "٢٠١٦", kind: "real", note: "مسلسل", workId: "1083907" },
    { title: "جمهورية زفتى", img: "/img/stage/جمهورية-زفتى.webp", year: "١٩٩٧ / ١٩٩٨ / ١٩٩٩", kind: "real", note: "مسلسل", workId: "1101726" },
    { title: "المغني", img: "/img/stage/المغني.webp", year: "٢٠١٦", kind: "real", note: "مسلسل", workId: "2041406" },
  ],
  notes: {
    plays: "ومش عرض «الملك هو الملك» ٢٠٠٦ جاله لقب «الكينج».",
    series: "غنى كلمات لترمسلسل «بكار» الكرتوني، اللي بقى صوت جيل كامل.",
  },
  credit: {
    lead: "مع يوسف شاهين",
    text: "«حدوتة مصرية» كانت أول فيلم ليه مع شاهين سنة ١٩٨٢، وبعدها «اليوم السادس» و«المصير» ١٩٩٧ — تلات محطات في سينما مصرية.",
  },
};

export type RoadItem = { year: string; title: string; text: string; tone?: "gold" | "red" };

export const ROAD: RoadItem[] = [
  { year: "١٩٥٤", title: "مولده في منشية النوبة بأسوان", text: "اتولد يوم ١ أكتوبر في منشية النوبة بأسوان." },
  { year: "الستينات", title: "السد العالي وغرّق قرى النوبة", text: "أسرته انتقلت مع أهل النوبة واستقرّت في أسوان، وبعدها نزل القاهرة للدراسة." },
  { year: "١٩٧٧", title: "«علموني عنيكي» — أول ألبوم", text: "بعد ما عبد الرحيم منصور سمعه، وأحمد منيب درّبه على ألحان النوبة." },
  { year: "١٩٨١", title: "«شبابيك» مع يحيى خليل", text: "النقطة اللي اتغيّر فيها مشروع غنائي كامل: «الليلة يا سمرا»، «شجر الليمون»." },
  { year: "١٩٨٢", title: "«حدوتة مصرية» — أول فيلم مع يوسف شاهين", text: "وبعدها «اليوم السادس» ١٩٨٦ و«المصير» ١٩٩٧." },
  { year: "١٩٨٨", title: "«الملك هو الملك» — واللقب", text: "المسرحية اللي اتعرضت في الإسكندرية، ومنها بقى «الكينج». أعيد عرضها ٢٠٠٦." },
  { year: "١٩٩١", title: "«الطول واللون والحرية»", text: "اليوم بقى جملة بيقولها الناس لحد النهارده." },
  { year: "١٩٩٤", title: "«إفتح قلبك»", text: "ومنه «لو بطلنا نحلم» و«يا ليل يا عين» و«يا بلد زيك»." },
  { year: "١٩٩٨", title: "تتر «بكار»", text: "غنّى مقدمة ونهاية المسلسل الكرتوني، وبقى الصوت اللي حفظه الأطفال." },
  { year: "٢٠٠٦", title: "«أحمر شفايف»", text: "ومنه «القرارة» و«شمندورة»، وحقّق مبيعات كبيرة." },
  { year: "٢٠١٧", title: "«الروح للروح دايماً بتحن»", text: "آخر ألبوم في المشوار لحد دلوقتي." },
  { year: "٢٠٢٦", title: "رحل في ٢١ ديسمبر", text: "عن ٧٢ سنة، ونعته وزارة الثقافة المصرية.", tone: "red" },
];

export const ROAD_META = {
  eyebrow: "المشوار",
  title: "من أسوان للكينج",
  range: "١٩٥٤ — ٢٠٢٦",
};

export type Quote = { q: string; src: string; strong?: string };

export const WORDS = {
  eyebrow: "كلامه",
  title: "جمل عاشت بعده",
  quotes: [
    { q: "ولو في يوم راح تتكسر، لازم تقوم واقف كما النخل باصص للسما.", src: "من أغنية", strong: "«علي صوتك بالغنا»" },
    { q: "لو بطلنا نحلم نموت.", src: "من أغنية", strong: "«لو بطلنا نحلم»" },
    { q: "الدنيا لو جارحة، لونها لون فرحة.", src: "من أغنية", strong: "«الفرحة»" },
  ] as Quote[],
};

export const FOOTER = {
  name: "محمد منير",
  dates: "١٩٥٤ — ٢٠٢٦",
  note: "الموقع ده تحية لذكراه، ومش تابع لأي جهة. كل التواريخ والأعمال مراجعة على مصادر منشورة.",
  sourcesNote:
    "الصور والمصادر: كل صورة وبوستر وتلفزيون وأغنية على الموقع، ومصدرها وحقوقها، متجمّعين في صفحة واحدة.",
  sourcesLink: "صفحة المصادر",
};
