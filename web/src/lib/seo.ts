import { FREE_TOOL_PATHS } from "@/lib/free-tools/free-tool-paths";
import {
  SITE_DEFAULT_LOCALE,
  SITE_TRANSLATED_LOCALES,
  hreflangForLocale,
  localeFromPath,
  type SiteLocale,
} from "@/lib/site-i18n";

const DEFAULT_SITE_URL = "https://seodeck.dev";
const DEFAULT_SOCIAL_IMAGE_PATH = "/social-card.jpg";
const DEFAULT_SOCIAL_IMAGE_ALT = "OpenSEO product preview";

export const SITE_URL = (
  process.env.SITE_URL ??
  process.env.VITE_SITE_URL ??
  DEFAULT_SITE_URL
).replace(/\/+$/, "");

export function toCanonicalPath(path: string): string {
  if (!path || path === "/") return "/";

  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.replace(/\/+$/, "");
}

export function toCanonicalUrl(path: string): string {
  return new URL(toCanonicalPath(path), `${SITE_URL}/`).href;
}

/** Path of `path` in `locale`, swapping the leading locale segment. */
export function localizedPath(path: string, locale: SiteLocale): string {
  const current = localeFromPath(path);
  const withoutLocale =
    current === SITE_DEFAULT_LOCALE
      ? path
      : path.slice(`/${current}`.length) || "/";
  if (locale === SITE_DEFAULT_LOCALE) return withoutLocale;
  return `/${locale}${withoutLocale === "/" ? "" : withoutLocale}`;
}

/**
 * hreflang cluster of a marketing page (x-default → English). Pass it for
 * every page that exists in each site locale; untranslated pages omit it so
 * they don't promise language variants that don't exist.
 */
export function pageAlternates(
  path: string,
): Array<{ locale: string; path: string }> {
  return [
    {
      locale: "x-default",
      path: localizedPath(path, SITE_DEFAULT_LOCALE),
    },
    {
      locale: hreflangForLocale(SITE_DEFAULT_LOCALE),
      path: localizedPath(path, SITE_DEFAULT_LOCALE),
    },
    ...SITE_TRANSLATED_LOCALES.map((locale) => ({
      locale: hreflangForLocale(locale),
      path: localizedPath(path, locale),
    })),
  ];
}

// Pages whose share preview shows the page title on an OpenSEO card instead
// of the generic product card. An entry ending in "/" covers every page
// below it, but not the index page itself. scripts/generate-social-cards.js
// renders the cards from the built HTML.
const TITLE_CARD_PATHS = [
  "/blogs/",
  "/careers/",
  "/library/",
  "/openseo-vs-dataforseo",
  "/semrush-alternative",
  "/semrush-pricing",
  "/ahrefs-alternative",
  "/ahrefs-pricing",
  "/ahrefs-free-trial",
  ...Object.values(FREE_TOOL_PATHS),
];

function hasTitleCard(canonicalPath: string): boolean {
  return TITLE_CARD_PATHS.some((entry) =>
    entry.endsWith("/")
      ? canonicalPath.startsWith(entry)
      : canonicalPath === entry,
  );
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  };
}

type BuildSeoParams = {
  title: string;
  path: string;
  description?: string;
  titleSuffix?: string;
  noIndex?: boolean;
  ogType?: "website" | "article";
  imagePath?: string;
  imageAlt?: string;
  /** Language variants of this page, emitted as hreflang alternate links. */
  alternates?: Array<{ locale: string; path: string }>;
};

function imageMimeType(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}

export function buildPageSeo({
  title,
  path,
  description,
  titleSuffix,
  noIndex,
  ogType = "website",
  imagePath,
  imageAlt,
  alternates,
}: BuildSeoParams) {
  const fullTitle = titleSuffix ? `${title} - ${titleSuffix}` : title;
  const canonicalPath = toCanonicalPath(path);
  const canonicalUrl = toCanonicalUrl(canonicalPath);
  const customImage = Boolean(imagePath);
  // Title cards are generated from the English paths; localized pages reuse
  // the English card instead of needing one image per language.
  const englishPath = localizedPath(canonicalPath, SITE_DEFAULT_LOCALE);
  const titleCard = !customImage && hasTitleCard(englishPath);
  const resolvedImagePath =
    imagePath ??
    (titleCard ? `/og${englishPath}.png` : DEFAULT_SOCIAL_IMAGE_PATH);
  const socialImageUrl = toCanonicalUrl(resolvedImagePath);
  // The card generator reads the card's title from this alt text.
  const socialImageAlt = titleCard
    ? title
    : (imageAlt ?? (customImage ? title : DEFAULT_SOCIAL_IMAGE_ALT));

  return {
    meta: [
      { title: fullTitle },
      ...(noIndex ? [{ name: "robots", content: "noindex" }] : []),
      ...(description ? [{ name: "description", content: description }] : []),
      { property: "og:site_name", content: "OpenSEO" },
      { property: "og:type", content: ogType },
      { property: "og:title", content: fullTitle },
      ...(description
        ? [{ property: "og:description", content: description }]
        : []),
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: socialImageUrl },
      { property: "og:image:alt", content: socialImageAlt },
      {
        property: "og:image:type",
        content: imageMimeType(resolvedImagePath),
      },
      ...(!customImage
        ? [
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      ...(description
        ? [{ name: "twitter:description", content: description }]
        : []),
      { name: "twitter:image", content: socialImageUrl },
      { name: "twitter:image:alt", content: socialImageAlt },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl },
      ...(alternates ?? []).map((alternate) => ({
        rel: "alternate",
        hrefLang: alternate.locale,
        href: toCanonicalUrl(alternate.path),
      })),
    ],
  };
}
