import { useEffect } from "react";

type Meta = {
  title: string;
  description?: string;
  /** Absolute URL preferred; relative paths are resolved against https://timeglobaltech.com. */
  ogImage?: string;
  ogType?: "website" | "article";
  canonical?: string;
  noIndex?: boolean;
};

const SITE = "Time Global Tech";
const SITE_ORIGIN = "https://timeglobaltech.com";
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/og-image.png`;

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}

function normalizeCanonical(canonical?: string): string {
  if (canonical) {
    const clean = canonical.replace(/\/+$/, "");
    return clean === SITE_ORIGIN ? `${SITE_ORIGIN}/` : clean;
  }
  const pathname = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
  return pathname === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${pathname}`;
}

function resolveOgImage(ogImage?: string): string {
  if (!ogImage) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(ogImage)) return ogImage;
  return `${SITE_ORIGIN}${ogImage.startsWith("/") ? "" : "/"}${ogImage}`;
}

/**
 * Per-page titles, canonical URLs, Open Graph, and Twitter cards.
 */
export function usePageMeta({ title, description, ogImage, ogType = "website", canonical, noIndex }: Meta) {
  useEffect(() => {
    const full = title.includes(SITE) ? title : `${title} | ${SITE}`;
    document.title = full;
    setMeta("property", "og:title", full);
    setMeta("name", "twitter:title", full);
    setMeta("property", "og:site_name", SITE);
    setMeta("property", "og:type", ogType);

    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:description", description);
    }

    const absImage = resolveOgImage(ogImage);
    setMeta("property", "og:image", absImage);
    setMeta("name", "twitter:image", absImage);
    setMeta("name", "twitter:card", "summary_large_image");

    const canonicalUrl = normalizeCanonical(canonical);
    setMeta("property", "og:url", canonicalUrl);
    setCanonical(canonicalUrl);

    setMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");
  }, [title, description, ogImage, ogType, canonical, noIndex]);
}
