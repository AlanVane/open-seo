import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import {
  SITE_DEFAULT_LOCALE,
  SITE_TRANSLATED_LOCALES,
  type SiteLocale,
} from "@/lib/site-i18n";
import { blogSource, docsSource } from "@/lib/source";

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((slugs: string[]) => slugs)
  .handler(async ({ data: slugs }) => {
    const page = blogSource.getPage(slugs);
    if (!page) throw notFound();

    return {
      path: page.path,
      title: page.data.title,
      description: page.data.description,
      author: page.data.author,
      date: page.data.date,
      url: page.url,
    };
  });

export const getBlogPosts = createServerFn({ method: "GET" }).handler(
  async () => {
    const pages = blogSource.getPages();
    return pages
      .map((page: (typeof pages)[number]) => ({
        title: page.data.title,
        description: page.data.description,
        date: page.data.date,
        url: page.url,
        slugs: page.slugs,
      }))
      .sort((a, b) => b.date.localeCompare(a.date));
  },
);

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
