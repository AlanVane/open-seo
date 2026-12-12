import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { siteHref, type SiteLocale } from "@/lib/site-i18n";

const COPY = {
  en: {
    resources: "Resources",
    blog: "Blog",
    blogDescription: "SEO articles and guides.",
    mcp: "MCP",
    mcpDescription: "Connect OpenSEO to AI clients.",
    skills: "Skills",
    skillsDescription: "Focused OpenSEO workflows.",
    docsHome: "Docs",
  },
  "zh-cn": {
    resources: "资源",
    blog: "博客",
    blogDescription: "SEO 文章与指南。",
    mcp: "MCP",
    mcpDescription: "将 OpenSEO 接入 AI 客户端。",
    skills: "技能",
    skillsDescription: "OpenSEO 专项工作流。",
    docsHome: "文档",
  },
} as const;

export function baseOptions(
  locale: SiteLocale = "en",
  /** Link that switches the current page to the other language. */
  languageToggle?: { url: string; label: string },
): BaseLayoutProps {
  const copy = COPY[locale];
  // Docs links stay inside the current locale's tree; untranslated pages fall
  // back to English content under the same URL.
  const docsPrefix = locale === "zh-cn" ? "/zh-cn/docs" : "/docs";
  const blogUrl = siteHref("/blogs", locale);

  return {
    nav: {
      title: <span className="font-semibold">OpenSEO</span>,
    },
    searchToggle: {
      enabled: false,
    },
    links: [
      {
        text: copy.resources,
        url: blogUrl,
        items: [
          {
            text: copy.blog,
            description: copy.blogDescription,
            url: blogUrl,
          },
          {
            text: copy.mcp,
            description: copy.mcpDescription,
            url: `${docsPrefix}/mcp`,
          },
          {
            text: copy.skills,
            description: copy.skillsDescription,
            url: `${docsPrefix}/skills`,
          },
        ],
      },
      {
        text: "GitHub",
        url: "https://github.com/every-app/open-seo",
        external: true,
      },
      ...(languageToggle
        ? [{ text: languageToggle.label, url: languageToggle.url }]
        : []),
    ],
  };
}
