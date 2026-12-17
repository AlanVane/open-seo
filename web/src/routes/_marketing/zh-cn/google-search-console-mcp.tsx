import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { DocsBody } from "fumadocs-ui/page";
import GoogleSearchConsoleMcpContent, {
  frontmatter,
} from "../../../../content/marketing/google-search-console-mcp.zh-cn.mdx";
import { AddToAgentButtons } from "@/components/add-to-agent-links";
import {
  ComparisonTable,
  type ComparisonTableProps,
} from "@/components/comparison-table";
import {
  buildPageSeo,
  pageAlternates,
  SITE_URL,
  toCanonicalUrl,
} from "@/lib/seo";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/google-search-console-mcp";

const comparison: ComparisonTableProps = {
  columns: [
    { name: "OpenSEO", highlight: true },
    { name: "DIY 开源仓库" },
    { name: "数据管道工具" },
  ],
  rows: [
    {
      label: "设置",
      cells: [
        { text: "简单，引导式上手", tone: "positive" },
        { text: "Google Cloud 控制台约 30 分钟" },
        { text: "账号 + 连接器设置" },
      ],
    },
    {
      label: "Google Cloud 项目",
      cells: [
        { text: "不需要", tone: "positive" },
        { text: "需要", tone: "negative" },
        { text: "通常不需要", tone: "positive" },
      ],
    },
    {
      label: "运行成本",
      cells: [
        {
          text: "包含在每月 10 美元套餐里，零积分。自托管：软件免费",
          tone: "positive",
        },
        { text: "免费（花你的时间和自己的配额）" },
        { text: "付费或有限的免费档", tone: "negative" },
      ],
    },
    {
      label: "只读且安全",
      cells: [
        { text: "webmasters.readonly", tone: "positive", code: true },
        { text: "取决于你授予的权限范围" },
        { text: "不一定" },
      ],
    },
    {
      label: "为 SEO 而做",
      cells: [
        {
          text: "还能做关键词、排名和外链研究",
          tone: "positive",
        },
        { text: "只有 Search Console", tone: "negative" },
        { text: "偏重报表和分析" },
      ],
    },
    {
      label: "可自托管",
      cells: [
        { text: "可以", tone: "positive" },
        { text: "可以", tone: "positive" },
        { text: "不能", tone: "negative" },
      ],
    },
  ],
};

const softwareApplicationLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "OpenSEO Google Search Console MCP",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: toCanonicalUrl(PATH),
  description: frontmatter.description,
  offers: {
    "@type": "Offer",
    price: "10.00",
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "10.00",
      priceCurrency: "USD",
      billingDuration: 1,
      unitCode: "MON",
    },
  },
  provider: {
    "@type": "Organization",
    name: "OpenSEO",
    url: SITE_URL,
  },
};

export const Route = createFileRoute(
  "/_marketing/zh-cn/google-search-console-mcp",
)({
  head: () =>
    buildPageSeo({
      title: frontmatter.title,
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/google-search-console-mcp"),
    }),
  component: GoogleSearchConsoleMcpPage,
});

function GoogleSearchConsoleMcpPage() {
  return (
    <article className="mx-auto max-w-4xl text-neutral-900">
      <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          Search Console MCP
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          {frontmatter.title}
        </h1>
        {frontmatter.description ? (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-brand-muted)]">
            {frontmatter.description}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={APP_SIGN_UP_URL}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            开始使用
            <span className="ml-2" aria-hidden="true">
              &rarr;
            </span>
          </a>
        </div>
        <p className="mt-3 text-xs text-neutral-500">
          每月 10 美元，30 天退款保证。Search Console 工具不消耗积分。
        </p>
      </header>

      <DocsBody className="min-w-0 text-neutral-800 [&_a]:!text-neutral-950 [&_h2]:!text-neutral-950 [&_h2_a]:!no-underline [&_h3]:!text-neutral-950 [&_h3_a]:!no-underline [&_h4]:!text-neutral-950 [&_h4_a]:!no-underline [&_h5_a]:!no-underline [&_h6_a]:!no-underline [&_li]:!text-neutral-700 [&_li_a]:font-medium [&_li_a]:underline [&_li_a]:decoration-[var(--color-brand-accent)] [&_li_a]:underline-offset-4 [&_li_a:hover]:!text-neutral-700 [&_p]:!text-neutral-700 [&_p_a]:font-medium [&_p_a]:underline [&_p_a]:decoration-[var(--color-brand-accent)] [&_p_a]:underline-offset-4 [&_p_a:hover]:!text-neutral-700 [&_strong]:!text-neutral-950">
        <GoogleSearchConsoleMcpContent
          components={{
            ...defaultMdxComponents,
            AddToAgentButtons,
            ComparisonTable: () => <ComparisonTable {...comparison} />,
          }}
        />
      </DocsBody>

      <GoogleSearchConsoleMcpCta />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationLd),
        }}
      />
    </article>
  );
}

function GoogleSearchConsoleMcpCta() {
  return (
    <section className="mt-14 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6">
      <p className="text-xl font-semibold tracking-tight text-neutral-950">
        让你的 AI 读取真实的搜索数据
      </p>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
        用 Google 登录并选择你的资源。读取自己的数据零积分。支持 Claude、Codex、
        OpenClaw、OpenCode 和 Gemini。
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={APP_SIGN_UP_URL}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          开始使用
          <span className="ml-2" aria-hidden="true">
            &rarr;
          </span>
        </a>
        <a
          href="https://github.com/every-app/open-seo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--color-border-subtle)] bg-white px-4 text-sm font-medium text-neutral-950 transition-colors hover:border-neutral-950"
        >
          <GitHubIcon />在 GitHub 上点星
        </a>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.66-.31-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.05.14 3 .4c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
