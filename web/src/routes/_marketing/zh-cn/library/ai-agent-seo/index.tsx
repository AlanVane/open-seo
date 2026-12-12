import { createFileRoute } from "@tanstack/react-router";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { aiAgentSeoStrategiesZhCn } from "@/lib/strategy-libraries.zh-cn";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/library/ai-agent-seo";

const faqs = [
  {
    question: "什么是 AI 代理 SEO？",
    answer:
      "通过一个能调用工具的 AI 助手做 SEO：在同一段对话里读 Search Console、取关键词和 SERP 数据、查排名、跑抓取，再据此起草。这是一种工作方式，不是一种被找到的方式；AI 助手何时决定提到你的品牌，是另一个话题，由 AI 品牌可见度那一篇覆盖。",
  },
  {
    question: "AI 能替我做 SEO 吗？",
    answer:
      "它取数、筛选、排序和起草都比人快。它分不清机器查询和真人查询，定不了哪些关键词值得这份预算，也不知道客户会照着哪一条行动。这里的工作流让代理负责取数和起草，把决定和最后复核留给人。",
  },
  {
    question: "MCP 是什么，做 SEO 需要它吗？",
    answer:
      "模型上下文协议让 AI 助手调用外部工具并接收数据。没有它，助手只知道训练时学到的和你贴给它的东西。接上 SEO MCP 服务器后，它可以直接读取第一方数据和研究数据。OpenSEO 的 MCP 可连接 Claude Code、Claude Desktop、Codex 和 Cursor。",
  },
  {
    question: "哪些 SEO 任务该自动化，哪些不该？",
    answer:
      "输入输出固定、又不需要判断的都可以自动化：定时排名检查、拉取 Search Console、导出。让代理做输入多变、有人会读的工作：摘要、分组、起草。决定留给人：追踪什么、建什么、对客户说什么，以及任何你还写不下来的流程。",
  },
  {
    question: "该让 AI 写我的 SEO 内容吗？",
    answer:
      "它该写草稿，依据是人写的、带着读者、数据和逐字引文的简报。它不该写简报，人应该在结果上做一遍事实核对，再过一遍机器腔表达。反过来跑这个循环的团队，做出来的是精致但空洞的页面。",
  },
  {
    question: "怎么让 AI 代理的 SEO 工作可以复现？",
    answer:
      "三个习惯：把工作流存成助手会读的技能文件，给它一份记忆（比如每次运行前加载的项目上下文），让它记录每一次工具调用，使输出里的每个数字都能追溯到数据源。空白对话框是使用模型方差最大的方式，这三件事能去掉大部分方差。",
  },
  {
    question: "OpenSEO MCP 给代理带来什么？",
    answer:
      "Search Console 表现数据和 URL 检查不消耗额度，关键词指标与研究、实时 SERP 结果、域名与外链数据、带成本估算的排名追踪、站点审计、本地排名网格，以及项目共享上下文。关键词研究、竞争分析、站点审计、本地 SEO、外链挖掘、报告和项目设置这些代理技能可与它一起安装。",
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
  { name: "AI-Agent SEO", path: PATH },
]);

export const Route = createFileRoute("/_marketing/zh-cn/library/ai-agent-seo/")(
  {
    head: () =>
      buildPageSeo({
        title: "AI-Agent SEO：策略库",
        description:
          "四套通过 AI 助手做 SEO 的策略：接上 MCP 并跑出头五个提示词、分清定时任务和人该管的部分、把简报留给人，以及用技能、记忆和轨迹让一次好的运行可以再来一遍。每条都包含工作流和一条 OpenSEO MCP 提示词。",
        path: PATH,
        titleSuffix: "OpenSEO",
        alternates: pageAlternates("/library/ai-agent-seo"),
      }),
    component: AiAgentSeoLibraryPage,
  },
);

function AiAgentSeoLibraryPage() {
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
          / <span>AI-Agent SEO</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          AI-Agent SEO 策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          给那些已经把 Claude、Codex 或 Cursor 打开、并想让 SEO
          工作就发生在那里的人准备的四套策略：接什么、头五个提示词怎么问，定时任务该做什么、什么该留给人，为什么简报是人的活，以及怎么让一次好的运行再次发生。每一套都建立在通过
          OpenSEO MCP 的真实运行之上，最后都附一条可直接复制的提示词。
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          怎么通过 AI 代理做 SEO 而不偏离主线？
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          把数据交给代理，把决定留给自己，简报自己写，并让每次运行都留下痕迹。
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {aiAgentSeoStrategiesZhCn.map((strategy, index) => {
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
          为什么这和 AI 可见度是两份不同的库
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          有两件事都被叫作「AI SEO」，方向却相反。一件是你用 AI
          助手完成工作：取数、跑审计、起草页面。另一件是有人提问时 AI
          助手提到了你的品牌。这份库讲的是第一件。它不告诉你怎样被模型读到，而是告诉你怎样通过一个模型把活干完，以及人该站在哪里。至于被引用，那是{" "}
          <a
            href="/zh-cn/features/ai-brand-visibility"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            AI 品牌可见度
          </a>{" "}
          讲的事。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          这四页里的实践者每天都在用代理做
          SEO，既为客户也为自己站点上的项目。他们的共识比想象的多：代理是个手快但注意力短的司机，人是分诊员，知识住在简报里，而跑不出来第二次的运行，本来就不值得那些
          token。每条策略都建立在一次通过 OpenSEO MCP
          的真实调用上，包括那一次数据里混进了 AI 代理自己写的提示词。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          OpenSEO MCP 能给代理什么
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          一个服务器，可连接 Claude Code、Claude Desktop、Codex 或
          Cursor。通过它，助手能免费读取已接入属性的 Search Console 表现与 URL
          检查，取关键词指标与研究数据，抓取实时 SERP
          结果，读域名与外链数据，创建并运行带成本估算的排名追踪，启动并读取站点审计，跑本地排名网格，还能读写项目的共享上下文。走数据提供商的研究调用会消耗额度，调用前会说明。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          与它一起安装的还有那些{" "}
          <a
            href="/zh-cn/docs/skills"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            代理技能
          </a>
          ：一份份 SKILL.md
          文件，告诉助手每个工具各自该怎么用——关键词研究、竞争分析、站点审计、本地
          SEO、外链挖掘、报告和项目设置，另有一位 SEO
          教练在你拿不准时替你选工作流。{" "}
          <a
            href="/zh-cn/google-search-console-mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            Search Console MCP
          </a>{" "}
          不需要自建 Google Cloud 项目，也不需要自己配
          OAuth。每个客户端的配置写在{" "}
          <a
            href="/zh-cn/docs/mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            MCP 文档
          </a>
          里。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          这份库的边界
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          代理工作流给不了你的三件事，以及它们各自在哪里。
        </p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700">
          <li>
            AI 助手会不会推荐你。这是箭头的另一头，由{" "}
            <a
              href="/zh-cn/features/ai-brand-visibility"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              AI 品牌可见度
            </a>{" "}
            和{" "}
            <a
              href="/zh-cn/features/ai-search-prompts"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              AI 搜索提示词
            </a>{" "}
            衡量；驱动它们的，也正是驱动 Google
            的那些东西：相关的链接、提及和一个能回答问题的站点。
          </li>
          <li>
            哪个关键词值得投入的判断。代理几秒就能列出所有处在第 4 到 20
            位的查询；{" "}
            <a
              href="/zh-cn/library/keyword-research/search-intent-mapping"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              搜索意图分层
            </a>{" "}
            才是人决定想要其中哪些的方式。
          </li>
          <li>
            业务会读的那个数字。代理用{" "}
            <a
              href="/zh-cn/features/rank-tracking"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              排名追踪
            </a>{" "}
            和 Search Console 起草报告，但真正被读的形状是人给的。
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          AI 代理 SEO 常见问题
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
            接上 MCP，跑第一条提示词
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
            每条策略最后都附一条可直接复制的 MCP 提示词。OpenSEO
            开源、可以免费开始，不需要信用卡。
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
