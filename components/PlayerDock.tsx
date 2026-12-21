"use client";
import { useEffect, useState } from "react";
import Player from "@/components/Player";
import { subscribe } from "@/lib/player";

/** The dock only exists once something is playing. Before that it renders
 *  nothing at all, so no empty bar sits over the foot of any page. */
export default function PlayerDock() {
  const [has, setHas] = useState(false);
  useEffect(() => subscribe((s) => setHas(Boolean(s.track) && !s.track?.ambient)), []);
  if (!has) return null;
  return (
    <div className="dockstrip">
      <div className="inner">
        <Player dock />
      </div>
    </div>
  );
}
