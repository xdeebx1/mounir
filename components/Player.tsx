"use client";
import { useEffect, useRef, useState } from "react";
import { attach, getState, play, seek, setVolume, stop, subscribe, toggle, type Track } from "@/lib/player";

/**
 * «الأسطوانة» — the record, not a bar.
 * Anatomy: navy disc with 1px sand grooves, inner hairline ring, the sleeve as a
 * circular label at 52%, title in Serif 900 with «الألبوم · السنة», one gold
 * circular action. The arc 6px outside the disc is the only progress readout.
 *
 * In the dock it is a small pill: the record, the title, play, seek, volume and
 * a close control, nothing else, centred at the bottom of the screen.
 */
const mmss = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "٠:٠٠";
  const m = Math.floor(s / 60);
  const ss = String(Math.floor(s % 60)).padStart(2, "0");
  return `${String(m).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])}:${ss.replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])}`;
};

export default function Player({ dock = false }: { dock?: boolean }) {
  const [s, setS] = useState(getState());
  const ref = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Only the hidden host owns the <audio>; the dock would otherwise attach
    // null and detach the element it is supposed to be driving.
    if (!dock) attach(ref.current);
    return subscribe(setS);
  }, [dock]);

  if (!dock) {
    // Hidden host in the layout: owns the <audio> so a song keeps playing
    // while he moves between pages.
    return <audio ref={ref} preload="none" />;
  }

  const t: Track | null = s.track;
  if (!t) return null;
  const off = Boolean(s.failed);
  const blocked = Boolean(s.blocked && !s.failed);
  const pct = !off && s.duration > 0 ? Math.min(1, s.elapsed / s.duration) : 0;
  const R = 52;
  const C = 2 * Math.PI * R;
  const cls = off ? "vp--off" : "vp--on";

  return (
    <div className={`vp ${cls}`} aria-live="polite">
      <div className="vp-disc">
        <svg className="vp-arc" viewBox="0 0 120 120" aria-hidden>
          <circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            stroke={off ? "var(--sand)" : "rgb(232 211 173 / .22)"}
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeDasharray={off ? "2 6" : undefined}
          />
          {!off && (
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke="var(--sun)"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeDasharray={`${C * pct} ${C}`}
            />
          )}
        </svg>
        <div className="vp-plate">
          <div className="vp-label">
            {t.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={t.cover} alt={t.album} loading="lazy" decoding="async" />
            ) : (
              <span className="vp-label--none" />
            )}
          </div>
        </div>
      </div>

      <div className="vp-body">
        <div className="vp-meta">
          <div className="vp-title">{t.title}</div>
          <div className="vp-sub">
            {off ? "مفيش ملف صوتي" : blocked ? "المتصفح منع التشغيل — دوس تشغيل" : `${t.album} · ${t.year}`}
          </div>
        </div>

        <div className="vp-seek">
          <span className="vp-t">{mmss(s.elapsed)}</span>
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(pct * 1000)}
            onChange={(e) => seek(Number(e.target.value) / 1000)}
            aria-label="موضع الأغنية"
            disabled={off || !s.duration}
            style={{ ["--pct" as string]: `${pct * 100}%` }}
          />
          <span className="vp-t">{mmss(s.duration)}</span>
        </div>
      </div>

      <div className="vp-tools">
        {off ? (
          <button className="vp-act" disabled aria-label="مفيش ملف صوتي" />
        ) : (
          <button className="vp-act" onClick={toggle} aria-label={s.playing ? "وقف" : "شغّل"}>
            {s.playing ? (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
                <rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <path d="M3 1.6 L10.2 6 L3 10.4Z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
        <label className="vp-vol">
          <span className="sr-only">الصوت</span>
          <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden>
            <path d="M3 6h2.4L9 3.2v9.6L5.4 10H3z" fill="currentColor" />
          </svg>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(s.volume * 100)}
            onChange={(e) => setVolume(Number(e.target.value) / 100)}
            aria-label="مستوى الصوت"
            style={{ ["--pct" as string]: `${s.volume * 100}%` }}
          />
        </label>
        <button className="vp-x" onClick={stop} aria-label="اقفل المشغّل" title="اقفل">
          <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
