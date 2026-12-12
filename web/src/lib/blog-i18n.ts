import {
  SITE_DEFAULT_LOCALE,
  SITE_TRANSLATED_LOCALES,
  hreflangForLocale,
  type SiteLocale,
} from "@/lib/site-i18n";

/**
 * Blog localization. File convention follows Fumadocs' "dot" parser:
 * `rank-tracking-changes.zh-cn.md` translates `rank-tracking-changes.md`.
 * English keeps unprefixed /blogs URLs; other languages live under
 * /<locale>/blogs. An untranslated localized URL serves the English content,
 * so callers point its canonical back at the English page.
 */

/** Canonical path of a blog post (or the index when `slug` is omitted). */
export function blogPathForLocale(
  slug: string | undefined,
  locale: SiteLocale,
): string {
  const tail = slug ? `/${slug}` : "";
  return locale === SITE_DEFAULT_LOCALE
    ? `/blogs${tail}`
    : `/${locale}/blogs${tail}`;
}

/**
 * hreflang alternates of a blog page (x-default → English). Only locales with
 * an actual translation join the cluster: a localized URL that still serves
 * English fallback content would just be a duplicate of the English page.
 */
export function blogAlternates(
  slug: string | undefined,
  translatedLocales: readonly string[] = [],
): Array<{ locale: string; path: string }> {
  // Narrow through the server-function JSON boundary, where the locale union
  // degrades to plain strings.
  const locales = SITE_TRANSLATED_LOCALES.filter((locale) =>
    translatedLocales.includes(locale),
  );
  return [
    {
      locale: "x-default",
      path: blogPathForLocale(slug, SITE_DEFAULT_LOCALE),
    },
    {
      locale: hreflangForLocale(SITE_DEFAULT_LOCALE),
      path: blogPathForLocale(slug, SITE_DEFAULT_LOCALE),
    },
    ...locales.map((locale) => ({
      locale: hreflangForLocale(locale),
      path: blogPathForLocale(slug, locale),
    })),
  ];
}
