import { createFileRoute } from "@tanstack/react-router";
import { SupportPage } from "@/components/support/support-page";
import { supportCopy } from "@/components/support/copy";
import { buildPageSeo } from "@/lib/seo";

export const Route = createFileRoute("/_marketing/support")({
  head: () =>
    buildPageSeo({
      title: supportCopy.en.seo.title,
      description: supportCopy.en.seo.description,
      path: "/support",
      titleSuffix: "OpenSEO",
    }),
  component: () => <SupportPage locale="en" />,
});
