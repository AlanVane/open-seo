import { createFileRoute } from "@tanstack/react-router";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { ContentIndex } from "@/components/content-index";
import { baseOptions } from "@/lib/layout.shared";
import { getDocsPageTree, getDocsPosts } from "@/lib/content.functions";
import { buildPageSeo } from "@/lib/seo";
import { docsAlternates } from "@/lib/docs-i18n";

const docsDescription =
  "OpenSEO 的 MCP、AI 客户端与工作流配置中文文档。";

export const Route = createFileRoute("/zh-cn/docs/")({
  head: () =>
    buildPageSeo({
      title: "OpenSEO 文档",
      description: docsDescription,
      path: "/zh-cn/docs",
      alternates: docsAlternates([]),
    }),
  component: ZhCnDocsIndex,
  loader: async () => ({
    pages: await getDocsPosts({ data: { language: "zh-cn" } }),
    pageTree: await getDocsPageTree({ data: { language: "zh-cn" } }),
  }),
});

function ZhCnDocsIndex() {
  const { pages, pageTree } = Route.useLoaderData();

  return (
    <DocsLayout
      tree={pageTree}
      {...baseOptions("zh-cn", { url: "/docs", label: "English" })}
    >
      <ContentIndex
        eyebrow="文档"
        title="OpenSEO 文档"
        description={docsDescription}
        emptyLabel="暂无文档，敬请期待。"
        items={pages}
        route="/zh-cn/docs/$"
      />
    </DocsLayout>
  );
}
