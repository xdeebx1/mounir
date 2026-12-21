import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import PlayerDock from "@/components/PlayerDock";
import { ALBUMS, ar } from "@/lib/catalogue";

export const metadata = { title: "الألبومات — محمد منير" };

export default function AlbumsIndex() {
  return (
    <>
      <main className="alp">
        <div className="wrap">
          <div className="alp-top">
            <Link href="/" className="alp-back">
              <span aria-hidden>›</span> الرئيسية
            </Link>
          </div>
          <h1 className="alp-h1">الألبومات</h1>
          <p className="alp-lede">{ar(ALBUMS.length)} ألبوم من ١٩٧٧ لـ٢٠٢١، بترتيب الصدور.</p>

          <div className="alplist">
            {ALBUMS.map((a) => (
              <Link href={`/album/${a.slug}`} className="alplist-row" key={a.slug}>
                <span className="alplist-yr">{a.year}</span>
                <b>{a.title}</b>
                <span className="alplist-n">{ar(a.tracks.length)} أغانٍ</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <PlayerDock />
      <SiteFooter />
    </>
  );
}
