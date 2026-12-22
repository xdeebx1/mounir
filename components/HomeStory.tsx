import { HOME_STORY } from "@/lib/home-story";
import { FILMS } from "@/lib/film";
import FilmBlock from "@/components/FilmBlock";

/* The home page's own scroll: three beats of his story in the site's type, the
   same word-by-word ink the الحكاية page uses. The death comes first, then the
   gesture the site's icon is drawn from, then the short life. Every line here
   is one the site already holds on another page — nothing new is claimed. */
export default function HomeStory() {
  return (
    <section className="sec home__story dz" id="story" aria-labelledby="story-h">
      <div className="wrap">
        <div className="sec__head">
          <span className="eyebrow">{HOME_STORY.eyebrow}</span>
          <div className="row">
            <h2 className="h2" id="story-h">{HOME_STORY.title}</h2>
          </div>
          <div className="rule" />
        </div>

        <div className="life__type home__type">
          {HOME_STORY.beats.map((b) => {
            const ink = (words: typeof b.words, cls = "home__beat") => (
              <p className={cls} key={`${b.id}-${cls}`}>
                {words.map((w, i) => (
                  <span key={`${b.id}-${i}`} className={`w on${w.hl ? " hl" : ""}${w.sun ? " sun" : ""}`}>
                    {w.t}
                  </span>
                )).reduce<React.ReactNode[]>((acc, node, i) => (i ? [...acc, " ", node] : [node]), [])}
              </p>
            );
            // the hand: the passage names the gesture, so the real photograph the
            // site's icon carries sits right where the sentence describes it, and
            // the rest of the beat carries on under it
            if (b.id === "gesture") {
              return (
                <div key={b.id}>
                  {ink(b.words.slice(0, 4))}
                  <figure className="home__fig">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/img/story/hand-sign.webp" alt="إيد محمد منير: صباعين مرفوعين والإبهام والصباع قافلين دايرة" loading="lazy" />
                    <figcaption>حركة إيده</figcaption>
                  </figure>
                  {ink(b.words.slice(4), "home__beat home__beat--cont")}
                </div>
              );
            }
            return ink(b.words);
          })}
        </div>

        {/* The films, all of them on the home page in one band: the
            black-and-white one, the colour one, then the ON tribute. Each is
            contained at its own 848 and starts only on a click. */}
        <div className="home__films">
          <span className="eyebrow">الفيلم</span>
          <div className="home__films__grid">
            {FILMS.map((f) => (
              <FilmBlock key={f.slug} film={f} />
            ))}
          </div>
        </div>

        <p className="home__note">{HOME_STORY.note}</p>
      </div>
    </section>
  );
}
