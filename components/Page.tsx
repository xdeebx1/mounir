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
  title,
}: {
  children: React.ReactNode;
  bare?: boolean;
  /** the page's one h1, when the section's own heading is an h2 */
  title?: string;
}) {
  return (
    <>
      <Nav />
      <main className={bare ? "dz" : "dz pg"}>
        {title ? <h1 className="sr-only">{title}</h1> : null}
        {children}
      </main>
      <PlayerDock />
      <SiteFooter />
      <Motion />
    </>
  );
}
