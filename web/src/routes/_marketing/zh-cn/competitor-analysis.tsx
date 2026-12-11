import { createFileRoute } from "@tanstack/react-router";
import { CompetitorAnalysisTool } from "@/components/competitor-analysis-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { siteHref } from "@/lib/site-i18n";

const TOOL = freeTools["competitor-analysis"];
const page = freeToolPagesZh["competitor-analysis"];

export const Route = createFileRoute("/_marketing/zh-cn/competitor-analysis")({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/competitor-analysis",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/competitor-analysis"),
    }),
  component: CompetitorAnalysisPage,
});

function CompetitorAnalysisPage() {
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
      <CompetitorAnalysisTool locale="zh-cn" />
      {page.tail ? (
        <p className="mt-4 text-sm leading-6 text-[var(--color-brand-muted)]">
          {page.tail.before}{" "}
          <a
            href={siteHref(
              "/library/competitive-analysis/find-your-real-competitors",
              "zh-cn",
            )}
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            {page.tail.linkLabel}
          </a>{" "}
          {page.tail.after}
        </p>
      ) : null}
    </ToolFrame>
  );
}
