import { createFileRoute } from "@tanstack/react-router";
import { DomainAgeCheckerTool } from "@/components/domain-age-checker-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const TOOL = freeTools["domain-age-checker"];
const page = freeToolPagesZh["domain-age-checker"];

export const Route = createFileRoute("/_marketing/zh-cn/domain-age-checker")({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/domain-age-checker",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/domain-age-checker"),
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
      <DomainAgeCheckerTool locale="zh-cn" />
    </ToolFrame>
  );
}
