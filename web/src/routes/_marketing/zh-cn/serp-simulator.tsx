import { createFileRoute } from "@tanstack/react-router";
import { SerpSimulatorTool } from "@/components/serp-simulator-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const TOOL = freeTools["serp-simulator"];
const page = freeToolPagesZh["serp-simulator"];

export const Route = createFileRoute("/_marketing/zh-cn/serp-simulator")({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/serp-simulator",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/serp-simulator"),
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
      <SerpSimulatorTool locale="zh-cn" />
    </ToolFrame>
  );
}
