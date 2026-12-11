import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { featureGroupsZh } from "@/lib/feature-pages.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const featuresDescription =
  "了解 OpenSEO 的开源 SEO 工具：AI agent 工作流、Google Search Console MCP、关键词研究、排名跟踪、外链、站点审计、竞品分析和 AI 可见度。";

export const Route = createFileRoute("/_marketing/zh-cn/features/")({
  head: () =>
    buildPageSeo({
      title: "功能",
      description: featuresDescription,
      path: "/zh-cn/features",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/features"),
    }),
  component: FeaturesIndex,
});

function FeaturesIndex() {
  return (
    <article className="mx-auto max-w-5xl">
      <p className="text-sm font-medium text-[var(--color-brand-accent)]">
        开源 SEO 工具
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
        你需要的工具，都在一个工作区
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-brand-muted)]">
        研究关键词、跟踪排名、审计站点，并在一个现代平台上看清你的 AI
        可见度。
      </p>

      <div className="mt-12 space-y-12">
        <section>
          <div className="border-b border-[var(--color-border-subtle)] pb-4">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
              AI agent 工作流
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
              让受支持的 MCP 客户端通过
              OpenSEO 研究关键词、SERP、域名、外链和你自己的 Search
              Console 数据。
            </p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <FeatureCard href="/zh-cn/features/mcp">
              <p className="text-xs font-medium text-[var(--color-brand-accent)]">
                OpenSEO MCP
              </p>
              <h3 className="mt-2 text-lg font-semibold text-neutral-950">
                OpenSEO MCP
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                把 Claude、Codex 和其他 agent 接入 OpenSEO 研究工具。
              </p>
              <p className="mt-4 text-sm font-medium text-neutral-950">
                了解 MCP <span aria-hidden="true">&rarr;</span>
              </p>
            </FeatureCard>
            <FeatureCard href="/zh-cn/google-search-console-mcp">
              <p className="text-xs font-medium text-[var(--color-brand-accent)]">
                Search Console MCP
              </p>
              <h3 className="mt-2 text-lg font-semibold text-neutral-950">
                Google Search Console MCP
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                让 agent 读取点击、展示、CTR、排名和网址检查数据。
              </p>
              <p className="mt-4 text-sm font-medium text-neutral-950">
                了解 GSC MCP <span aria-hidden="true">&rarr;</span>
              </p>
            </FeatureCard>
          </div>
        </section>

        {featureGroupsZh.map((group) => (
          <section key={group.label}>
            <div className="border-b border-[var(--color-border-subtle)] pb-4">
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
                {group.label}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
                {group.description}
              </p>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {group.pages.map((page) => (
                <FeatureCard
                  key={page.slug}
                  href={`/zh-cn/features/${page.slug}`}
                >
                  <p className="text-xs font-medium text-[var(--color-brand-accent)]">
                    {page.eyebrow}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-neutral-950">
                    {page.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                    {page.navDescription}
                  </p>
                  <p className="mt-4 text-sm font-medium text-neutral-950">
                    了解功能 <span aria-hidden="true">&rarr;</span>
                  </p>
                </FeatureCard>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

function FeatureCard({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-neutral-900"
    >
      {children}
    </a>
  );
}
