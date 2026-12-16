import { createFileRoute } from "@tanstack/react-router";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import {
  aiAgentSeoStrategiesZhCn,
  aiVisibilityStrategiesZhCn,
  competitiveAnalysisStrategiesZhCn,
  keywordResearchStrategiesZhCn,
  linkBuildingStrategiesZhCn,
  rankTrackingStrategiesZhCn,
  siteAuditStrategiesZhCn,
} from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library";
const description =
  "按主题浏览可操作的 SEO 策略：找到搜索需求、摸清竞争对手、审计站点、追踪排名、建设外链、让 AI 推荐你、通过 AI 助手跑 SEO、给意图分层，以及规划页面。";
const featuredStrategies = [
  ...keywordResearchStrategiesZhCn.slice(0, 2),
  ...competitiveAnalysisStrategiesZhCn.slice(0, 1),
  ...siteAuditStrategiesZhCn.slice(0, 1),
  ...rankTrackingStrategiesZhCn.slice(0, 1),
  ...linkBuildingStrategiesZhCn.slice(0, 1),
  ...aiVisibilityStrategiesZhCn.slice(0, 1),
  ...aiAgentSeoStrategiesZhCn.slice(0, 1),
];

export const Route = createFileRoute("/_marketing/zh-cn/library/")({
  head: () =>
    buildPageSeo({
      title: "SEO 策略库",
      description,
      path: PATH,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/library"),
    }),
  component: StrategyLibraryIndexPage,
});

function StrategyLibraryIndexPage() {
  return (
    <article className="mx-auto max-w-5xl">
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          资源
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          SEO 策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          先找到搜索需求，再决定该建哪些页面。策略按主题分组，你可以从要解决的那个问题开始。
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          按主题浏览
        </h2>
        <div className="mt-5 grid gap-4">
          <a
            href="/zh-cn/library/keyword-research"
            className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              关键词研究
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
              从客户的说法出发，扩展成长尾需求，给搜索意图分层，再决定哪些机会配得上一个页面。
            </p>
            <p className="mt-5 text-sm font-medium text-neutral-950">
              查看全部 {keywordResearchStrategiesZhCn.length} 条策略{" "}
              <span aria-hidden="true">&rarr;</span>
            </p>
          </a>
          <a
            href="/zh-cn/library/competitive-analysis"
            className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              竞争分析
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
              弄清哪些域名真正占着你的搜索结果，诚实地量化关键词和外链差距，再决定哪些值得拿走。
            </p>
            <p className="mt-5 text-sm font-medium text-neutral-950">
              查看全部 {competitiveAnalysisStrategiesZhCn.length} 条策略{" "}
              <span aria-hidden="true">&rarr;</span>
            </p>
          </a>
          <a
            href="/zh-cn/library/site-audit"
            className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              站点审计
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
              把一次抓爬变成排进日程的工作：按严重程度分诊、把报告写到能获批、决定哪些页面该停止存在。
            </p>
            <p className="mt-5 text-sm font-medium text-neutral-950">
              查看全部 {siteAuditStrategiesZhCn.length} 条策略{" "}
              <span aria-hidden="true">&rarr;</span>
            </p>
          </a>
          <a
            href="/zh-cn/library/rank-tracking"
            className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              排名追踪
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
              挑出值得盯的关键词，知道 Search Console
              的数据到哪里为止，从客户站的地方追踪本地排名，写一份真的会被读的排名报告。
            </p>
            <p className="mt-5 text-sm font-medium text-neutral-950">
              查看全部 {rankTrackingStrategiesZhCn.length} 条策略{" "}
              <span aria-hidden="true">&rarr;</span>
            </p>
          </a>
          <a
            href="/zh-cn/library/link-building"
            className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              外链建设
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
              不必迷信分数就能读懂一份外链档案，报出那个真正推动排名的数字，并从已经在赚到链接的页面拿到链接。
            </p>
            <p className="mt-5 text-sm font-medium text-neutral-950">
              查看全部 {linkBuildingStrategiesZhCn.length} 条策略{" "}
              <span aria-hidden="true">&rarr;</span>
            </p>
          </a>
          <a
            href="/zh-cn/library/ai-visibility"
            className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              AI 可见度
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
              当买家问 ChatGPT、Claude、Gemini 和 Google 的 AI
              该选什么时，让你的品牌被点名、被引用、被推荐。
            </p>
            <p className="mt-5 text-sm font-medium text-neutral-950">
              查看全部 {aiVisibilityStrategiesZhCn.length} 条策略{" "}
              <span aria-hidden="true">&rarr;</span>
            </p>
          </a>
          <a
            href="/zh-cn/library/ai-agent-seo"
            className="block rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
              AI-Agent SEO
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
              通过你已经在用的助手做 SEO：接上
              MCP，分清定时任务和人该管的部分，把简报留给人，并让一次好的运行可以复现。
            </p>
            <p className="mt-5 text-sm font-medium text-neutral-950">
              查看全部 {aiAgentSeoStrategiesZhCn.length} 条策略{" "}
              <span aria-hidden="true">&rarr;</span>
            </p>
          </a>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          从一条策略开始
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          已经知道要做什么，就直接进工作流。
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {featuredStrategies.map((strategy) => (
            <a
              key={strategy.href}
              href={strategy.href}
              className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-neutral-900"
            >
              <h3 className="text-base font-semibold text-neutral-950">
                {strategy.title} <span aria-hidden="true">&rarr;</span>
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                {strategy.description}
              </p>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
