import { createFileRoute } from "@tanstack/react-router";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { keywordResearchStrategiesZhCn } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research";

const faqs = [
  {
    question: "SEO 的关键词研究怎么做？",
    answer:
      "从客户的说法里取种子词，扩成问句和长尾，按意图打标签，聚成一个页面对一种意图的主题中心，最后用 Search Console 校验。搜索量是最后一道筛子，不是起点。",
  },
  {
    question: "怎么做免费的关键词研究？",
    answer:
      "发现的那一半靠你已有的来源就够：客户对话、Google 的自动补全和「其他人还在问」、你的 Search Console。高质量的 SEO 数据是要花钱的，这也是为什么大型 SEO 套件每月 $100 起。OpenSEO 可以免费开始用；付费方案每月 $10 起，包含 $10 用量。需要更多可以加购点数。",
  },
  {
    question: "不用 Google Keyword Planner 能做关键词研究吗？",
    answer:
      "能。Keyword Planner 会合并近义变体，报的是为广告规划设计的近似搜索量。用它给商业价值做合理性检查，不要把它当作发现主题的唯一来源。",
  },
  {
    question: "关键词的三种类型是什么？",
    answer:
      "不存在普遍适用的三种。OpenSEO 用四种意图类型：信息型、导航型、商业型、交易型。按形状分，词常被归为头部词、中部词和长尾词。",
  },
  {
    question: "给博客怎么做关键词研究？",
    answer:
      "博客赢在长尾：挖问句、聚成主题中心，让每篇文章把一个问句意图吃透，而不是十条都浅蹭一遍。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: "策略库", path: "/zh-cn/library" },
  { name: "关键词研究", path: PATH },
]);

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/keyword-research/",
)({
  head: () =>
    buildPageSeo({
      title: "关键词研究怎么做：策略库",
      description:
        "八条需求发现策略，全部来自对在职 SEO 从业者的访谈，每条都配一套工作流和一条用于数据步骤的 OpenSEO MCP 提示词。",
      path: PATH,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/library/keyword-research"),
    }),
  component: KeywordResearchLibraryPage,
});

function KeywordResearchLibraryPage() {
  return (
    <article className="mx-auto max-w-5xl">
      <header className="max-w-3xl">
        <nav
          aria-label="面包屑导航"
          className="text-sm text-[var(--color-brand-muted)]"
        >
          <a
            href="/zh-cn/library"
            className="font-medium text-[var(--color-brand-accent)]"
          >
            策略库
          </a>{" "}
          / <span>关键词研究</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          关键词研究策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          八条需求发现策略，全部来自对在职 SEO
          从业者的访谈，每条都配一套工作流和一条用于数据步骤的 OpenSEO MCP
          提示词。
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          怎么通过发现需求做关键词研究
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          多数教程教你导出一份搜索量报表，然后从大到小排。这里的策略起点更早，早到需求产生的地方：客户的说法、问句挖掘、你自己的
          Search Console。它们的终点是按意图映射好的页面，而不是塞进段落的
          keywords。每条策略都有一遍走查，和一条用于数据步骤的可直接复制的 MCP
          提示词。
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {keywordResearchStrategiesZhCn.map((strategy, index) => {
            const number = String(index + 1).padStart(2, "0");
            const body = (
              <>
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
              </>
            );
            return (
              <a
                key={strategy.href}
                href={strategy.href}
                className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-neutral-900"
              >
                {body}
              </a>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          怎么补 Google Keyword Planner 的不足
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          Keyword Planner
          是为规划搜索广告活动而做的。它的历史指标会合并近义变体，报的是近似的月搜索量，所以只能当方向参考，别当成完整的内容发现数据集。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          这份库里的策略用三个你能亲自检查的来源补它：客户的说法（策略
          01）、Google 自己的问句入口（策略 02）、你的 Search Console 现实（策略
          05）。搜索量数据仍然要紧，但它在你看懂客户说法和搜索意图之后才最好用。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          免费的需求发现来源
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          Google 的免费入口（自动补全、「其他人还在问」）加上你自己的 Search
          Console，就够支撑发现这一步。这些工作流里有数据支撑的部分，你可以用{" "}
          <a
            href="/zh-cn/features/keyword-research"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            OpenSEO 的关键词研究
          </a>{" "}
          和已接入的 Search Console 跑。OpenSEO 开源、可自托管，它的{" "}
          <a
            href="/zh-cn/docs/mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            MCP
          </a>{" "}
          让兼容的 AI 助手一边走工作流一边查这两个来源。它的{" "}
          <a
            href="/zh-cn/keyword-research-mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            关键词研究 MCP
          </a>{" "}
          页面列出了它使用的工具，
          <a
            href="/zh-cn/docs/skills/keyword-research"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            关键词研究技能
          </a>
          则为助手安排工作顺序。高质量 SEO 数据是大型套件每月 $100
          起的原因；OpenSEO 的付费方案每月 $10 起，包含 $10
          用量，需要更多可以加购。你可以免费开始用。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          关键词研究常见问题
        </h2>
        <div className="mt-5 divide-y divide-[var(--color-border-subtle)] rounded-lg border border-[var(--color-border-subtle)] bg-white">
          {faqs.map((faq) => (
            <div key={faq.question} className="p-5">
              <h3 className="text-sm font-semibold text-neutral-900">
                {faq.question}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-[var(--color-brand-muted)]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6 sm:flex-row sm:items-center md:p-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
            关键词研究工作手册
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
            八条访谈支撑的策略，加一份从种子词到简报的清单，做成一份可用的
            PDF。不设门槛。
          </p>
        </div>
        <a
          href="/library/keyword-research/keyword-research-playbook.pdf"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          下载工作手册
          <span aria-hidden="true" className="ml-2">
            &rarr;
          </span>
        </a>
      </section>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </article>
  );
}
