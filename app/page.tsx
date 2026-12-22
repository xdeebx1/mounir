import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import KingSection from "@/components/KingSection";
import HomeStory from "@/components/HomeStory";
import SiteFooter from "@/components/SiteFooter";
import PlayerDock from "@/components/PlayerDock";
import Motion from "@/components/Motion";
import { SECTIONS, SITE, SITE_URL } from "@/lib/seo";
import { NAV_LINKS } from "@/lib/nav";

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
        url: NAV_LINKS.find((n) => s.id === n.href.slice(1))
          ? `${SITE_URL}${NAV_LINKS.find((n) => s.id === n.href.slice(1))!.href}`
          : `${SITE_URL}/#${s.id}`
      }))
    }
  ]
};

/* The home page is the hero, the story, and him: no song list, every other
   section is its own page now. */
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
        <HomeStory />
        <KingSection />
      </main>
      <PlayerDock />
      <SiteFooter />
    </>
  );
}
