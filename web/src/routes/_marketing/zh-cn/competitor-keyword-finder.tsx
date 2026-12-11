import { createFileRoute } from "@tanstack/react-router";
import { KeywordDiscoveryTool } from "@/components/keyword-discovery-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { siteHref } from "@/lib/site-i18n";

const TOOL = freeTools["competitor-keyword-finder"];
const page = freeToolPagesZh["competitor-keyword-finder"];

export const Route = createFileRoute(
  "/_marketing/zh-cn/competitor-keyword-finder",
)({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/competitor-keyword-finder",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/competitor-keyword-finder"),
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
      <KeywordDiscoveryTool tool="competitor-keyword-finder" locale="zh-cn" />
      {page.tail ? (
        <p className="mt-4 text-sm leading-6 text-[var(--color-brand-muted)]">
          {page.tail.before}{" "}
          <a
            className="font-medium text-neutral-950 underline underline-offset-4"
            href={siteHref("/competitor-analysis", "zh-cn")}
          >
            {page.tail.linkLabel}
          </a>
        </p>
      ) : null}
    </ToolFrame>
  );
}
