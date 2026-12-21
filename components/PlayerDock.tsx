import Player from "@/components/Player";

/** The record, in the flow at the foot of the page: it reserves its own space
 *  and never covers a heading, a row or the hero. */
export default function PlayerDock() {
  return (
    <div className="dockstrip">
      <div className="inner">
        <Player dock />
      </div>
    </div>
  );
}
