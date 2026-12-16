import { createFileRoute } from "@tanstack/react-router";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { APP_SIGN_UP_URL } from "@/lib/app-url";
import { aiVisibilityStrategiesZhCn } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/ai-visibility";

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "策略库", path: "/zh-cn/library" },
  { name: "AI 可见度", path: PATH },
]);

const linkClass =
  "font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4";

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/ai-visibility/",
)({
  head: () =>
    buildPageSeo({
      title: "AI 可见度与 AEO：策略库",
      description:
        "让品牌被 ChatGPT、Claude、Gemini、Perplexity 和 Google AI 答案点名、引用、推荐的策略，每条都配一套工作流和一条 OpenSEO MCP 提示词。",
      path: PATH,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/library/ai-visibility"),
    }),
  component: AiVisibilityLibraryPage,
});

function AiVisibilityLibraryPage() {
  return (
    <article className="mx-auto max-w-5xl">
      <header className="max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="text-sm text-[var(--color-brand-muted)]"
        >
          <a
            href="/zh-cn/library"
            className="font-medium text-[var(--color-brand-accent)]"
          >
            策略库
          </a>{" "}
          / <span>AI 可见度</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          AI 可见度策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          当买家问 AI
          该选什么时，如何让你的品牌被点名、被引用、被推荐。每条策略都包含一套工作流和一条可直接复制的
          OpenSEO MCP 提示词。
        </p>
      </header>

      <section className="mt-12">
        <div className="grid gap-4 md:grid-cols-2">
          {aiVisibilityStrategiesZhCn.map((strategy, index) => {
            const number = String(index + 1).padStart(2, "0");
            return (
              <a
                key={strategy.href}
                href={strategy.href}
                className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-neutral-900"
              >
                <span className="font-mono text-sm tabular-nums text-[var(--color-brand-accent)]">
                  {number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-neutral-950">
                  {strategy.title}
                  <span
                    aria-hidden="true"
                    className="ml-1 text-[var(--color-brand-accent)]"
                  >
                    &rarr;
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                  {strategy.description}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          OpenSEO 追踪什么
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          OpenSEO 会在 ChatGPT、Claude、Gemini、Perplexity、Google AI Overviews
          和 Google AI Mode
          上问你买家的问题，并记录每条答案点名了哪些品牌、引用了哪些页面。提示词研究负责找问题，提示词探索器展示一条答案以及它背后的搜索，提示词追踪按每天、每周或每月询问你保存的问题，并把你的声音份额放在每个竞争对手旁边。应用见{" "}
          <a href="/zh-cn/features/ai-brand-visibility" className={linkClass}>
            AI 品牌可见度
          </a>
          ，也可以在你的助手里通过{" "}
          <a href="/zh-cn/docs/mcp" className={linkClass}>
            OpenSEO MCP
          </a>{" "}
          和{" "}
          <a
            href="/zh-cn/docs/skills/ai-visibility-audit"
            className={linkClass}
          >
            AI 可见度审计
          </a>{" "}
          技能运行。
        </p>
      </section>

      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6 sm:flex-row sm:items-center md:p-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
            看看 AI 怎么评价你
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
            OpenSEO 开源。可以自托管，也可以用每月 $10 的托管版。
          </p>
        </div>
        <a
          href={APP_SIGN_UP_URL}
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          从 OpenSEO 开始
          <span aria-hidden="true" className="ml-2">
            &rarr;
          </span>
        </a>
      </section>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </article>
  );
}
