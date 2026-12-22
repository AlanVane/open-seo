import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.savedKeywords;

export const Route = createFileRoute(
  "/_marketing/zh-cn/features/saved-keywords",
)({
  head: () =>
    buildPageSeo({
      title: "关键词列表管理工具：保存、打标签并导出关键词",
      description: page.seoDescription ?? page.description,
      path: "/zh-cn/features/saved-keywords",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/saved-keywords"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
