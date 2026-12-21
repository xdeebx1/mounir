import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./design-all.css";
import Player from "@/components/Player";
import { SITE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE.title, template: "%s — محمد منير" },
  description: SITE.description,
  applicationName: SITE.nameAr,
  alternates: { canonical: "/" },
  keywords: ["محمد منير", "منير", "الكينج", "أغاني محمد منير", "Mohamed Mounir", "Nubian music", "أسوان"],
  authors: [{ name: "أرشيف محمد منير" }],
  creator: "أرشيف محمد منير",
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "profile",
    locale: "ar_EG",
    url: SITE_URL,
    siteName: SITE.nameAr,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.shareAlt }]
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/og.jpg"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#061c27"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* The hero's wordmark is live text in Mirza; preloading it means the
            name is painted in its own face on the first frame, with no flash of
            a fallback and no invisible-text wait. */}
        <link
          rel="preload"
          href="/fonts/mirza-wm.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Set before the first paint so the hero's start state and the
            paragraph's faint words are there from the beginning, not applied
            over an already-painted page after hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.motion='on'}}catch(e){}",
          }}
        />
      </head>
      <body>
        <Player />
        {children}
      </body>
    </html>
  );
}
