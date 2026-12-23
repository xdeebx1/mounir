import { FILM_BASE_URL } from "@/lib/config";

/* The films. Both files live in the media repo under film/, never in this one,
   and both are served at their own 848x464 — the frame is never scaled up.
   The words under each film are the film's own: they are burned into its
   frames, and nothing here is written for it. */

export type Film = {
  slug: string;
  title: string;
  /** length, year and look, as the design prints them beside the title */
  meta: string;
  /** the file's own length, for the timecode before metadata loads */
  seconds: number;
  src: string;
  poster: string;
  /** the text burned into the film's frames, in its own order. Optional: a
      film whose captions we have not transcribed carries none, and the block
      simply ends at the frame rather than inventing a line. */
  quote?: string;
  /** where in the film that text is, so nobody has to guess */
  where?: string;
};

const at = (file: string) => `${FILM_BASE_URL}/film/${file}`;

export const FILMS: Film[] = [
  {
    slug: "wadaa-ya-king",
    title: "وداعًا يا كينج",
    meta: "٢٧ ثانية · ٢٠٢٦ · أبيض وأسود",
    seconds: 27.57,
    src: at("wadaa-ya-king.mp4"),
    poster: at("wadaa-ya-king.jpg"),
    quote: "يومها تكتمل الرؤية عندي. اقدر اقولك الحقيقة: الوحيدة هي الموت.",
    where: "من كلامه في الفيلم، مكتوب جوه الصورة.",
  },
  {
    slug: "sawtak-hekaya",
    title: "صوتك حكاية",
    meta: "٣٧ ثانية · ٢٠٢٦ · ملوّن",
    seconds: 37.77,
    src: at("sawtak-hekaya.mp4"),
    poster: at("sawtak-hekaya-field.jpg"),
    quote: "من طفولتنا.. وساكن في قلوبنا",
    where: "من آخر الفيلم، مكتوب جوه الصورة.",
  },
  {
    // The tribute package ON TV sent him: 848x464 as delivered, its own ON mark
    // top-right, left where it is. Compressed for the web at the same frame.
    slug: "wadaa-on",
    title: "وداعًا الكينج",
    meta: "دقيقة و١٦ ثانية · ٢٠٢٦ · ON",
    seconds: 76.3,
    src: at("wadaa-on.mp4"),
    poster: at("wadaa-on.jpg"),
  },
  {
    // ON's farewell to Younis, delivered 848x848 square: the only film in the
    // archive that is not 848x464, so the player letterboxes it rather than
    // cropping a frame of it.
    slug: "wadaa-younis",
    title: "وداعًا يونس — واتجمعوا الأحباب من تاني",
    meta: "دقيقة و١٤ ثانية · ٢٠٢٦ · ON",
    seconds: 74.07,
    src: at("wadaa-younis.mp4"),
    poster: at("wadaa-younis.jpg"),
  },
  {
    // The clip he sent next arrived as a 464x848 vertical file whose picture
    // sits in a 464x270 strip with black above and below. The dead bars are
    // trimmed off, so the file is the picture itself at its own 464x270: never
    // scaled up, and not a frame of it cropped.
    slug: "ya-baladi-ya-baladi",
    title: "يا بلدي يا بلدي",
    meta: "١٦ ثانية · ٢٠٢٦ · ملوّن",
    seconds: 16.37,
    src: at("ya-baladi-ya-baladi-464x270.mp4"),
    poster: at("ya-baladi-ya-baladi-464x270.jpg"),
    quote: "يا بلدي يا بلدي كان العمر يفضل كده يتشبت",
    where: "مكتوب جوه الصورة على طول الفيلم.",
  },
  {
    // The third clip: 640x480 as delivered, its picture filling the frame edge
    // to edge, with no dead bars to trim, so it goes in at its own size.
    slug: "ya-aliya",
    title: "يا عليا",
    meta: "٢١ ثانية · ٢٠٢٦ · ملوّن",
    seconds: 21.08,
    src: at("ya-aliya.mp4"),
    poster: at("ya-aliya.jpg"),
  },
  {
    // The fourth clip: 640x480 as delivered, the picture filling the frame edge
    // to edge, so no dead bars to trim. His funeral procession, with the
    // caption the clip itself carries burned in on every frame.
    slug: "ganazet-mohamed-mounir",
    title: "جنازة الفنان محمد منير",
    meta: "٢١ ثانية · ٢٠٢٦ · ملوّن",
    seconds: 21.73,
    src: at("ganazet-mohamed-mounir.mp4"),
    poster: at("ganazet-mohamed-mounir.jpg"),
  },
];
