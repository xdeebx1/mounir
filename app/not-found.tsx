import Link from "next/link";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import { NAV_LINKS } from "@/lib/nav";

export const metadata = { title: "الصفحة مش موجودة" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="dz pg nf">
        <div className="wrap">
          <span className="eyebrow">٤٠٤</span>
          <h1 className="h2">الصفحة مش موجودة</h1>
          <p className="nf__lede">
            العنوان ده مش على الموقع. من هنا تقدر ترجع لأي قسم.
          </p>
          <div className="nf__links">
            <Link href="/">الرئيسية</Link>
            {NAV_LINKS.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
            <Link href="/sources">المصادر</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
