import { createFileRoute } from "@tanstack/react-router";
import { DocsPostView, docsClientMdxLoader } from "@/components/docs-page";
import { getDocsPageTree, getDocsPost } from "@/lib/content.functions";
import { buildPageSeo } from "@/lib/seo";
import { docsAlternates } from "@/lib/docs-i18n";

export const Route = createFileRoute("/docs/$")({
  loader: async ({ params }: { params: { _splat?: string } }) => {
    const slugs = params._splat?.split("/") ?? [];
    const page = await getDocsPost({ data: { slugs } });
    await docsClientMdxLoader.preload(page.path);
    return {
      ...page,
      pageTree: await getDocsPageTree(),
    };
  },
  head: ({ loaderData }: { loaderData?: unknown }) => {
    const data = loaderData as
      | {
          title?: string;
          description?: string;
          url?: string;
          slugs?: string[];
          translations?: string[];
        }
      | undefined;
    return buildPageSeo({
      title: data?.title ?? "OpenSEO Docs",
      description: data?.description,
      path: data?.url ?? "/docs",
      titleSuffix: "OpenSEO",
      alternates: data?.slugs
        ? docsAlternates(data.slugs, data.translations ?? [])
        : undefined,
    });
  },
  component: DocsPost,
});

function DocsPost() {
  const data = Route.useLoaderData();

  return (
    <DocsPostView
      page={data}
      pageTree={data.pageTree}
      locale="en"
    />
  );
}
