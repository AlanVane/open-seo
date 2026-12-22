import { createFileRoute } from "@tanstack/react-router";
import { FeaturePageTemplate } from "@/components/feature-page";
import { featurePagesZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const page = featurePagesZh.backlinks;

export const Route = createFileRoute(
  "/_marketing/zh-cn/features/backlink-checker",
)({
  head: () =>
    buildPageSeo({
      title: "开源外链分析工具：引用域名、锚文本与垃圾链接",
      description: page.seoDescription ?? page.description,
      path: "/zh-cn/features/backlink-checker",
      titleSuffix: "OpenSEO",
      imageAlt: page.screenshotAlt,
      alternates: pageAlternates("/features/backlink-checker"),
    }),
  component: () => <FeaturePageTemplate page={page} locale="zh-cn" />,
});
