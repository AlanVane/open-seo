import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import {
  SITE_DEFAULT_LOCALE,
  SITE_TRANSLATED_LOCALES,
  type SiteLocale,
} from "@/lib/site-i18n";
import { blogSource, docsSource } from "@/lib/source";

/**
 * Locales in which the blog post exists as an actual translation file. With
 * the "dot" parser a translation keeps the locale in its path
 * (rank-tracking-changes.zh-cn.md); an untranslated post resolves to the
 * English file instead.
 */
function getBlogTranslatedLocales(slugs: string[]): SiteLocale[] {
  return SITE_TRANSLATED_LOCALES.filter((locale) =>
    blogSource.getPage(slugs, locale)?.path.includes(`.${locale}.`),
  );
}

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((input: { slugs: string[]; language?: string }) => input)
  .handler(async ({ data }) => {
    const language = data.language ?? SITE_DEFAULT_LOCALE;
    const page = blogSource.getPage(data.slugs, language);
    if (!page) throw notFound();

    return {
      path: page.path,
      title: page.data.title,
      description: page.data.description,
      author: page.data.author,
      date: page.data.date,
      ogImage: page.data.ogImage,
      url: page.url,
      slugs: page.slugs,
      translations: getBlogTranslatedLocales(data.slugs),
    };
  });

export const getBlogPosts = createServerFn({ method: "GET" })
  .inputValidator((input: { language?: string } | undefined) => input)
  .handler(async ({ data }) => {
    const language = data?.language ?? SITE_DEFAULT_LOCALE;
    const pages = blogSource.getPages(language);
    return (
      pages
        // A localized index only lists posts with an actual translation; an
        // untranslated entry would render English content behind a localized URL.
        .filter(
          (page: (typeof pages)[number]) =>
            language === SITE_DEFAULT_LOCALE ||
            page.path.includes(`.${language}.`),
        )
        .map((page: (typeof pages)[number]) => ({
          title: page.data.title,
          description: page.data.description,
          date: page.data.date,
          url: page.url,
          slugs: page.slugs,
        }))
        .sort((a, b) => b.date.localeCompare(a.date))
    );
  });

/**
 * Locales in which the page exists as an actual translation file. With the
 * "dot" parser a translation keeps the locale in its path (mcp.zh-cn.mdx);
 * an untranslated page resolves to the English file instead.
 */
function getTranslatedLocales(slugs: string[]): SiteLocale[] {
  return SITE_TRANSLATED_LOCALES.filter((locale) =>
    docsSource.getPage(slugs, locale)?.path.includes(`.${locale}.`),
  );
}

function getContentPost(
  slugs: string[],
  language: string = SITE_DEFAULT_LOCALE,
) {
  const page = docsSource.getPage(slugs, language);
  if (!page) throw notFound();

  const translations = getTranslatedLocales(slugs);

  return {
    path: page.path,
    title: page.data.title,
    description: page.data.description,
    url: page.url,
    slugs: page.slugs,
    translated:
      language === SITE_DEFAULT_LOCALE ||
      translations.includes(language as SiteLocale),
    translations,
  };
}

function getContentPosts(language?: string) {
  const topLevelOrder = new Map([
    ["mcp", 0],
    ["skills", 1],
  ]);
  const pages = docsSource.getPages(language);

  return pages
    .map((page: (typeof pages)[number]) => ({
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      slugs: page.slugs,
    }))
    .sort((a, b) => {
      const depth = a.slugs.length - b.slugs.length;
      if (depth !== 0) return depth;

      const order =
        (topLevelOrder.get(a.slugs[0] ?? "") ?? Number.MAX_SAFE_INTEGER) -
        (topLevelOrder.get(b.slugs[0] ?? "") ?? Number.MAX_SAFE_INTEGER);
      if (order !== 0) return order;

      return a.title.localeCompare(b.title);
    });
}

export const getDocsPost = createServerFn({ method: "GET" })
  .inputValidator((input: { slugs: string[]; language?: string }) => input)
  .handler(async ({ data }) => getContentPost(data.slugs, data.language));

export const getDocsPosts = createServerFn({ method: "GET" })
  .inputValidator((input: { language?: string } | undefined) => input)
  .handler(async ({ data }) => getContentPosts(data?.language));

export const getDocsPageTree = createServerFn({ method: "GET" })
  .inputValidator((input: { language?: string } | undefined) => input)
  .handler(async ({ data }) => docsSource.getPageTree(data?.language) as any);
