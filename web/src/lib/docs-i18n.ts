import { createContext } from "react";
import {
  SITE_DEFAULT_LOCALE,
  SITE_TRANSLATED_LOCALES,
  hreflangForLocale,
  type SiteLocale,
} from "@/lib/site-i18n";

/**
 * Docs tree localization. File convention follows Fumadocs' "dot" parser:
 * `mcp.zh-cn.mdx` translates `mcp.mdx`. English keeps unprefixed /docs URLs;
 * other languages live under /<locale>/docs.
 */

/** Locale of the docs content being rendered; MDX links rewrite against it. */
export const DocsLocaleContext = createContext<SiteLocale>(SITE_DEFAULT_LOCALE);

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
  locale: SiteLocale,
): string | undefined {
  if (locale === SITE_DEFAULT_LOCALE || !href) return href;
  return href === "/docs" || href.startsWith("/docs/")
    ? `/${locale}${href}`
    : href;
}

/** Canonical path of a docs page in the given locale. */
export function docsPathForLocale(slugs: string[], locale: SiteLocale): string {
  const path = slugs.length > 0 ? `/${slugs.join("/")}` : "";
  return locale === SITE_DEFAULT_LOCALE
    ? `/docs${path}`
    : `/${locale}/docs${path}`;
}

/**
 * hreflang alternates of a docs page (x-default → English). Only locales with
 * an actual translation join the cluster: a translated URL that still serves
 * English fallback content would just be a duplicate of the English page.
 */
export function docsAlternates(
  slugs: string[],
  translatedLocales: readonly string[] = SITE_TRANSLATED_LOCALES,
): Array<{ locale: string; path: string }> {
  // Narrow through the server-function JSON boundary, where the locale union
  // degrades to plain strings.
  const locales = SITE_TRANSLATED_LOCALES.filter((locale) =>
    translatedLocales.includes(locale),
  );
  return [
    {
      locale: "x-default",
      path: docsPathForLocale(slugs, SITE_DEFAULT_LOCALE),
    },
    {
      locale: hreflangForLocale(SITE_DEFAULT_LOCALE),
      path: docsPathForLocale(slugs, SITE_DEFAULT_LOCALE),
    },
    ...locales.map((locale) => ({
      locale: hreflangForLocale(locale),
      path: docsPathForLocale(slugs, locale),
    })),
  ];
}
