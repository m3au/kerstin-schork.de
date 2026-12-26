import type { Metadata } from "next";
import { withBasePath } from "@/lib/paths";
import { SITE } from "@/lib/site";

const SHARED_OG_IMAGE = {
  url: withBasePath("/og.jpg"),
  width: 1200,
  height: 630,
  alt: "Kerstin Schork, mobile Wundberatung und Wundversorgung Miltenberg",
};

export const PUBLIC_ORIGIN = `https://${SITE.domain}` as const;

/** Crawlable HTML routes (trailing slash matches static export). */
export const SITE_ROUTES = [
  { path: "/", changeFreq: "weekly" as const, priority: 1 },
  { path: "/impressum/", changeFreq: "yearly" as const, priority: 0.3 },
  { path: "/datenschutz/", changeFreq: "yearly" as const, priority: 0.3 },
  { path: "/barrierefreiheit/", changeFreq: "yearly" as const, priority: 0.3 },
] as const;

export const DEFAULT_DESCRIPTION =
  "ICW-zertifizierte Wundexpertin und examinierte Altenpflegefachkraft. Mobile private Wundberatung und Wundversorgung zu Hause im Landkreis Miltenberg – Miltenberg, Amorbach & Umgebung. Termine nach Vereinbarung.";

export const HOME_TITLE =
  "Wundberatung Miltenberg · Mobile Wundversorgung · Kerstin Schork · ICW-Wundexpertin";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${PUBLIC_ORIGIN}${normalized}`;
}

export function pageMetadata(
  path: string,
  title: string,
  options?: { description?: string },
): Metadata {
  const canonical = absoluteUrl(path);
  const ogTitle = `${title} · ${SITE.name}`;
  return {
    title,
    ...(options?.description ? { description: options.description } : {}),
    alternates: {
      canonical,
      languages: { "de-DE": canonical },
    },
    openGraph: {
      title: ogTitle,
      description: options?.description ?? DEFAULT_DESCRIPTION,
      url: canonical,
      locale: "de_DE",
      siteName: SITE.name,
      type: "website",
      images: [SHARED_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: options?.description ?? DEFAULT_DESCRIPTION,
      images: [{ url: withBasePath("/og.jpg"), alt: SHARED_OG_IMAGE.alt }],
    },
  };
}

export function homePageMetadata(): Metadata {
  const canonical = absoluteUrl("/");
  return {
    title: HOME_TITLE,
    alternates: {
      canonical,
      languages: { "de-DE": canonical },
    },
    openGraph: {
      title: "Kerstin Schork · Wundberatung & mobile Wundversorgung Miltenberg",
      description: DEFAULT_DESCRIPTION,
      url: canonical,
      locale: "de_DE",
      siteName: SITE.name,
      type: "website",
      images: [SHARED_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: "Kerstin Schork · Wundberatung Miltenberg",
      description: DEFAULT_DESCRIPTION,
      images: [{ url: withBasePath("/og.jpg"), alt: SHARED_OG_IMAGE.alt }],
    },
  };
}

export const rootSiteMetadata: Metadata = {
  metadataBase: new URL(PUBLIC_ORIGIN),
  title: {
    default: HOME_TITLE,
    template: "%s · Kerstin Schork",
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: SITE.name }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    siteName: SITE.name,
    locale: "de_DE",
    type: "website",
    emails: [SITE.email],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  other: {
    "geo.region": "DE-BY",
    "geo.placename": "Miltenberg",
  },
};