import { createFileRoute } from "@tanstack/react-router";
import { SeoReportTool } from "@/components/seo-report-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const TOOL = freeTools["seo-report"];
const page = freeToolPagesZh["seo-report"];

export const Route = createFileRoute("/_marketing/zh-cn/seo-report")({
  // `?site=example.com` 预填网站。普通链接不受影响。
  validateSearch: (search: Record<string, unknown>): { site?: string } =>
    typeof search.site === "string" ? { site: search.site } : {},
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/seo-report",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/seo-report"),
    }),
  component: SeoReportPage,
});

function SeoReportPage() {
  const { site } = Route.useSearch();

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
      <SeoReportTool initialSite={site} locale="zh-cn" />
    </ToolFrame>
  );
}
