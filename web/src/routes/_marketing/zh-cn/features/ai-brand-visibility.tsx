import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.aiBrandVisibility;

export const Route = createFileRoute(
  "/_marketing/zh-cn/features/ai-brand-visibility",
)({
  head: () =>
    buildPageSeo({
      title: "AI 可见度工具：跟踪 ChatGPT、Gemini 与 Google AI 中的品牌",
      description: page.seoDescription ?? page.description,
      path: "/zh-cn/features/ai-brand-visibility",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/ai-brand-visibility"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
