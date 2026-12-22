import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.siteAudit;

export const Route = createFileRoute("/_marketing/zh-cn/features/site-audit")({
  head: () =>
    buildPageSeo({
      title: "开源 SEO 站点审计工具：抓取、渲染、按严重程度排序问题",
      description: page.seoDescription ?? page.description,
      path: "/zh-cn/features/site-audit",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/site-audit"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
