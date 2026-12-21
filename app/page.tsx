import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Songs from "@/components/Songs";
import LifeSec from "@/components/design/LifeSec";
import AlbumsSec from "@/components/design/AlbumsSec";
import StageSec from "@/components/design/StageSec";
import RoadSec from "@/components/design/RoadSec";
import WordsSec from "@/components/design/WordsSec";
import SourcesSec from "@/components/design/SourcesSec";
import SiteFooter from "@/components/SiteFooter";
import PlayerDock from "@/components/PlayerDock";
import Motion from "@/components/Motion";
import { SECTIONS, SITE, SITE_URL } from "@/lib/seo";


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE.personAr,
      alternateName: SITE.personEn,
      birthDate: SITE.born,
      deathDate: SITE.died,
      birthPlace: { "@type": "Place", name: SITE.bornPlace },
      jobTitle: "مغني وملحّن وممثل",
      description: "مغني وملحّن مصري من النوبة، من أشهر أصوات الأغنية المصرية.",
      inLanguage: "ar",
      url: SITE_URL
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: SITE.nameAr,
      inLanguage: "ar",
      about: { "@id": `${SITE_URL}/#person` },
      description: SITE.description,
      publisher: { "@type": "Organization", name: "أرشيف محمد منير" }
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#page`,
      url: SITE_URL,
      name: SITE.title,
      isPartOf: { "@id": `${SITE_URL}/#site` },
      inLanguage: "ar",
      about: { "@id": `${SITE_URL}/#person` },
      description: SITE.description,
      isAccessibleForFree: true,
      hasPart: SECTIONS.map((s) => ({
        "@type": "WebPageElement",
        name: s.name,
        description: s.desc,
        url: `${SITE_URL}/#${s.id}`
      }))
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Motion />
      <Nav />
      <main className="dz">
        <Hero />
        <Songs />
        <LifeSec />
        <AlbumsSec />
        <StageSec />
        <RoadSec />
        <WordsSec />
        <SourcesSec />
      </main>
      <PlayerDock />
      <SiteFooter />
    </>
  );
}
