import { createFileRoute } from "@tanstack/react-router";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { siteAuditStrategiesZhCn } from "@/lib/strategy-libraries.zh-cn";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/library/site-audit";

const faqs = [
  {
    question: "什么是技术 SEO 审计？",
    answer:
      "检查搜索引擎能不能访问、渲染和理解你的页面。它覆盖抓取入口、状态码、规范化与可索引信号、标题和标题层级、内链、重复内容、响应时间。它排在内容和外链工作之前，因为 Google 抓不到的页面上的内容问题，并不是你现在要解决的问题。",
  },
  {
    question: "技术 SEO 审计清单应该产出什么？",
    answer:
      "应该产出一份工单，而不是一个计数。按问题类型而不是按 URL 归组，只保留那些让页面无法被访问或理解的项，并把具体的修法附在每一条后面。一份列出 318 个页面上 1,180 个发现的报告，通常只是描述了大约十几种底层原因。",
  },
  {
    question: "为什么 SEO 审计会报出那么多问题？",
    answer:
      "因为多数检查是按页面跑的，而多数网站是模板化的，所以一个模板缺陷会被每个用到它的页面乘一遍。279 个页面缺少 meta description 是一次模板改动，不是 279 项任务。按成因归组，才能把这个数字变回能干的工作。",
  },
  {
    question: "什么是索引膨胀，怎么判断我有没有？",
    answer:
      "有资格被索引的 URL，比这个网站真正要说的事情多：分页、筛选参数、标签归档、按条目的固定链接。爬虫判断不了你有没有，因为每一个膨胀页面都返回 200，也都能通过自己的检查。改用 Search Console 抽查一批可疑 URL：如果Google 不认识它们，或者被规范化掉了，那就没什么可删。",
  },
  {
    question: "我的 SEO 爬虫为什么被挡住了？",
    answer:
      "反爬层拒绝了它，通常是 403、429 限流或者人机验证，而且通常来自 CDN 边缘而不是你的服务器。Googlebot 一般被豁免，因为厂商会用反向 DNS 验证它；第三方爬虫没有这个待遇。访问修好之前，审计里其他每个数字只覆盖被送达的那些页面。",
  },
  {
    question: "有免费的 SEO 审计工具吗？",
    answer:
      "有一部分。Google Search Console 免费报告你自己已验证属性的覆盖和索引情况，凡是 Google 自己的事，它比任何第三方估算都更可靠。爬虫补上 Search Console 不给的站内和内链画面。OpenSEO 是开源的，可以免费开始，免费方案每次爬 50 个页面；付费方案每月 $10，把上限提到每次 10,000 个页面。",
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
  { name: "站点审计", path: PATH },
]);

export const Route = createFileRoute("/_marketing/zh-cn/library/site-audit/")({
  head: () =>
    buildPageSeo({
      title: "技术 SEO 审计：策略库",
      description:
        "三条把抓爬变成排进日程的工作的策略：按严重程度分诊、把报告写到能获批、决定哪些页面该停止存在。每条都包含一套工作流和一条可直接复制的 OpenSEO MCP 提示词。",
      path: PATH,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/library/site-audit"),
    }),
  component: SiteAuditLibraryPage,
});

function SiteAuditLibraryPage() {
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
          / <span>站点审计</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          站点审计策略库
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          三条把一次抓爬变成排进日程的工作的策略：按严重程度给发现分诊、把报告写到能获批、决定哪些页面该停止存在。每条都包含一套工作流和一条可直接复制的
          OpenSEO MCP 提示词。
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          怎么跑一次以修复收尾的站点审计？
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          按严重程度给发现排序，决定哪些值得占掉某个人的一个迭代周期，然后把论证写到能让这项工作被批准。删页面是另一个决定，它需要自己的证据。
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {siteAuditStrategiesZhCn.map((strategy, index) => {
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
          为什么多数审计停在最后一步之前
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          爬虫擅长找问题，但对哪些对你的业务要紧没有判断。于是得到一份清单，清单很长，而其中最贵的部分——决定拿它干什么——被一路推到最后，推到没人还记得当初为什么跑这次抓爬。审计失败不是因为发现错了，而是因为把
          1,180 个问题准确描述一遍，给为此付钱的人留不下任何判断的余地。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          两个习惯能补上这个缺口的大半。按底层成因而不是按 URL
          归组，因为模板化的网站会把一个错误放大成几百行；把修法跟着发现一起带，读报告的人才不必先去搞清什么是规范化冲突才能动手。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          OpenSEO 的站点审计检查什么
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          爬虫遵循 robots.txt，并且只在同一个来源内活动。它检查 33
          类问题，分三个严重程度：四个严重项（爬虫被挡、5xx
          错误、内链断掉、缺少标题），20
          个警告覆盖重复标题与描述、重复内容、缺失或多个
          H1、重定向链与环、规范化冲突、内容单薄、图片缺少替代文本、孤儿页面和死端，另有九个信息项管字数、标题顺序、响应时间，以及有意设置的不可索引或规范化信号。每一类问题都带一份针对它写的{" "}
          <code>how_to_fix</code>。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          你可以在{" "}
          <a
            href="/zh-cn/features/site-audit"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            站点审计
          </a>{" "}
          页面跑完这一整套，也可以通过{" "}
          <a
            href="/zh-cn/docs/mcp"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            OpenSEO MCP
          </a>
          ——它让兼容的 AI
          助手在一段对话里启动抓爬、轮询进度、读问题和修法，并把单个 URL 和
          Google Search Console 对照起来查。{" "}
          <a
            href="/zh-cn/docs/skills/seo-audit"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            站点审计（seo-audit）
          </a>{" "}
          这个代理技能，把同样的步骤打包成可复用的命令。
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          免费账户每次可以爬 50 个页面，多数展示型站点够用了。更大的抓爬在每月
          $10 的方案上可以跑到 10,000 个页面。Lighthouse 是可选的，最多抽样 10
          个代表性页面，而不是每个 URL 都跑。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          哪些地方需要抓爬给不了的数据
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-700">
          最有价值的审计产出里有两条是决定而不是缺陷，没有哪个爬虫会把它们报成一行。
        </p>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700">
          <li>
            哪些坏页面本来就不会有人访问。严重程度是问题的属性，价值是页面的属性。把严重项清单和你的{" "}
            <a
              href="/zh-cn/library/keyword-research/gsc-programmatic-discovery"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              Search Console 查询和页面
            </a>{" "}
            对一遍，要紧的修复就会从只是正确的那些里分出来。
          </li>
          <li>
            一墙近乎相同的 URL 到底有没有进索引。爬虫报 800 个健康页面；URL
            检查会告诉你 Google 从没抓过其中 795 个。
          </li>
          <li>
            竞争对手的优势是技术性的还是结构性的。重做模板之前，先看{" "}
            <a
              href="/zh-cn/library/competitive-analysis/find-your-real-competitors"
              className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
            >
              真正占着你的结果的域名
            </a>
            ，因为它们里有一半常常是你本来就没打算超越的目录站。
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          站点审计常见问题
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
            用自己的代理跑一次站点审计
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
