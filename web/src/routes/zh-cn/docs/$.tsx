import { createFileRoute } from "@tanstack/react-router";
import { DocsPostView, docsClientMdxLoader } from "@/components/docs-page";
import { getDocsPageTree, getDocsPost } from "@/lib/content.functions";
import { buildPageSeo } from "@/lib/seo";
import { docsAlternates, docsPathForLocale } from "@/lib/docs-i18n";

export const Route = createFileRoute("/zh-cn/docs/$")({
  loader: async ({ params }: { params: { _splat?: string } }) => {
    const slugs = params._splat?.split("/") ?? [];
    const page = await getDocsPost({ data: { slugs, language: "zh-cn" } });
    await docsClientMdxLoader.preload(page.path);
    return {
      ...page,
      pageTree: await getDocsPageTree({ data: { language: "zh-cn" } }),
    };
  },
  head: ({ loaderData }: { loaderData?: unknown }) => {
    const data = loaderData as
      | {
          title?: string;
          description?: string;
          url?: string;
          slugs?: string[];
          translated?: boolean;
          translations?: string[];
        }
      | undefined;

    // An untranslated localized URL serves the same English content; point
    // crawlers at the English page instead of creating a duplicate.
    if (data?.slugs && data.translated === false) {
      return buildPageSeo({
        title: data.title ?? "OpenSEO 文档",
        description: data.description,
        path: docsPathForLocale(data.slugs, "en"),
        titleSuffix: "OpenSEO",
      });
    }

    return buildPageSeo({
      title: data?.title ?? "OpenSEO 文档",
      description: data?.description,
      path: data?.slugs
        ? docsPathForLocale(data.slugs, "zh-cn")
        : "/zh-cn/docs",
      titleSuffix: "OpenSEO",
      alternates: data?.slugs
        ? docsAlternates(data.slugs, data.translations ?? [])
        : undefined,
    });
  },
  component: ZhCnDocsPost,
});

function ZhCnDocsPost() {
  const data = Route.useLoaderData();

  return (
    <DocsPostView
      page={data}
      pageTree={data.pageTree}
      locale="zh-cn"
    />
  );
}
