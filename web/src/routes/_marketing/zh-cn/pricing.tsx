import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/pricing/pricing-page";
import { pricingCopy } from "@/components/pricing/copy";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

export const Route = createFileRoute("/_marketing/zh-cn/pricing")({
  head: () =>
    buildPageSeo({
      title: pricingCopy["zh-cn"].seo.title,
      description: pricingCopy["zh-cn"].seo.description,
      path: "/zh-cn/pricing",
      alternates: pageAlternates("/pricing"),
    }),
  component: () => <PricingPage locale="zh-cn" />,
});
