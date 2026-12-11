#!/usr/bin/env node

// Report on docs translation coverage against the source English docs.
// Informational only: always exits 0 so it can run in CI without blocking.

import { readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DOCS_CONTENT_DIR = join(__dirname, "../content/docs");
const DOCS_TRANSLATED_LOCALES = ["zh-cn"];

/**
 * Parses a docs content file name into { slug, locale }: "mcp.zh-cn.mdx" is
 * the zh-cn translation of slug "mcp"; "mcp.mdx" is the English source.
 */
export function parseDocFileName(fileName) {
  const match = /^(.+)\.(md|mdx)$/i.exec(fileName);
  if (!match) return null;

  const fullName = match[1];
  for (const locale of DOCS_TRANSLATED_LOCALES) {
    const suffix = `.${locale}`;
    if (fullName.toLowerCase().endsWith(suffix)) {
      return { slug: fullName.slice(0, -suffix.length), locale };
    }
  }
  return { slug: fullName, locale: null };
}

/**
 * Translation coverage of one directory of doc files. Returns one entry per
 * English source file, with a null translation when the locale is missing and
 * a stale flag when the translation file is older than the source.
 */
export function translationCoverage(files) {
  // Sources and translations share the slug ("mcp.mdx" vs "mcp.zh-cn.mdx"),
  // so they are kept in separate maps instead of one keyed by slug.
  const sources = new Map();
  const translations = new Map();
  for (const [path, mtime] of files) {
    const parsed = parseDocFileName(path.split("/").pop() ?? path);
    if (!parsed) continue;
    const entry = { path, mtime };
    if (parsed.locale) {
      translations.set(`${parsed.slug}.${parsed.locale}`, entry);
    } else {
      sources.set(parsed.slug, entry);
    }
  }

  return Array.from(sources.entries())
    .filter(([slug]) => slug !== "meta")
    .map(([slug, source]) => {
      const translatedLocale = DOCS_TRANSLATED_LOCALES.find((locale) =>
        translations.has(`${slug}.${locale}`),
      );
      const translation = translatedLocale
        ? translations.get(`${slug}.${translatedLocale}`)
        : undefined;
      return {
        slug,
        path: source.path,
        translatedLocales: translatedLocale ? [translatedLocale] : [],
        staleLocales:
          translation && translation.mtime < source.mtime
            ? [translatedLocale]
            : [],
      };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}

export function formatReport(coverage, locale = DOCS_TRANSLATED_LOCALES[0]) {
  const missing = coverage.filter(
    (entry) => !entry.translatedLocales.includes(locale),
  );
  const stale = coverage.filter((entry) => entry.staleLocales.includes(locale));
  const translated = coverage.length - missing.length;

  const lines = [
    `Docs translation coverage (${locale}): ${translated}/${coverage.length}`,
  ];
  for (const entry of stale) {
    lines.push(`stale (source newer than translation): ${entry.path}`);
  }
  for (const entry of missing) {
    lines.push(`missing: ${entry.path}`);
  }
  return lines.join("\n");
}

function collectFiles(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const entryPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(entryPath, files);
    } else if (/\.(md|mdx)$/i.test(entry.name)) {
      files.push([entryPath, statSync(entryPath).mtimeMs]);
    }
  }
  return files;
}

function main() {
  const coverage = translationCoverage(collectFiles(DOCS_CONTENT_DIR));
  console.log(formatReport(coverage));
}

main();
