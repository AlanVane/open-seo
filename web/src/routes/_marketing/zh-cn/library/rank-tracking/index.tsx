import { createFileRoute } from "@tanstack/react-router";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { rankTrackingStrategiesZhCn } from "@/lib/strategy-libraries.zh-cn";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/library/rank-tracking";

const faqs = [
  {
    question: "什么是排名追踪？",
    answer:
      "按选定的关键词、选定的地点和设备，按固定周期查看网站在 Google 结果里的位置，并每次记下这个位置，好看出行情的变动。它回答的问题比 Search Console 更窄、更准确——后者报的是跨所有搜索者的平均位置。",
  },
  {
    question: "该跟踪多少个关键词？",
    answer:
      "多数站点 20 到 50 个。从 Search Console 里挑，那里能看出哪些查询已经带着真实展示量把你的站点排在第 4 到第 20，把每一个都系到一个能带来线索或收入的页面，再加一两个品牌词作对照。一张 500 行的追踪表，是一份没人读的报告。",
  },
  {
    question: "排名该多久查一次？",
    answer:
      "按周是有用的默认值。位置每天都会因为跟你的工作无关的原因变动，日检查多半只是把这种噪音按约七倍的成本记下来。迁移或发版期间按日查，然后回到按周。",
  },
  {
    question: "该跟踪移动端还是桌面端排名？",
    answer:
      "移动端，除非你知道你的客户从桌面搜索。多数查询现在以移动端优先，而且两边的结果页不一样。OpenSEO 默认移动端，也可以两边都追，但每次检查的成本会翻倍。",
  },
  {
    question: "Google Search Console 算排名追踪器吗？",
    answer:
      "不完全算。它按查询报的是跨设备、跨国家、跨日期混合出来的平均位置，而且只覆盖你自己的站点。它的 24 小时视图给的是近期初步数据，定稿报告更晚才到。对一个只想知道方向的单地点站点，这够用。追踪器补上的是每个关键词和设备的准确位置、排名的 URL、结果页特性，以及竞争对手，而且每次检查都要花钱。",
  },
  {
    question: "OpenSEO 的排名追踪要花多少钱？",
    answer:
      "取决于关键词数、设备、深度和周期，应用会在任何东西跑之前给出估算。作个参照：100 个关键词、只移动端、每周查前 40 名结果，每月最多花 $6 点数。托管应用上的排名检查需要每月 $10 的方案，它包含 $10 点数；自托管部署直接向数据提供方付费。",
  },
  {
    question: "能追踪某个城市的本地排名吗？",
    answer:
      "能。每个排名追踪器都从选定的地点量自然网站排名，所以同一批关键词可以从多个城镇分别追踪。要看商家档案在地图里的位置，用另一个 MCP 本地排名网格，它从 3×3 或 5×5 网格的每个点搜索。",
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
  { name: "排名追踪", path: PATH },
]);

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/rank-tracking/",
)({
  head: () =>
    buildPageSeo({
      title: "排名追踪：策略库",
      description:
        "四条排名追踪策略，写给没有 SEO 预算却要向上汇报的人：挑出关键词、弄清 Search Console 的数据到哪里为止、把本地位置追到位、写出真的会被读的报告。每条都包含一套工作流和一条可直接复制的 OpenSEO MCP 提示词。",
      path: PATH,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/library/rank-tracking"),
    }),
  component: RankTrackingLibraryPage,
});

function RankTrackingLibraryPage() {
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
          / <span>排名追踪</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          排名追踪策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          四条策略，写给每个月都得给某个人看一个数字的人：该跟踪哪些关键词、跟踪多少个，Search
          Console
          的免费数据到哪里为止，怎么从客户站的地方追踪本地生意，以及怎么写一份会被读下去的排名报告。每条都包含一套工作流和一条可直接复制的
          OpenSEO MCP 提示词。
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          怎么做不烧预算的关键词排名追踪？
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          从 Search Console
          已经给你的东西出发，只跟踪会有人读的东西，从客户站的地方量本地位置，并把变动汇报成业务数字的解释，而不是一张表。
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {rankTrackingStrategiesZhCn.map((strategy, index) => {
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
          为什么排名追踪买了就被放着不看
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          排名追踪器是最容易批下预算的 SEO
          工具，也最容易失去读者。它被买下来，因为位置是每个人都懂的数字；它被放着不看，因为一张
          300
          个关键词、配着红绿箭头的表，说不出任何一件让付钱的人在意的事到底有没有发生，几个月之后他们就不再打开它。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          修法在工具的上游。跟踪一份从 Search Console
          里挑出来的短清单，这样每一行都既是 Google
          已经为你排上、又是能挣到钱的页面。然后把位置汇报成点击做过什么的解释，而不是头条。上面四条策略就是这个顺序：选、量、本地就本地量、报。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          OpenSEO 的排名追踪查什么
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          一个追踪器就是域名、地点、语言。设备由你选（移动、桌面或都追，默认移动），看多深也由你选（前
          10 到前 100 名结果，默认
          40），周期同样自选（手动、每天、每周或每月）。每次检查按关键词和设备记录位置、上次位置、排上名的
          URL，以及结果页上的特性。一个追踪器最多装 1,000 个关键词（专业版
          2,500，最高版 5,000），一个项目最多 500
          个追踪器——这就是一家生意追多个地点的方法。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          建追踪器、加关键词都不花钱。检查才花点数，而且在每次定时新增和每次运行之前，应用都会显示一次检查最多能花多少。关键词数、设备、深度、周期彼此相乘，所以
          100 个关键词、移动端、深度 40、按周，每月最多
          $6；两边设备翻倍，改成每天再乘约七倍。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          在托管应用上，排名检查需要每月 $10 的方案，它每月含 $10
          点数；免费账户可以建追踪器，但它的检查不会运行。自托管部署不受这道门槛限制，直接向数据提供方付费。Search
          Console 读取——上面这些策略靠的就是它——两边都不花点数。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          你可以在{" "}
          <a
            href="/zh-cn/features/rank-tracking"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            排名追踪
          </a>{" "}
          页面跑完这一整套，也可以通过{" "}
          <a
            href="/zh-cn/docs/mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            OpenSEO MCP
          </a>
          ——它把追踪器暴露给 AI
          助手：建它、估成本、增删关键词、跑一次检查、读最新位置，同一段对话里还能用
          Search Console 和本地排名网格。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          排名追踪到哪里为止
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          三件追踪器告诉不了你的事，以及去哪里问。
        </p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700">
          <li>
            有没有人点了。位置描述一个结果页，点击描述人在它上面做了什么。记录在
            Search Console，而{" "}
            <a
              href="/zh-cn/library/keyword-research/gsc-programmatic-discovery"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              用 Search Console 做规模化发现
            </a>{" "}
            是把它读出规模的办法。这份记录并不完整：有一部分点击落在 Search
            Console 从不报告的查询上，{" "}
            <a
              href="/zh-cn/blogs/dark-queries"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              暗查询问题
            </a>{" "}
            解释了这件事并给出绕行办法。
          </li>
          <li>
            这个关键词值不值。一个词可以从第 14 爬到第 4
            却什么都没改变，因为需求本来不在，或者意图错了。{" "}
            <a
              href="/zh-cn/library/keyword-research/search-intent-mapping"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              搜索意图映射
            </a>{" "}
            排在追踪器之前，不是之后。
          </li>
          <li>
            AI
            助手是否推荐你。监测这事的工具只能给方向；答案是个性化的，背后没有第一方报告。把它当作信号报出来，挨着追踪器，绝不当作同一种数字。
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          排名追踪常见问题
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
            用自己的代理追排名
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
