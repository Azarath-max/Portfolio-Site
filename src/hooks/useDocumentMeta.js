import { useEffect } from "react";
import {
  getRouteJsonLd,
  getRouteMeta,
  notFoundMeta,
  SITE_URL,
} from "../data/seo.js";

const JSON_LD_ID = "route-jsonld";

function setMeta(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function setJsonLd(data) {
  const existing = document.getElementById(JSON_LD_ID);
  if (!data) {
    existing?.remove();
    return;
  }

  const tag = existing ?? document.createElement("script");
  tag.id = JSON_LD_ID;
  tag.type = "application/ld+json";
  tag.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(tag);
}

export default function useDocumentMeta(pathname) {
  useEffect(() => {
    const found = getRouteMeta(pathname);
    const resolved = found ? found.meta : notFoundMeta;

    document.title = resolved.title;
    setMeta("name", "description", resolved.description);
    setMeta("name", "robots", found ? "index, follow" : "noindex, follow");
    setMeta("property", "og:title", resolved.title);
    setMeta("property", "og:description", resolved.description);
    setMeta("name", "twitter:title", resolved.title);
    setMeta("name", "twitter:description", resolved.description);

    if (found) {
      const url =
        found.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${found.path}`;
      setCanonical(url);
      setMeta("property", "og:url", url);
    } else {
      // Never canonicalize an unknown URL to the homepage.
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    setJsonLd(getRouteJsonLd(pathname));
  }, [pathname]);
}
