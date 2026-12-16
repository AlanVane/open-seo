#!/usr/bin/env node

import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FEATURE_PAGE_SLUGS } from "../src/lib/feature-page-slugs.js";
import { FREE_TOOL_PATHS } from "../src/lib/free-tools/free-tool-paths.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DIST_DIR = join(__dirname, "../dist/client");
const BLOG_CONTENT_DIR = join(__dirname, "../content/blogs");
const DOCS_CONTENT_DIR = join(__dirname, "../content/docs");
const LIBRARY_ROUTES_DIR = join(__dirname, "../src/routes/_marketing/library");
const MARKETING_ZH_ROUTES_DIR = join(
  __dirname,
  "../src/routes/_marketing/zh-cn",
);

const DEFAULT_SITE_URL = "https://seodeck.dev";
const SITE_URL = (process.env.SITE_URL ?? DEFAULT_SITE_URL).replace(/\/+$/, "");

// Docs languages; English is the source language at unprefixed /docs URLs,
// each other locale lives under /<locale>/docs. A localized URL is only a
// real page once a sibling `<name>.<locale>.<ext>` translation file exists.
const DOCS_TRANSLATED_LOCALES = ["zh-cn"];
const HREFLANG_BY_LOCALE = { "zh-cn": "zh-CN" };

const STATIC_PATHS = [
  "/",
  "/pricing",
  "/privacy",
  "/terms-and-conditions",
  "/partner-terms",
  "/blogs",
  "/docs",
  "/features",
  "/features/mcp",
  "/tools",
  "/open-source-seo",
  "/about",
  "/careers",
  "/careers/head-of-seo-and-education",
  "/why-openseo",
  "/google-search-console-mcp",
  "/keyword-research-mcp",
  "/semrush-alternative",
  "/semrush-pricing",
  "/ahrefs-alternative",
  "/ahrefs-pricing",
  "/ahrefs-free-trial",
  "/openseo-vs-dataforseo",
  "/roadmap",
  "/support",
  ...Object.values(FEATURE_PAGE_SLUGS).map((slug) => `/features/${slug}`),
  ...Object.values(FREE_TOOL_PATHS),
];

/**
 * Walks a content directory and returns source entries. When `locales` is
 * non-empty, a file named `<name>.<locale>.<ext>` is a translation of
 * `<name>.<ext>`: translation files are skipped, and each source entry lists
 * the translations found next to it.
 */
function getContentEntries(
  contentDir,
  basePath,
  locales = [],
  dir = contentDir,
  segments = [],
) {
  if (!existsSync(dir)) {
    return [];
  }

  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".")) {
      return [];
    }

    const entryPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      return getContentEntries(contentDir, basePath, locales, entryPath, [
        ...segments,
        entry.name,
      ]);
    }

    if (!entry.isFile() || !/\.(md|mdx)$/i.test(entry.name)) {
      return [];
    }

    const slug = entry.name.replace(/\.(md|mdx)$/i, "");
    const localeSuffix = locales.find((locale) => slug.endsWith(`.${locale}`));

    // Translations are discovered from their source entry instead.
    if (localeSuffix) {
      return [];
    }

    const pathSegments = slug === "index" ? segments : [...segments, slug];
    const path =
      pathSegments.length > 0
        ? `${basePath}/${pathSegments.join("/")}`
        : basePath;

    const translations = locales.flatMap((locale) => {
      const translatedName = entry.name.replace(
        /\.(md|mdx)$/i,
        (ext) => `.${locale}${ext}`,
      );
      const translatedPath = join(dir, translatedName);
      if (!existsSync(translatedPath)) {
        return [];
      }
      return [
        {
          locale,
          path: `/${locale}${path}`,
          lastmod: statSync(translatedPath).mtime.toISOString(),
        },
      ];
    });

    return [
      {
        path,
        lastmod: statSync(entryPath).mtime.toISOString(),
        translations,
      },
    ];
  });
}

function getLibraryPaths(dir = LIBRARY_ROUTES_DIR, segments = []) {
  if (!existsSync(dir)) {
    return [];
  }

  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".")) {
      return [];
    }

    if (entry.isDirectory()) {
      return getLibraryPaths(join(dir, entry.name), [...segments, entry.name]);
    }

    if (!entry.isFile() || !/\.tsx$/i.test(entry.name)) {
      return [];
    }

    const slug = entry.name.replace(/\.tsx$/i, "");
    const pathSegments = slug === "index" ? segments : [...segments, slug];

    return [
      pathSegments.length > 0
        ? `/library/${pathSegments.join("/")}`
        : "/library",
    ];
  });
}

/**
 * Walks the localized marketing routes directory. Every route file there is a
 * real page under /zh-cn, and its English counterpart drops the /zh-cn prefix.
 */
function getZhMarketingPaths(dir = MARKETING_ZH_ROUTES_DIR, segments = []) {
  if (!existsSync(dir)) {
    return [];
  }

  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".")) {
      return [];
    }

    if (entry.isDirectory()) {
      return getZhMarketingPaths(join(dir, entry.name), [
        ...segments,
        entry.name,
      ]);
    }

    if (!entry.isFile() || !/\.tsx$/i.test(entry.name)) {
      return [];
    }

    const slug = entry.name.replace(/\.tsx$/i, "");
    const pathSegments = slug === "index" ? segments : [...segments, slug];
    const tail = pathSegments.length > 0 ? `/${pathSegments.join("/")}` : "";

    return [`/zh-cn${tail}`];
  });
}

function toCanonicalUrl(path) {
  if (path === "/") {
    return `${SITE_URL}/`;
  }

  return `${SITE_URL}${path.replace(/\/+$/, "")}`;
}

/** hreflang xhtml links shared by every URL of a language cluster. */
function hreflangCluster(enPath, translations) {
  return [
    { hreflang: "en", href: enPath },
    ...translations.map((translation) => ({
      hreflang: HREFLANG_BY_LOCALE[translation.locale] ?? translation.locale,
      href: translation.path,
    })),
    { hreflang: "x-default", href: enPath },
  ].map(
    ({ hreflang, href }) =>
      `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${toCanonicalUrl(href)}"/>`,
  );
}

function main() {
  if (!existsSync(DIST_DIR) || !statSync(DIST_DIR).isDirectory()) {
    throw new Error(`Build output directory does not exist: ${DIST_DIR}`);
  }

  const entries = new Map();
  const hreflangLinks = new Map();

  for (const path of [...STATIC_PATHS, ...getLibraryPaths()]) {
    entries.set(path, { path, lastmod: null });
  }

  // Localized marketing pages: every zh-cn route mirrors an English page one
  // prefix up, so both sides share a hreflang cluster.
  for (const path of getZhMarketingPaths()) {
    const enPath = path.replace(/^\/zh-cn(?=\/|$)/, "") || "/";
    const cluster = hreflangCluster(enPath, [{ locale: "zh-cn", path }]);
    entries.set(path, { path, lastmod: null });
    hreflangLinks.set(path, cluster);
    if (entries.has(enPath)) {
      hreflangLinks.set(enPath, cluster);
    }
  }

  const contentEntries = [
    ...getContentEntries(BLOG_CONTENT_DIR, "/blogs", DOCS_TRANSLATED_LOCALES),
    ...getContentEntries(DOCS_CONTENT_DIR, "/docs", DOCS_TRANSLATED_LOCALES),
  ];
  for (const entry of contentEntries) {
    entries.set(entry.path, entry);
    if (entry.translations.length === 0) continue;

    const cluster = hreflangCluster(entry.path, entry.translations);
    hreflangLinks.set(entry.path, cluster);
    for (const translation of entry.translations) {
      entries.set(translation.path, translation);
      hreflangLinks.set(translation.path, cluster);
    }
  }

  // The docs index has localized chrome, so /zh-cn/docs is a real page even
  // though no index content file backs it.
  entries.set("/zh-cn/docs", { path: "/zh-cn/docs", lastmod: null });
  const docsIndexCluster = hreflangCluster("/docs", [
    { locale: "zh-cn", path: "/zh-cn/docs" },
  ]);
  hreflangLinks.set("/docs", docsIndexCluster);
  hreflangLinks.set("/zh-cn/docs", docsIndexCluster);

  const sorted = Array.from(entries.values()).sort((a, b) =>
    toCanonicalUrl(a.path).localeCompare(toCanonicalUrl(b.path)),
  );

  const sitemapBody = sorted
    .map(({ path, lastmod }) => {
      const loc = toCanonicalUrl(path);
      const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
      const links = hreflangLinks.get(path);
      const linksTag = links ? `\n${links.join("\n")}` : "";
      return `  <url>\n    <loc>${loc}</loc>${linksTag}${lastmodTag}\n  </url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapBody}\n</urlset>\n`;

  const sitemapPath = join(DIST_DIR, "sitemap.xml");
  writeFileSync(sitemapPath, sitemapXml);

  console.log(`Generated sitemap with ${sorted.length} URLs at ${sitemapPath}`);
}

main();
