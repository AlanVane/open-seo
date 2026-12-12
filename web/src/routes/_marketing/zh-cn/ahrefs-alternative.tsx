import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { DocsBody } from "fumadocs-ui/page";
import AhrefsAlternativeContent, {
  frontmatter,
} from "../../../../content/marketing/ahrefs-alternative.zh-cn.mdx";
import {
  ComparisonTable,
  type ComparisonTableProps,
} from "@/components/comparison-table";
import { buildPageSeo, pageAlternates, SITE_URL, toCanonicalUrl } from "@/lib/seo";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/ahrefs-alternative";
// Ahrefs prices and limits verified against ahrefs.com/pricing and
// help.ahrefs.com on this date. Re-check them whenever you bump it.
const UPDATED = "2026-10-05";

const comparison: ComparisonTableProps = {
  columns: [{ name: "OpenSEO", highlight: true }, { name: "Ahrefs" }],
  rows: [
    {
      label: "起步价",
      cells: [
        { text: "每月 10 美元，含 10 美元用量", tone: "positive" },
        { text: "Lite：每月 129 美元。Starter：每月 29 美元，不含 MCP" },
      ],
    },
    {
      label: "用量如何计费",
      cells: [
        {
          text: "积分支付的是新数据。回看或导出结果不消耗",
          tone: "positive",
        },
        {
          text: "Lite：每月 1,000 点积分。每份报告和每个筛选消耗一点",
          tone: "negative",
        },
      ],
    },
    {
      label: "额外成员",
      cells: [
        {
          text: "无按人头收费。他们的查询消耗你的积分",
          tone: "positive",
        },
        {
          text: "Lite：最多加 2 人，每人每月最高 40 美元",
          tone: "negative",
        },
      ],
    },
    {
      label: "试用与退款",
      cells: [
        {
          text: "0.5 美元免费试用额度，无需绑卡。30 天退款保证",
          tone: "positive",
        },
        {
          text: "无试用。退款仅限未使用的月付套餐",
          tone: "negative",
        },
      ],
    },
    {
      label: "关键词研究",
      cells: [
        {
          text: "211 个国家的搜索量和 CPC，其中 94 个国家含难度和意图",
          tone: "positive",
        },
        {
          text: "更大的数据库：217 个地区共 287 亿关键词",
          tone: "positive",
        },
      ],
    },
    {
      label: "外链",
      cells: [
        {
          text: "DataForSEO 的索引，含一年历史",
          tone: "positive",
        },
        {
          text: "Ahrefs 自有爬虫的更大索引。Lite 显示 6 个月历史",
          tone: "positive",
        },
      ],
    },
    {
      label: "排名监控",
      cells: [
        {
          text: "按天、按周或按月，按检查付费。100 个关键词每周监控单设备：每月最多 6 美元",
          tone: "positive",
        },
        { text: "Lite 含 750 个关键词，每周更新", tone: "positive" },
      ],
    },
    {
      label: "站点审计",
      cells: [
        {
          text: "每次审计最多 10,000 页。不渲染 JavaScript 的爬取不消耗积分",
          tone: "positive",
        },
        { text: "Lite：每月 100,000 爬取积分", tone: "positive" },
      ],
    },
    {
      label: "AI agent 接入（MCP）",
      cells: [
        {
          text: "10 美元套餐和免费试用都含。查询消耗积分",
          tone: "positive",
        },
        { text: "Lite 及以上。调用消耗 API 单位，Lite 每月 200,000 个" },
      ],
    },
    {
      label: "AI 搜索可见度",
      cells: [
        {
          text: "按需检查品牌在 ChatGPT 和 AI Overviews 的表现，每次约 1.09 美元",
          tone: "positive",
        },
        {
          text: "Brand Radar：每日提示词追踪，Lite 含 5 个提示词。完整索引每月 199 美元起",
          tone: "positive",
        },
      ],
    },
    {
      label: "内容写作",
      cells: [
        { text: "无内置写作工具", tone: "negative" },
        { text: "Content Kit 附加组件，每月 99 美元起", tone: "positive" },
      ],
    },
    {
      label: "开源",
      cells: [
        { text: "是。MIT 许可证，可自托管", tone: "positive" },
        { text: "否", tone: "negative" },
      ],
    },
  ],
};

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: frontmatter.title,
  description: frontmatter.description,
  url: toCanonicalUrl(PATH),
  dateModified: UPDATED,
  about: [
    { "@type": "SoftwareApplication", name: "OpenSEO", url: SITE_URL },
    {
      "@type": "SoftwareApplication",
      name: "Ahrefs",
      url: "https://ahrefs.com/",
    },
  ],
};

export const Route = createFileRoute("/_marketing/zh-cn/ahrefs-alternative")({
  head: () =>
    buildPageSeo({
      title: "每月 10 美元起的 Ahrefs 替代品 - AI 原生，开源",
      description:
        "每月 10 美元起的开源 Ahrefs 替代品，可免费试用：关键词研究、外链、竞争对手研究、排名监控和站点审计。",
      path: PATH,
      ogType: "article",
      alternates: pageAlternates("/ahrefs-alternative"),
    }),
  component: AhrefsAlternativePage,
});

function AhrefsAlternativePage() {
  return (
    <article className="mx-auto max-w-4xl text-neutral-900">
      <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          Ahrefs 替代品
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          {frontmatter.title}
        </h1>
        {frontmatter.description ? (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-brand-muted)]">
            {frontmatter.description}
          </p>
        ) : null}
        <SignUpButton />
        <p className="mt-3 text-xs text-neutral-500">无需信用卡。</p>
      </header>

      <DocsBody className="min-w-0 text-neutral-800 [&_a:not(.not-prose_a)]:!text-neutral-950 [&_h2]:!text-neutral-950 [&_h2_a]:!no-underline [&_h3]:!text-neutral-950 [&_h3_a]:!no-underline [&_h4]:!text-neutral-950 [&_h4_a]:!no-underline [&_h5_a]:!no-underline [&_h6_a]:!no-underline [&_li]:!text-neutral-700 [&_li_a]:font-medium [&_li_a]:underline [&_li_a]:decoration-[var(--color-brand-accent)] [&_li_a]:underline-offset-4 [&_li_a:hover]:!text-neutral-700 [&_p]:!text-neutral-700 [&_p_a]:font-medium [&_p_a]:underline [&_p_a]:decoration-[var(--color-brand-accent)] [&_p_a]:underline-offset-4 [&_p_a:hover]:!text-neutral-700 [&_strong]:!text-neutral-950">
        <AhrefsAlternativeContent
          components={{
            ...defaultMdxComponents,
            ComparisonTable: () => <ComparisonTable {...comparison} />,
            SignUpButton,
          }}
        />
      </DocsBody>

      <section className="mt-14 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6">
        <p className="text-xl font-semibold tracking-tight text-neutral-950">
          看看每月 10 美元能覆盖什么
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          先用免费试用额度，把你平时在 Ahrefs 里做的关键词、竞争对手和外链研究跑一遍。如果够用，你每月只需从 10 美元起付。
        </p>
        <SignUpButton />
      </section>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
    </article>
  );
}

function SignUpButton() {
  return (
    <div className="not-prose mt-6">
      <a
        href={APP_SIGN_UP_URL}
        className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        开始免费试用
        <span className="ml-2" aria-hidden="true">
          &rarr;
        </span>
      </a>
    </div>
  );
}
