// Writes one static HTML file per route so non-JS scrapers (LinkedIn, X,
// Slack, Discord, WhatsApp) see the right title, description, and canonical.
// Vercel resolves existing files before applying the SPA rewrite in vercel.json.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  getAllPaths,
  getRouteJsonLd,
  getRouteMeta,
  SITE_URL,
} from "../src/data/seo.js";

const distDir = fileURLToPath(new URL("../dist/", import.meta.url));

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`prerender: expected tag not found (${pattern})`);
  }
  // Function form so $-sequences in the content are never interpreted.
  return html.replace(pattern, () => replacement);
}

function withMeta(html, meta, url, jsonLd) {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = replaceTag(
    html,
    /<meta[^>]*name="description"[^>]*>/,
    `<meta name="description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<link[^>]*rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${url}" />`,
  );
  html = replaceTag(
    html,
    /<meta[^>]*property="og:title"[^>]*>/,
    `<meta property="og:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta[^>]*property="og:description"[^>]*>/,
    `<meta property="og:description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<meta[^>]*property="og:url"[^>]*>/,
    `<meta property="og:url" content="${url}" />`,
  );
  html = replaceTag(
    html,
    /<meta[^>]*name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta[^>]*name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${description}" />`,
  );

  if (jsonLd) {
    // Escape "<" so the JSON can never close the script tag early.
    const payload = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
    html = html.replace(
      "</head>",
      () => `    <script id="route-jsonld" type="application/ld+json">${payload}</script>\n  </head>`,
    );
  }

  return html;
}

const template = await readFile(join(distDir, "index.html"), "utf8");
const paths = getAllPaths().filter((path) => path !== "/");

for (const path of paths) {
  const found = getRouteMeta(path);
  if (!found) throw new Error(`prerender: no metadata for ${path}`);

  const html = withMeta(
    template,
    found.meta,
    `${SITE_URL}${path}`,
    getRouteJsonLd(path),
  );
  const segments = path.split("/").filter(Boolean);
  const last = segments[segments.length - 1];
  const dir = join(distDir, ...segments);

  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
  // Flat form as well, so both /path and /path.html resolve on any host config.
  await writeFile(join(dirname(dir), `${last}.html`), html);
}

console.log(`prerender: wrote ${paths.length} routes`);
