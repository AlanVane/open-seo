import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { Root as PageTreeRoot } from "fumadocs-core/page-tree";
import { ContentPost, mdxComponents } from "@/components/content-post";
import { baseOptions } from "@/lib/layout.shared";
import { DocsLocaleContext, docsPathForLocale } from "@/lib/docs-i18n";
import { SITE_DEFAULT_LOCALE, type SiteLocale } from "@/lib/site-i18n";
import browserCollections from "fumadocs-mdx:collections/browser";

export const docsClientMdxLoader = browserCollections.docs.createClientLoader({
  id: "docs",
  component({ default: MDX }) {
    return <MDX components={mdxComponents} />;
  },
});

export type DocsPostData = {
  path: string;
  title: string;
  description?: string;
  slugs: string[];
  /** Locales in which this page has an actual translation. */
  translations?: string[];
};

const BACK_LABELS: Record<SiteLocale, string> = {
  en: "Back to Docs",
  "zh-cn": "返回文档",
};

/** Display name of each locale, looked up by the toggle's target locale. */
const TOGGLE_LABELS: Record<SiteLocale, string> = {
  en: "English",
  "zh-cn": "中文",
};

/**
 * Docs article shared by the English and localized routes. The language
 * toggle links to the same page in the other locale and only appears when
 * that translation exists — otherwise it would swap the URL but show the
 * same English content.
 */
export function DocsPostView({
  page,
  pageTree,
  locale,
}: {
  page: DocsPostData;
  pageTree: PageTreeRoot;
  locale: SiteLocale;
}) {
  const otherLocale: SiteLocale = locale === "en" ? "zh-cn" : "en";
  const showToggle =
    locale !== SITE_DEFAULT_LOCALE ||
    (page.translations ?? []).includes(otherLocale);

  return (
    <DocsLayout
      tree={pageTree}
      {...baseOptions(
        locale,
        showToggle
          ? {
              url: docsPathForLocale(page.slugs, otherLocale),
              label: TOGGLE_LABELS[otherLocale],
            }
          : undefined,
      )}
    >
      <ContentPost
        backLabel={BACK_LABELS[locale]}
        backTo={locale === "zh-cn" ? "/zh-cn/docs" : "/docs"}
        title={page.title}
        description={page.description}
      >
        <DocsLocaleContext.Provider value={locale}>
          {docsClientMdxLoader.useContent(page.path)}
        </DocsLocaleContext.Provider>
      </ContentPost>
    </DocsLayout>
  );
}
