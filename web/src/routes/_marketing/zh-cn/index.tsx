import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/landing-page";
import { landingCopy } from "@/components/landing/copy";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

export const Route = createFileRoute("/_marketing/zh-cn/")({
  head: () => {
    const seo = buildPageSeo({
      title: landingCopy["zh-cn"].seo.title,
      description: landingCopy["zh-cn"].seo.description,
      path: "/zh-cn",
      imageAlt: landingCopy["zh-cn"].seo.imageAlt,
      alternates: pageAlternates("/"),
    });

    return {
      ...seo,
      links: [
        ...(seo.links ?? []),
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap",
        },
      ],
    };
  },
  component: () => <LandingPage locale="zh-cn" />,
});
