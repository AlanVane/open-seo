import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.aiSearchPrompts;

export const Route = createFileRoute(
  "/_marketing/zh-cn/features/ai-search-prompts",
)({
  head: () =>
    buildPageSeo({
      title: "AI 搜索提示词探索：一个提示词横跨四大模型",
      description: page.seoDescription ?? page.description,
      path: "/zh-cn/features/ai-search-prompts",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/ai-search-prompts"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
