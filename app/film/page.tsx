import Page from "@/components/Page";
import FilmBlock from "@/components/FilmBlock";
import { FILMS } from "@/lib/film";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "الفيلم",
  "الفيلمين اللي عن محمد منير: «وداعًا يا كينج» و«صوتك حكاية».",
  "/film"
);

export default function FilmPage() {
  return (
    <Page title="الفيلم">
      <section className="sec film-sec">
        <div className="wrap">
          {FILMS.map((f, i) => (
            <FilmBlock key={f.slug} film={f} eyebrow={i === 0 ? "الفيلم" : undefined} />
          ))}
        </div>
      </section>
    </Page>
  );
}
