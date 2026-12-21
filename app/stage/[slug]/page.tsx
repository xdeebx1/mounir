import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Page from "@/components/Page";
import { KIND_LABEL, WORKS, workBySlug } from "@/lib/stage";
import { SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const w = workBySlug(slug);
  if (!w) return {};
  const kind = KIND_LABEL[w.kind];
  const desc = `${w.title} — ${kind}${w.year ? ` · ${w.year}` : ""} لمحمد منير.`;
  return {
    title: w.title,
    description: desc,
    alternates: { canonical: `/stage/${w.slug}` },
    openGraph: {
      type: "article",
      locale: "ar_EG",
      title: `${w.title} — ${kind}`,
      description: desc,
      url: `${SITE_URL.replace(/\/$/, "")}/stage/${w.slug}`,
      images: w.img ? [{ url: w.img }] : [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workBySlug(slug);
  if (!w) notFound();

  const kind = KIND_LABEL[w.kind];
  const imageLabel = w.noShot ? "مفيش صورة متاحة" : w.alt ? w.alt : "بوستر العمل";

  return (
    <Page bare>
      <div className="alp wrk">
        <div className="wrap">
          <div className="alp-top">
            <Link href="/stage" className="alp-back">
              <span aria-hidden>›</span> السينما
            </Link>
          </div>

          <div className="alp-head">
            <div className="alp-cover wrk-cover">
              {w.img ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={w.img} alt={w.alt ?? `${kind} ${w.title}`} />
              ) : (
                <div className="alp-typo wrk-typo">
                  <span className="badge">{w.noShot}</span>
                  <span className="name">{w.title}</span>
                  {w.year ? <span className="yr">{w.year}</span> : null}
                </div>
              )}
            </div>

            <div className="alp-text">
              <span className="eyebrow">
                <i />
                <i />
                <i />
                {kind}
              </span>
              <h1 className="alp-h1">{w.title}</h1>
              <span className="alp-dia" aria-hidden>
                ◆ ◆
              </span>
              <div className="alp-meta">
                <b>{w.year ?? kind}</b>
                <em aria-hidden>·</em>
                {kind}
              </div>
              {w.note ? <p className="alp-lede">{w.note}</p> : null}

              <div className="alp-facts">
                <div>
                  <span>السنة</span>
                  <b>{w.year ?? "بيانات ناقصة"}</b>
                </div>
                <div>
                  <span>النوع</span>
                  <b>{kind}</b>
                </div>
                <div>
                  <span>الصورة</span>
                  <b>{imageLabel}</b>
                </div>
                <div>
                  <span>المصدر</span>
                  <b>
                    {w.source ? (
                      <a
                        className="alp-link"
                        href={w.source}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        صفحة العمل
                      </a>
                    ) : (
                      "بيانات ناقصة"
                    )}
                  </b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}
