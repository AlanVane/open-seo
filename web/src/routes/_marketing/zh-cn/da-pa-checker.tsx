import { createFileRoute } from "@tanstack/react-router";
import { DaPaCheckerTool } from "@/components/da-pa-checker-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const TOOL = freeTools["da-pa-checker"];
const page = freeToolPagesZh["da-pa-checker"];

export const Route = createFileRoute("/_marketing/zh-cn/da-pa-checker")({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/da-pa-checker",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/da-pa-checker"),
    }),
  component: Page,
});

function Page() {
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
      <DaPaCheckerTool locale="zh-cn" />
    </ToolFrame>
  );
}
