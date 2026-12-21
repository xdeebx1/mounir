import type { Metadata, Viewport } from "next";
import "./globals.css";
import Player from "@/components/Player";

export const metadata: Metadata = {
  title: "محمد منير — الكينج",
  description:
    "موقع تذكاري لمحمد منير: صوت النوبة اللي غنّى مصر كلها. الأغاني، الألبومات، السينما، والمشوار.",
  metadataBase: new URL("https://mounir.example"),
  openGraph: {
    title: "محمد منير — الكينج",
    description: "صوت النوبة اللي غنّى مصر كلها — ١٩٥٤ / ٢٠٢٦",
    type: "website",
    locale: "ar_EG",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#061c27",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Player />
        {children}
      </body>
    </html>
  );
}
