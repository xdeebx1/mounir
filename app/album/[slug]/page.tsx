import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import Nav from "@/components/Nav";
import PlayerDock from "@/components/PlayerDock";
import { getAlbum, allAlbumSlugs, countLine } from "@/lib/albums";
import { getCatalogue } from "@/lib/catalogue";
import { ar } from "@/lib/catalogue";
import { getManifest } from "@/lib/audio";
import { TrackRows } from "@/components/TrackRows";
import AlbumPlay from "@/components/AlbumPlay";

export async function generateStaticParams() {
  return allAlbumSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const album = getCatalogue(slug);
  if (!album) return { title: "الألبوم مش موجود" };
  const desc = `ألبوم ${album.title} ${album.year} لمحمد منير — ${album.tracks.length} أغنية.`;
  return {
    title: album.title,
    description: desc,
    alternates: { canonical: `/album/${album.slug}` },
    openGraph: { type: "music.album", title: `${album.title} — ${album.year}`, description: desc, url: `/album/${album.slug}` },
  };
}

export default async function AlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const manifest = await getManifest();
  const album = getAlbum(slug, manifest.entries);

  if (!album) notFound();

  const playable = album.tracks.filter((t) => t.hasFile).length;

  return (
    <>
      <Nav />
      <main className="alp dz">
        <div className="wrap">
          <div className="alp-top">
            <Link href="/albums" className="alp-back">
              <span aria-hidden>›</span> كل الألبومات
            </Link>
          </div>

          <div className="alp-head">
            <div className="alp-cover">
              {album.img ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={album.img} alt={`غلاف ألبوم ${album.title} — ${album.year}`} />
              ) : (
                <div className="alp-typo">
                  <span className="badge">{album.designed ? "غلاف تصميمي" : "من غير غلاف"}</span>
                  <span className="name">{album.title}</span>
                  <span className="yr">{album.year}</span>
                </div>
              )}
            </div>

            <div className="alp-text">
              <span className="eyebrow">
                <i />
                <i />
                <i />
                الألبوم
              </span>
              <h1 className="alp-h1">{album.title}</h1>
              <span className="alp-dia" aria-hidden>
                ◆ ◆
              </span>
              <div className="alp-meta">
                <b>{album.year}</b>
                {album.meta ? (
                  <>
                    <em aria-hidden>·</em>
                    {album.meta}
                  </>
                ) : null}
              </div>
              {album.lede ? <p className="alp-lede">{album.lede}</p> : null}

              <div className="alp-actions">
                <AlbumPlay album={album} />
                <a className="pill ghost" href="#tracks">
                  الأغاني المتاحة
                </a>
              </div>

              <div className="alp-facts">
                <div>
                  <span>السنة</span>
                  <b>{album.year}</b>
                </div>
                <div>
                  <span>عدد الأغاني</span>
                  <b>
                    {album.continuous
                      ? `${ar(album.songCount)} أغانٍ في تسجيل واحد متصل`
                      : ar(album.songCount)}
                  </b>
                </div>
                <div>
                  <span>متاح للسماع</span>
                  <b>
                    {album.continuous ? "تسجيل متصل" : `${ar(playable)} من ${ar(album.songCount)}`}
                  </b>
                </div>
                <div>
                  <span>قائمة الأغاني</span>
                  <b>{album.complete ? "موثقة من الألبوم" : "بيانات ناقصة"}</b>
                </div>
              </div>
            </div>
          </div>

          <div className="alp-trkhead" id="tracks">
            <h2>الأغاني</h2>
            <span>{countLine(album)}</span>
          </div>

          <TrackRows album={album} />
        </div>
      </main>
      <PlayerDock />
      <SiteFooter />
    </>
  );
}
