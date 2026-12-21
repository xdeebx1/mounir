import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Songs from "@/components/Songs";
import Life from "@/components/Life";
import Albums from "@/components/Albums";
import Stage from "@/components/Stage";
import Road from "@/components/Road";
import Words from "@/components/Words";
import SiteFooter from "@/components/SiteFooter";
import PlayerDock from "@/components/PlayerDock";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Songs />
        <Life />
        <Albums />
        <Stage />
        <Road />
        <Words />
      </main>
      <PlayerDock />
      <SiteFooter />
    </>
  );
}
