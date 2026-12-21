import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import PlayerDock from "@/components/PlayerDock";
import { ALBUMS, ar } from "@/lib/catalogue";
import { getManifest } from "@/lib/audio";
import { singles } from "@/lib/singles";
import SinglesList from "@/components/SinglesList";

export const metadata = { title: "الألبومات — محمد منير" };

export default async function AlbumsIndex() {
  const manifest = await getManifest();
  const singlesRows = singles(manifest.entries);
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

          <div className="alp-trkhead" style={{ marginTop: 56 }}>
            <h2>سنغلات ٢٠٢٥ — ٢٠٢٦</h2>
            <span>{ar(singlesRows.filter((r) => r.plays).length)} متاحة للاستماع</span>
          </div>
          <SinglesList rows={singlesRows} />

          <div className="alplist" style={{ marginTop: 72 }}>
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
