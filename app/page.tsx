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

export default function Home() {
  return (
    <>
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
