import { createFileRoute } from "@tanstack/react-router";
import { SupportPage } from "@/components/support/support-page";
import { supportCopy } from "@/components/support/copy";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

export const Route = createFileRoute("/_marketing/zh-cn/support")({
  head: () =>
    buildPageSeo({
      title: supportCopy["zh-cn"].seo.title,
      description: supportCopy["zh-cn"].seo.description,
      path: "/zh-cn/support",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/support"),
    }),
  component: () => <SupportPage locale="zh-cn" />,
});
