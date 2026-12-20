// ------------------------------------------------------------------
// Per-route metadata. Read by useDocumentMeta() on every navigation
// and by scripts/prerender.mjs to write static HTML per route.
// Keep titles near 60 characters and descriptions near 155.
// ------------------------------------------------------------------

import { projects } from "./portfolioData.js";

export const SITE_URL = "https://panopio-dev.vercel.app";

export const routeMeta = {
  "/": {
    title: "John Gabriel Panopio — Junior Software Engineer",
    description:
      "Computer Engineering graduate building backend services and automation systems with Python, FastAPI, PostgreSQL, and AI integrations. Open to entry-level software roles and freelance automation work.",
  },
  "/about": {
    title: "About — John Gabriel Panopio",
    description:
      "Background and education of a Computer Engineering graduate focused on backend services, strict validation, deterministic processing, and maintainable software.",
  },
  "/experience": {
    title: "Experience — John Gabriel Panopio",
    description:
      "Hands-on experience in backend development, workflow automation, and technical support, with the responsibilities and tools used at each role.",
  },
  "/projects": {
    title: "Projects — John Gabriel Panopio",
    description:
      "Backend and automation projects: a FastAPI ticket triage service with tests and CI, and n8n and Make.com pipelines with input validation, routing, and error handling.",
  },
  "/skills": {
    title: "Skills — John Gabriel Panopio",
    description:
      "Python, FastAPI, PostgreSQL, Docker, React, and n8n — the tools used to build backend services, validated data pipelines, and automation workflows.",
  },
  "/resume": {
    title: "Résumé — John Gabriel Panopio",
    description:
      "One-page résumé: a Computer Engineering graduate with backend development, API, and workflow automation experience in Python and FastAPI.",
  },
  "/contact": {
    title: "Contact — John Gabriel Panopio",
    description:
      "Get in touch about entry-level backend and software engineering roles, freelance automation projects, or technical collaborations.",
  },
};

// Unknown URLs get a title and a noindex signal instead of the homepage metadata.
export const notFoundMeta = {
  title: "Page not found — John Gabriel Panopio",
  description: "This page does not exist.",
};

function firstSentence(text) {
  const match = text.match(/^[^.!?]*[.!?]/);
  return (match ? match[0] : text).trim();
}

function truncate(text, limit = 158) {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit + 1);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 0 ? space : limit).trimEnd()}…`;
}

export function projectMeta(project) {
  return {
    title: `${project.title} — John Gabriel Panopio`,
    description: truncate(firstSentence(project.summary)),
  };
}

// Normalize "/projects/" to "/projects" so lookups match the route table.
export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

// Returns { meta, path } for a known route, or null for a 404.
export function getRouteMeta(pathname) {
  const path = normalizePath(pathname);
  if (routeMeta[path]) return { meta: routeMeta[path], path };

  const match = path.match(/^\/projects\/([a-z0-9-]+)$/);
  if (match) {
    const project = projects.find((item) => item.slug === match[1]);
    if (project) return { meta: projectMeta(project), path };
  }

  return null;
}

// Every indexable URL, for the sitemap and the prerender step.
export function getAllPaths() {
  return [
    ...Object.keys(routeMeta),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];
}

// Structured data for routes that need more than the global Person block.
export function getRouteJsonLd(pathname) {
  const found = getRouteMeta(pathname);
  if (!found) return null;

  if (found.path === "/") {
    return {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "John Gabriel Panopio",
      url: `${SITE_URL}/`,
      description: routeMeta["/"].description,
      author: {
        "@type": "Person",
        name: "John Gabriel L. Panopio",
        url: `${SITE_URL}/`,
      },
    };
  }

  const match = found.path.match(/^\/projects\/([a-z0-9-]+)$/);
  if (!match) return null;

  const project = projects.find((item) => item.slug === match[1]);
  if (!project) return null;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: projectMeta(project).description,
    url: `${SITE_URL}${found.path}`,
    ...(project.link ? { codeRepository: project.link } : {}),
    keywords: project.techStack,
    author: {
      "@type": "Person",
      name: "John Gabriel L. Panopio",
      url: `${SITE_URL}/`,
    },
  };
}
