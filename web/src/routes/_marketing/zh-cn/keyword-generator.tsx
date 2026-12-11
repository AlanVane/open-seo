import { createFileRoute } from "@tanstack/react-router";
import { KeywordDiscoveryTool } from "@/components/keyword-discovery-tool";
import { ToolFrame } from "@/lib/free-tools/tool-frame";
import { freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolPagesZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { siteHref } from "@/lib/site-i18n";

const TOOL = freeTools["keyword-generator"];
const page = freeToolPagesZh["keyword-generator"];

export const Route = createFileRoute("/_marketing/zh-cn/keyword-generator")({
  head: () =>
    buildPageSeo({
      title: page.head.title,
      description: page.head.description,
      path: "/zh-cn/keyword-generator",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/keyword-generator"),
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
      <KeywordDiscoveryTool tool="keyword-generator" locale="zh-cn" />
      {page.tail ? (
        <p className="mt-4 text-sm leading-6 text-[var(--color-brand-muted)]">
          {page.tail.before}{" "}
          <a
            className="font-medium text-neutral-950 underline underline-offset-4"
            href={siteHref("/competitor-keyword-finder", "zh-cn")}
          >
            {page.tail.linkLabel}
          </a>
        </p>
      ) : null}
    </ToolFrame>
  );
}
