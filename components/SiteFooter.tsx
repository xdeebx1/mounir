import Link from "next/link";
import { FOOTER } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="footer" data-dark>
      <div className="patternband" aria-hidden />
      <div className="wrap top">
        <div>
          <div className="name">{FOOTER.name}</div>
          <div className="dates">{FOOTER.dates}</div>
          <p className="note">{FOOTER.note}</p>
        </div>
        <div>
          <p className="note" style={{ marginTop: 0 }}>{FOOTER.sourcesNote}</p>
          <Link href="/sources" className="srclink">
            {FOOTER.sourcesLink} <span aria-hidden>←</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
