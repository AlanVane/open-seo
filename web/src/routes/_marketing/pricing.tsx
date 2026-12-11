import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/pricing/pricing-page";
import { pricingCopy } from "@/components/pricing/copy";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

export const Route = createFileRoute("/_marketing/pricing")({
  head: () =>
    buildPageSeo({
      title: pricingCopy.en.seo.title,
      description: pricingCopy.en.seo.description,
      path: "/pricing",
      alternates: pageAlternates("/pricing"),
    }),
  component: () => <PricingPage locale="en" />,
});
