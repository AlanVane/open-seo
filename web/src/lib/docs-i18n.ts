import { createContext } from "react";

/**
 * Docs site languages. English URLs stay unprefixed (/docs/...); every other
 * language lives under /<locale>/docs/... so search engines see each language
 * as its own URL. File convention follows Fumadocs' "dot" parser:
 * `mcp.zh-cn.mdx` translates `mcp.mdx`.
 */
export const DOCS_DEFAULT_LOCALE = "en";
export const DOCS_TRANSLATED_LOCALES = ["zh-cn"] as const;

export type DocsLocale =
  | typeof DOCS_DEFAULT_LOCALE
  | (typeof DOCS_TRANSLATED_LOCALES)[number];

/** Locale of the docs content being rendered; MDX links rewrite against it. */
export const DocsLocaleContext = createContext<DocsLocale>(DOCS_DEFAULT_LOCALE);

/**
 * Rewrite a hard-coded English docs link to the localized URL while rendering
 * localized content, so in-page links keep readers in their language. Anchor
 * fragments survive: translated headings pin the English anchors. External,
 * absolute, and relative links pass through untouched, as do links to
 * untranslated sections (/library, /blogs, /pricing). An untranslated target
 * still renders — the localized route serves the English fallback with a
 * canonical pointing back at the English page.
 */
export function localizedDocsHref(
  href: string | undefined,
  locale: DocsLocale,
): string | undefined {
  if (locale === DOCS_DEFAULT_LOCALE || !href) return href;
  return href === "/docs" || href.startsWith("/docs/")
    ? `/${locale}${href}`
    : href;
}

export const DOCS_LOCALES = [
  DOCS_DEFAULT_LOCALE,
  ...DOCS_TRANSLATED_LOCALES,
] as const;

/** BCP 47 tag used for hreflang and <html lang>. */
export function hreflangForLocale(locale: DocsLocale): string {
  return locale === "zh-cn" ? "zh-CN" : "en";
}

/** Canonical path of a docs page in the given locale. */
export function docsPathForLocale(slugs: string[], locale: DocsLocale): string {
  const path = slugs.length > 0 ? `/${slugs.join("/")}` : "";
  return locale === DOCS_DEFAULT_LOCALE
    ? `/docs${path}`
    : `/${locale}/docs${path}`;
}

/** BCP 47 <html lang> value for the first path segment, defaulting to English. */
export function htmlLangFromPath(path: string): string {
  for (const locale of DOCS_TRANSLATED_LOCALES) {
    if (path === `/${locale}` || path.startsWith(`/${locale}/`)) {
      return hreflangForLocale(locale);
    }
  }
  return hreflangForLocale(DOCS_DEFAULT_LOCALE);
}

/**
 * hreflang alternates of a docs page (x-default → English). Only locales with
 * an actual translation join the cluster: a translated URL that still serves
 * English fallback content would just be a duplicate of the English page.
 */
export function docsAlternates(
  slugs: string[],
  translatedLocales: readonly string[] = DOCS_TRANSLATED_LOCALES,
): Array<{ locale: string; path: string }> {
  // Narrow through the server-function JSON boundary, where the locale union
  // degrades to plain strings.
  const locales = DOCS_TRANSLATED_LOCALES.filter((locale) =>
    translatedLocales.includes(locale),
  );
  return [
    {
      locale: "x-default",
      path: docsPathForLocale(slugs, DOCS_DEFAULT_LOCALE),
    },
    {
      locale: hreflangForLocale(DOCS_DEFAULT_LOCALE),
      path: docsPathForLocale(slugs, DOCS_DEFAULT_LOCALE),
    },
    ...locales.map((locale) => ({
      locale: hreflangForLocale(locale),
      path: docsPathForLocale(slugs, locale),
    })),
  ];
}
