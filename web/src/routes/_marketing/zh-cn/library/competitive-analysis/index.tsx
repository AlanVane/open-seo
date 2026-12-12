import { createFileRoute } from "@tanstack/react-router";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { competitiveAnalysisStrategiesZhCn } from "@/lib/strategy-libraries.zh-cn";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/library/competitive-analysis";

const faqs = [
  {
    question: "SEO 里的竞争对手分析是什么？",
    answer:
      "弄清哪些域名占着你想要搜索结果、它们排了哪些你没排的词，以及它们的优势来自内容、外链、品牌还是少数几个强页面。它和商业上的竞争对手分析不同，因为搜索排的是页面而不是公司，所以拿走你点击的域名，往往不是拿走你订单的公司。",
  },
  {
    question: "怎么找到竞争对手的网站？",
    answer:
      "拿一组你想排上去的词做对比，看哪些域名在这些结果里反复出现。一份从真实 SERP 量出来的名单，比凭记忆拼出来的名单可靠，而且它通常会把目录站、交易平台和视频平台，和你原本以为的那些公司列在一起。",
  },
  {
    question: "竞争对手分析有哪些类型？",
    answer:
      "做搜索相关的工作，有三类划分比任何正式框架都更要紧。直接竞争对手卖你卖的东西、排你想排的词。目录站和交易平台这类结构性结果，靠的是分类地位而不是优劣势。偶然竞争对手只靠一个强页面排上来。每一种都该有不同的应对，而把三种一概对待，是竞争分析最常出错的方式。",
  },
  {
    question: "有免费的竞争对手分析工具吗？",
    answer:
      "推理的那一半免费：读你在意的 SERP、读竞争对手的页面、查你自己的 Search Console。要花钱的是对方那边的排名关键词和外链数据，这也是为什么大型 SEO 套件要每月 $100 起。OpenSEO 是开源的，可以免费开始用；付费方案每月 $10，包含 $10 用量，不够可以加购。",
  },
  {
    question: "竞争对手流量估算有多准？",
    answer:
      "方向上有参考价值，数字上不可靠。估算由排名关键词、估算搜索量和假定的点击率建模而来，所以它把这三者的每个错误都继承下来，还会把一个域名经营的每条业务线都汇总进来。把它当数量级和趋势看，不要当数字去规划营收。",
  },
  {
    question: "什么是关键词差距分析？",
    answer:
      "竞争对手排了而你没排的那组关键词。只有在两边都去掉品牌词之后它才有用，否则差距里最大的一块，无非就是两家公司的名字不一样。",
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
  { name: "竞争分析", path: PATH },
]);

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/competitive-analysis/",
)({
  head: () =>
    buildPageSeo({
      title: "SEO 竞争对手分析：策略库",
      description:
        "四条竞争研究策略：找出真正跟你抢结果的域名、诚实地量化差距、决定哪些值得拿走。每条都包含一套工作流和一条可直接复制的 OpenSEO MCP 提示词。",
      path: PATH,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/library/competitive-analysis"),
    }),
  component: CompetitiveAnalysisLibraryPage,
});

function CompetitiveAnalysisLibraryPage() {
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
          / <span>竞争分析</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          竞争分析策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          四条竞争研究策略：找出真正跟你抢结果的域名、诚实地量化差距、决定哪些值得拿走。每条都包含一套工作流和一条可直接复制的
          OpenSEO MCP 提示词。
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          怎么做 SEO 的竞争对手分析？
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          不是靠填模板。搜索排的是页面而不是公司，所以有用的顺序是：先量出谁占着你想要的结果，再把比较里的噪音剔掉，看看对方的优势是否真像那个头条数字说的那么大，最后才决定建什么。这四条策略按这个顺序排。
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {competitiveAnalysisStrategiesZhCn.map((strategy, index) => {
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
          为什么竞争对手分析模板做不好 SEO
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          多数竞争分析材料是写给商业计划书的。它让你列出对手、列表比较他们的定价和定位、总结优势劣势。那份文档值得写，但它不会告诉你下一篇该发哪个页面。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          搜索竞争是按查询、按页面决出的。让你丢掉订单的公司，可能在你的结果里根本看不见；一个你从没想过的目录站，可能占着你要的十个位置里的三个。对
          SEO 有用的竞争分析必须从 SERP
          出发往回推，这也是这里每条策略都从量出来的数据而不是一串名字开始的原因。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          竞争分析工具实际给你什么
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          竞争报告里的每个数字，都是从它所描述的业务之外建模出来的。排名关键词是真的，因为爬虫确实看到了那个位置。流量估算不是测量值。权威分数是第三方发明的东西，Google
          并不读。把它们当层级和趋势读，工具就真的好用；把它们当事实读，你会拿着一个没人花得掉的数字规划一个季度。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          这些工作流里有数据支撑的部分，你可以用 OpenSEO 的{" "}
          <a
            href="/zh-cn/features/domain-overview"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            域名概览
          </a>{" "}
          和{" "}
          <a
            href="/zh-cn/features/backlink-checker"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            外链检查器
          </a>{" "}
          跑，也可以通过{" "}
          <a
            href="/zh-cn/docs/mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            OpenSEO MCP
          </a>{" "}
          跑——它让兼容的 AI
          助手一边走工作流，一边比较域名、拉排名关键词、读外链档案。{" "}
          <a
            href="/zh-cn/docs/skills/competitive-landscape"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            竞争格局
          </a>{" "}
          和{" "}
          <a
            href="/zh-cn/docs/skills/competitor-analysis"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            竞争对手分析
          </a>{" "}
          这两个代理技能，把同样的步骤打包成可复用的命令。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          竞争研究和关键词研究在哪里接上
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          竞争分析以一份关键词清单收尾，而{" "}
          <a
            href="/zh-cn/library/keyword-research"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            关键词研究库
          </a>{" "}
          从这里把活接过去。两者在三个具体的地方重叠。
        </p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700">
          <li>
            用来比较竞争对手的关键词集合，应该来自客户的说法，而不是你自己的分类页——这是{" "}
            <a
              href="/zh-cn/library/keyword-research/seed-from-conversation"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              从对话里找种子词
            </a>{" "}
            里的规矩。
          </li>
          <li>
            来自差距分析的关键词，仍然要先分组才能变成页面，用{" "}
            <a
              href="/zh-cn/library/keyword-research/cluster-topical-hubs"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              主题中心
            </a>{" "}
            和{" "}
            <a
              href="/zh-cn/library/keyword-research/search-intent-mapping"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              意图分层
            </a>{" "}
            。
          </li>
          <li>
            你自己的{" "}
            <a
              href="/zh-cn/library/keyword-research/gsc-programmatic-discovery"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              Search Console 查询
            </a>{" "}
            ，是这整件事里唯一一份量出来而不是估出来的数据。任何看起来反常的竞争数字，都拿它核一遍。
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          竞争分析常见问题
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
            用自己的代理跑一次竞争分析
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-brand-muted)]">
            每条策略最后都附一条可直接复制的 MCP 提示词。OpenSEO
            开源、可以免费试用，不需要信用卡。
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
