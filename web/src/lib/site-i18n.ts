/**
 * Site-wide languages, shared by the docs tree and marketing pages. English
 * URLs stay unprefixed; every other language lives under /<locale>/... so
 * search engines see each language as its own URL.
 */
export const SITE_DEFAULT_LOCALE = "en";
export const SITE_TRANSLATED_LOCALES = ["zh-cn"] as const;

import { FREE_TOOL_PATHS } from "@/lib/free-tools/free-tool-paths";

export type SiteLocale =
  | typeof SITE_DEFAULT_LOCALE
  | (typeof SITE_TRANSLATED_LOCALES)[number];

export const SITE_LOCALES = [
  SITE_DEFAULT_LOCALE,
  ...SITE_TRANSLATED_LOCALES,
] as const;

/** Locale for a pathname: the first segment when it names a translated locale. */
export function localeFromPath(path: string): SiteLocale {
  for (const locale of SITE_TRANSLATED_LOCALES) {
    if (path === `/${locale}` || path.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return SITE_DEFAULT_LOCALE;
}

/** BCP 47 tag used for hreflang and <html lang>. */
export function hreflangForLocale(locale: SiteLocale): string {
  return locale === "zh-cn" ? "zh-CN" : "en";
}

/** BCP 47 <html lang> value for the first path segment, defaulting to English. */
export function htmlLangFromPath(path: string): string {
  return hreflangForLocale(localeFromPath(path));
}

/** The other site locale, which is what a language switch points at. */
export function otherLocale(locale: SiteLocale): SiteLocale {
  return (
    SITE_LOCALES.find((candidate) => candidate !== locale) ??
    SITE_DEFAULT_LOCALE
  );
}

/** What each language calls itself, in that language. */
export const LOCALE_NAMES: Record<SiteLocale, string> = {
  en: "English",
  "zh-cn": "中文",
};

/**
 * Marketing pages that exist in every site locale. Links to them get the
 * locale prefix; everything else (blog, library, legal) keeps the English
 * URL so we never link to a page that doesn't exist.
 *
 * Only pages whose localized route already ships may be listed here: the
 * prerender crawler follows these links, so a listed path without a route
 * fails the build. Add each path back when its /zh-cn route lands.
 */
const SITE_TRANSLATED_HREFS = new Set([
  "/",
  "/pricing",
  "/about",
  "/why-openseo",
  "/open-source-seo",
  "/roadmap",
  "/support",
  "/ahrefs-alternative",
  "/ahrefs-pricing",
  "/ahrefs-free-trial",
  "/keyword-research-mcp",
  "/semrush-alternative",
  "/semrush-pricing",
  "/google-search-console-mcp",
  "/openseo-vs-dataforseo",
  ...Object.values(FREE_TOOL_PATHS),
  "/tools",
  "/careers",
  "/careers/head-of-seo-and-education",
  "/library",
]);

const SITE_TRANSLATED_HREF_TREES = [
  "/docs",
  "/features",
  "/blogs",
  "/library/keyword-research",
  "/library/competitive-analysis",
  "/library/site-audit",
  "/library/rank-tracking",
  "/library/link-building",
  "/library/ai-visibility",
  "/library/ai-agent-seo",
];

/** Whether a marketing page exists in every site locale. */
export function isTranslatedPage(path: string): boolean {
  return (
    SITE_TRANSLATED_HREFS.has(path) ||
    SITE_TRANSLATED_HREF_TREES.some(
      (tree) => path === tree || path.startsWith(`${tree}/`),
    )
  );
}

/** Localized URL of an internal marketing or docs link. */
export function siteHref(href: string, locale: SiteLocale): string {
  if (locale === SITE_DEFAULT_LOCALE) return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const [path, ...fragments] = href.split("#");
  const fragment = fragments.length > 0 ? `#${fragments.join("#")}` : "";
  if (!isTranslatedPage(path)) return href;
  return `/${locale}${path === "/" ? "" : path}${fragment}`;
}

/**
 * URL of the same page in another locale, read from a path that may already
 * carry a locale prefix. Undefined when that page has no translation: the
 * switch would only land on the English page again.
 */
export function localeHref(
  path: string,
  locale: SiteLocale,
): string | undefined {
  const from = localeFromPath(path);
  const bare =
    from === SITE_DEFAULT_LOCALE ? path : path.slice(`/${from}`.length) || "/";
  if (!isTranslatedPage(bare)) return undefined;
  return siteHref(bare, locale);
}
