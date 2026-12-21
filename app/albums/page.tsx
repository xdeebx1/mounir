import Link from "next/link";
import Page from "@/components/Page";
import AlbumsSec from "@/components/design/AlbumsSec";
import SinglesList from "@/components/SinglesList";
import { ALBUMS, ar } from "@/lib/catalogue";
import { getManifest } from "@/lib/audio";
import { singles } from "@/lib/singles";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "الألبومات",
  "من «علموني عنيكي» ١٩٧٧ وعمر كامل من الغنا: ألبومات محمد منير بترتيب الصدور، ولكل ألبوم صفحته وأغانيه.",
  "/albums"
);

export default async function AlbumsPage() {
  const manifest = await getManifest();
  const rows = singles(manifest.entries);
  return (
    <Page title="الألبومات">
      <AlbumsSec />
      <section className="sec albums-extra">
        <div className="wrap">
          <div className="alp-trkhead" style={{ marginTop: 0 }}>
            <h2>سنغلات ٢٠٢٥ — ٢٠٢٦</h2>
            <span>{ar(rows.filter((r) => r.plays).length)} متاحة للاستماع</span>
          </div>
          <SinglesList rows={rows} />

          <div className="alp-trkhead" id="all-albums" style={{ marginTop: 64, scrollMarginTop: "calc(var(--nav) + 24px)" }}>
            <h2>كل الألبومات</h2>
            <span>{ar(ALBUMS.length)} ألبوم</span>
          </div>
          <div className="alplist" style={{ marginTop: 20 }}>
            {ALBUMS.map((a) => (
              <Link href={`/album/${a.slug}`} className="alplist-row" key={a.slug}>
                <span className="alplist-yr">{a.year}</span>
                <b>{a.title}</b>
                <span className="alplist-n">{ar(a.tracks.length)} أغانٍ</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
