import { createFileRoute } from "@tanstack/react-router";
import { SpamScoreCheckerTool } from "@/components/spam-score-checker-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const TOOL = freeTools["spam-score-checker"];
const page = freeToolPagesZh["spam-score-checker"];

export const Route = createFileRoute(
  "/_marketing/zh-cn/spam-score-checker",
)({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/spam-score-checker",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/spam-score-checker"),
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
      <SpamScoreCheckerTool locale="zh-cn" />
    </ToolFrame>
  );
}
