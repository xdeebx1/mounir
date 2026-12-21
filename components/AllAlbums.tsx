import Link from "next/link";
import { ALBUMS, ar } from "@/lib/catalogue";

/** The albums the picture grid above does not show, as the same square cards:
 *  a real sleeve where the archive has one, a typographic sleeve where it does
 *  not. Covers lead; the year and the song count ride under them. */
export default function AllAlbums({ skip }: { skip: string[] }) {
  const rest = ALBUMS.filter((a) => !skip.includes(a.slug));
  return (
    <div className="agrid">
      {rest.map((a) => (
        <Link className="acard" href={`/album/${a.slug}`} key={a.slug}>
          {a.cover ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={a.cover} alt={`غلاف ألبوم ${a.title} ${a.year}`} loading="lazy" decoding="async" />
          ) : (
            <span className="acard__typo">
              <i>{a.title}</i>
              <s>{a.year}</s>
            </span>
          )}
          <b>{a.title}</b>
          <small>
            {a.year} · {ar(a.tracks.length)} أغانٍ
          </small>
        </Link>
      ))}
    </div>
  );
}
