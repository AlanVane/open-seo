import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.rankTracking;

export const Route = createFileRoute(
  "/_marketing/zh-cn/features/rank-tracking",
)({
  head: () =>
    buildPageSeo({
      title: "关键词排名跟踪工具：桌面端与移动端排名监控",
      description: page.seoDescription ?? page.description,
      path: "/zh-cn/features/rank-tracking",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/rank-tracking"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
