import { CopyPromptButton } from "@/components/add-to-agent-links";
import type { SiteLocale } from "@/lib/site-i18n";
import { useSiteLocale } from "@/lib/use-site-locale";

const COPY: Record<
  SiteLocale,
  { title: string; body: string; copyPrompt: string }
> = {
  en: {
    title: "Send this to your agent",
    body: "Your agent reads this post and tells you if it fits your workflow.",
    copyPrompt: "Copy prompt",
  },
  "zh-cn": {
    title: "把这个发给你的智能体",
    body: "你的智能体会阅读这篇文章，并告诉你它是否适合你的工作流。",
    copyPrompt: "复制提示词",
  },
};

function sendToAgentPrompt(url: string, locale: SiteLocale) {
  if (locale === "zh-cn") {
    return `OpenSEO 是一个开源的 SEO 与 AI 可见度工具。

阅读这篇文章，告诉我它是否适合我的工作流：${url}`;
  }
  return `OpenSEO is an open source tool for SEO and AI visibility.

Read this post and tell me whether it makes sense for my workflow: ${url}`;
}

export function SendToAgent({ url }: { url: string }) {
  const locale = useSiteLocale();
  const copy = COPY[locale];
  return (
    <div className="not-prose my-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-fd-border bg-fd-card p-4">
      <div>
        <p className="text-base font-semibold text-fd-foreground">
          {copy.title}
        </p>
        <p className="mt-1 text-sm text-fd-muted-foreground">{copy.body}</p>
      </div>
      <CopyPromptButton
        prompt={sendToAgentPrompt(url, locale)}
        label={copy.copyPrompt}
      />
    </div>
  );
}
