import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.domainOverview;

export const Route = createFileRoute(
  "/_marketing/zh-cn/features/domain-overview",
)({
  head: () =>
    buildPageSeo({
      title: "域名分析工具：任意网站的流量、关键词与头部页面",
      description: page.description,
      path: "/zh-cn/features/domain-overview",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/domain-overview"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
