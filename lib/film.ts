import { AUDIO_BASE_URL } from "@/lib/config";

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

const at = (file: string) => `${AUDIO_BASE_URL}/film/${file}`;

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
];
