import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.keywordResearch;

export const Route = createFileRoute(
  "/_marketing/zh-cn/features/keyword-research",
)({
  head: () =>
    buildPageSeo({
      title: "开源关键词研究工具：搜索量、难度与实时 SERP",
      description: page.seoDescription ?? page.description,
      path: "/zh-cn/features/keyword-research",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/keyword-research"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
