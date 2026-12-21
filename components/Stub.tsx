import Link from "next/link";

export default function Stub({
  title,
  body,
  back = "/",
  backLabel = "الرئيسية",
  note,
}: {
  title: string;
  body: string;
  back?: string;
  backLabel?: string;
  note?: string;
}) {
  return (
    <main className="stub">
      <span className="eyebrow" style={{ color: "rgb(232 211 173 / .8)" }}>
        <i /><i /><i />
        صفحة تحت الإنشاء
      </span>
      <h1>{title}</h1>
      <p>{body}</p>
      {note && <p className="tagline">{note}</p>}
      <Link href={back} className="pill">{backLabel} ←</Link>
    </main>
  );
}
