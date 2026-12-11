import { createFileRoute } from "@tanstack/react-router";
import { BacklinkCheckerTool } from "@/components/backlink-checker-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const TOOL = freeTools["backlink-checker"];
const page = freeToolPagesZh["backlink-checker"];

export const Route = createFileRoute("/_marketing/zh-cn/backlink-checker")({
  // `?target=example.com` 预填输入框。普通链接不受影响。
  validateSearch: (search: Record<string, unknown>): { target?: string } =>
    typeof search.target === "string" ? { target: search.target } : {},
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/backlink-checker",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/backlink-checker"),
    }),
  component: BacklinkCheckerPage,
});

function BacklinkCheckerPage() {
  const { target } = Route.useSearch();

  return (
    <ToolFrame
      tool={TOOL}
      heading={page.heading}
      subhead={page.subhead}
      highlights={page.highlights}
      faqs={page.faqs}
      cta={page.cta}
      locale="zh-cn"
    >
      <BacklinkCheckerTool initialTarget={target} locale="zh-cn" />
    </ToolFrame>
  );
}
