import type { Metadata } from "next";

/**
 * Per-page title, description and link-preview text (29 Dec 2026). Every page used to share the site-wide
 * title and description, so browser tabs, bookmarks, Google results and shared links all looked the same.
 * The share image (public/og-image.png, 1200 x 630) is set on every page explicitly: a page's own openGraph
 * object replaces the root one, so an image set only at the root would be dropped.
 */
export const shareImage = {
  alt: "HYBR: Build ideas faster, smarter. A Tribe of Dynamic Doers, Building What's Next.",
  height: 630,
  type: "image/png",
  url: "/og-image.png",
  width: 1200,
};

export function pageMeta(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | HYBR`;
  return {
    alternates: { canonical: path },
    description,
    openGraph: { description, images: [shareImage], siteName: "HYBR", title: fullTitle, type: "website", url: path },
    title,
    twitter: { card: "summary_large_image", description, images: [shareImage.url], title: fullTitle },
  };
}
