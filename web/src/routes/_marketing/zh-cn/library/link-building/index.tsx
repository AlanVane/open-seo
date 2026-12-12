import { createFileRoute } from "@tanstack/react-router";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { linkBuildingStrategiesZhCn } from "@/lib/strategy-libraries.zh-cn";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/library/link-building";

const faqs = [
  {
    question: "什么是外链建设？",
    answer:
      "让别的网站链接到你，这样搜索引擎和那些站点上的人才会把你的页面当成值得指向的东西。算得上的链接来自讲同一个主题的站点，而真正推动排名的是有多少个不同的站链过来，不是有多少条链接。",
  },
  {
    question: "外链对 SEO 还有用吗？",
    answer:
      "有，播客上的从业者认为，随着链接越来越难拿，它可能比过去更要紧。变的是哪些算数：你所在的领域里相关的站点，压过另一个领域里分数高的站点；不同的引用域，压过同一个域名反复给的链接。AI 搜索系统也依赖同一套基于链接的权威信号。",
  },
  {
    question: "什么外链策略适合小生意？",
    answer:
      "做本地站点会报道的事：赞助、加入、主办、清理一个公园。找那些和你有同一个客户但跟你没有竞争关系的公司要个提及。做一个你这个领域的人会去搜的工具。然后数引用域，别数外链，并把那些卖链接的邮件当没看见。",
  },
  {
    question: "我需要多少条外链才能排上去？",
    answer:
      "和你那些排在前面的页面一样多的引用域，而且得来自同一个领域。外链数是靠不住的参考，因为一个站就能给出几百条。去查竞争对手档案里的引用域数字，再用外链差距分析看哪些域链了他们而没链你。",
  },
  {
    question: "OpenSEO 怎么帮做外链建设？",
    answer:
      "外链工具显示任意域名的外链、引用域、被链最多的页面、锚文本、是否跟随、域权威分数、垃圾分数和失效状态，带筛选和导出。免费的外链检查器不用登录就能看摘要。MCP 提供外链摘要和单条外链行；Top Pages 表请在应用里看。link-prospecting 技能把竞品工作流打包起来。",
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
  { name: "外链建设", path: PATH },
]);

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/link-building/",
)({
  head: () =>
    buildPageSeo({
      title: "外链建设：策略库",
      description:
        "三条来自以做外链为业的从业者的策略：不迷信分数就能读懂一份外链档案、报引用域而不是外链数、从已经在赚到链接的页面拿到链接。每条都包含一套工作流和一条可直接复制的 OpenSEO MCP 提示词。",
      path: PATH,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/library/link-building"),
    }),
  component: LinkBuildingLibraryPage,
});

function LinkBuildingLibraryPage() {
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
          / <span>外链建设</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          外链建设策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          三条策略，写给没有外链预算却要养大一个站点权威度的人：不迷信分数怎么读懂一份外链档案、该报哪个数字、下一条链接从哪里来。每一条都建在一份真实档案上，并包含一条可直接复制的
          OpenSEO MCP 提示词。
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          怎么拿到算得上的外链？
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          先读懂你已经有的，再数不同的来源，然后看哪些页面已经在赚到注意力。
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {linkBuildingStrategiesZhCn.map((strategy, index) => {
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
          为什么多数外链建设招来的是错的链接
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          外链建设是 SEO
          里卖家最多、测量最少的一块。卖家按一个分数给网络排序，而分数很容易买到。在一份真实档案上，最新三条链接来自一个赌场域名和两个链接卖家，没人要过，而那个赌场域名的域权威分数比排在它下面的相关站点还高。一套建立在分数上的策略会把这记成一次胜利。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          Unscripted SEO
          播客上的从业者——那些为客户做外链、并在自己站点上验证的人——描述了另一套操作顺序。相关性优先：链过来的站点讲你的主题，被链的页面也讲这个主题。然后是多样性：多少个不同的站点，而不是多少条链接。上面三条策略按这个顺序走，每一条都从一份真实外链档案出发，而不是假想的。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          OpenSEO 的外链分析显示什么
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          输入任意域名，你自己的或竞品的，概览会报外链、引用域、引用页面、域权威分数、垃圾分数、失效外链和页面，外加一年的外链与引用域历史，以及按月的新增与丢失链接。概览下面压着三张表：每条外链带来源页、目标页、锚文本、是否跟随、域权威分数、垃圾分数和首次发现日期；每个引用域带它的外链数和问题；还有按吸引到的链接排出来的被链最多的页面。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          外链表默认每个引用域一行，也可以切成每条单链，并按域权威分数、垃圾分数、链接类型和来源词筛选。所有内容都能导出。{" "}
          <a
            href="/zh-cn/backlink-checker"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            免费外链检查器
          </a>{" "}
          不用登录就能看任意域名的摘要和前 15 条链接。在应用里，一份域名概览约
          50 点数，一页 100 行外链约 30。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          你可以在{" "}
          <a
            href="/zh-cn/features/backlink-checker"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            外链检查器
          </a>{" "}
          页面跑完这一整套。{" "}
          <a
            href="/zh-cn/docs/mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            OpenSEO MCP
          </a>{" "}
          把概览和外链行给到 AI 助手，同一段对话里还能用 Search Console
          和关键词数据。Top Pages 表请在应用里看。{" "}
          <a
            href="/zh-cn/docs/skills/link-prospecting"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            link-prospecting 技能
          </a>{" "}
          把竞品工作流打包起来。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          外链建设到哪里为止
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          三件外链档案告诉不了你的事，以及去哪里问。
        </p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700">
          <li>
            哪些域链了你的竞争对手而没链你。这是一次跨档案的比较，而竞争分析库里的{" "}
            <a
              href="/zh-cn/library/competitive-analysis/backlink-gap-analysis"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              外链差距分析
            </a>{" "}
            就是干这件事的策略。
          </li>
          <li>
            那次提及算不算，如果它没带链接。没有链接的品牌提及和引用，正是 AI
            助手决定推荐谁的依据；一位嘉宾引用的数据显示，在 AI
            回答里被点名的品牌，大多来自它自己的域名之外。{" "}
            <a
              href="/zh-cn/features/ai-brand-visibility"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              AI 品牌可见度
            </a>{" "}
            量的是这一边；外链工具量不了。
          </li>
          <li>
            那个页面配不配得到这条链接。能赚到链接的页面通常是工具、一份数据或一场活动，而{" "}
            <a
              href="/zh-cn/library/keyword-research/positioning-to-demand"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              把定位对准需求
            </a>{" "}
            是在开口请人指向它之前，决定该建什么的办法。
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          外链建设常见问题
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
            用自己的代理读外链档案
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
