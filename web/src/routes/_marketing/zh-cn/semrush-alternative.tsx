import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { DocsBody } from "fumadocs-ui/page";
import SemrushAlternativeContent, {
  frontmatter,
} from "../../../../content/marketing/semrush-alternative.zh-cn.mdx";
import {
  ComparisonTable,
  type ComparisonTableProps,
} from "@/components/comparison-table";
import { buildPageSeo, pageAlternates, SITE_URL, toCanonicalUrl } from "@/lib/seo";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/semrush-alternative";
// Semrush prices and limits verified against semrush.com/pricing and the
// Semrush Knowledge Base on this date. Re-check them whenever you bump it.
const UPDATED = "2026-10-05";

const comparison: ComparisonTableProps = {
  columns: [{ name: "OpenSEO", highlight: true }, { name: "Semrush" }],
  rows: [
    {
      label: "起步价",
      cells: [
        { text: "每月 10 美元，含 10 美元用量", tone: "positive" },
        { text: "SEO 套餐：每月 139 美元，一个用户" },
      ],
    },
    {
      label: "套餐包含什么",
      cells: [
        { text: "全部功能和不限项目数", tone: "positive" },
        { text: "SEO 套餐含 5 个网站和 500 个可监控关键词" },
      ],
    },
    {
      label: "额外成员",
      cells: [
        { text: "无按人头收费", tone: "positive" },
        { text: "每人每月 45 美元起", tone: "negative" },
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
          text: "7 天试用，需绑卡。月付套餐不退款",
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
          text: "更大的数据库：142 个国家共 288 亿关键词",
          tone: "positive",
        },
      ],
    },
    {
      label: "排名监控",
      cells: [
        {
          text: "按天、按周或按月。100 个关键词每周监控单设备每月最多 6 美元",
          tone: "positive",
        },
        {
          text: "SEO 套餐每日监控 500 个关键词，Pro+ 为 1,500 个",
          tone: "positive",
        },
      ],
    },
    {
      label: "站点审计",
      cells: [
        {
          text: "每次审计最多 10,000 页，包含",
          tone: "positive",
        },
        {
          text: "所有付费套餐都包含",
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
          text: "Semrush 自有爬虫的更大索引",
          tone: "positive",
        },
      ],
    },
    {
      label: "AI agent 接入（MCP）",
      cells: [
        {
          text: "从免费试用起就包含",
          tone: "positive",
        },
        { text: "每月 199 美元起，只读" },
      ],
    },
    {
      label: "AI 搜索可见度",
      cells: [
        {
          text: "在 ChatGPT 和 AI Overviews 检查品牌，每次约 1 美元",
          tone: "positive",
        },
        {
          text: "每日提示词追踪，每月 99 美元起",
          tone: "positive",
        },
      ],
    },
    {
      label: "广告研究（PPC）",
      cells: [
        { text: "仅 CPC 数据", tone: "negative" },
        { text: "广告工具包每月 99 美元起", tone: "positive" },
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
      name: "Semrush",
      url: "https://www.semrush.com/",
    },
  ],
};

export const Route = createFileRoute("/_marketing/zh-cn/semrush-alternative")({
  head: () =>
    buildPageSeo({
      title: "每月 10 美元起的 Semrush 替代品 - AI 原生，开源",
      description:
        "每月 10 美元起的开源 Semrush 替代品：关键词研究、排名监控、站点审计和外链，为配合你的 AI agent 而做。",
      path: PATH,
      ogType: "article",
      alternates: pageAlternates("/semrush-alternative"),
    }),
  component: SemrushAlternativePage,
});

function SemrushAlternativePage() {
  return (
    <article className="mx-auto max-w-4xl text-neutral-900">
      <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          Semrush 替代品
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
        <SemrushAlternativeContent
          components={{
            ...defaultMdxComponents,
            ComparisonTable: () => <ComparisonTable {...comparison} />,
            SignUpButton,
          }}
        />
      </DocsBody>

      <section className="mt-14 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6">
        <p className="text-xl font-semibold tracking-tight text-neutral-950">
          在 Semrush 下次续费前试试 OpenSEO
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          先用免费试用额度，连接 Search Console，把你平时在 Semrush 里做的研究跑一遍。如果够用，你每月只需从 10 美元起付。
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
