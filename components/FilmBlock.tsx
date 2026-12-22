import FilmPlayer from "@/components/FilmPlayer";
import type { Film } from "@/lib/film";

/* One film: its title, its length and look, the frame, and its own words
   underneath. The same block stands on /film and inside the home story, so a
   film cannot read one way on one page and another way on the other. */
export default function FilmBlock({ film, eyebrow }: { film: Film; eyebrow?: string }) {
  return (
    <article className="film" id={film.slug}>
      <div className="film__head">
        <div>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2>{film.title}</h2>
        </div>
        <span className="film__meta">{film.meta}</span>
      </div>
      <div className="film__rule" />
      <FilmPlayer film={film} />
      {film.quote ? (
        <blockquote className="film__quote">
          <q>{film.quote}</q>
          {film.where ? <cite>{film.where}</cite> : null}
        </blockquote>
      ) : null}
    </article>
  );
}
