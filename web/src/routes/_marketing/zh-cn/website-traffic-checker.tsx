import { createFileRoute } from "@tanstack/react-router";
import { WebsiteTrafficCheckerTool } from "@/components/website-traffic-checker-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const TOOL = freeTools["website-traffic-checker"];
const page = freeToolPagesZh["website-traffic-checker"];

export const Route = createFileRoute(
  "/_marketing/zh-cn/website-traffic-checker",
)({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/website-traffic-checker",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/website-traffic-checker"),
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
      <WebsiteTrafficCheckerTool locale="zh-cn" />
    </ToolFrame>
  );
}
