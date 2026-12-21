import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import PlayerDock from "@/components/PlayerDock";
import SiteFooter from "@/components/SiteFooter";

/** One page per section: the design's nav, the section itself, the player and
 *  the footer. `main.pg` clears the fixed nav so no page starts under it; a
 *  page whose own block already clears the nav passes `bare`. */
export default function Page({
  children,
  bare = false,
}: {
  children: React.ReactNode;
  bare?: boolean;
}) {
  return (
    <>
      <Nav />
      <main className={bare ? "dz" : "dz pg"}>{children}</main>
      <PlayerDock />
      <SiteFooter />
      <Motion />
    </>
  );
}
