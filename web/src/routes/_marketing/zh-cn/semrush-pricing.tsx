import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { DocsBody } from "fumadocs-ui/page";
import SemrushPricingContent, {
  frontmatter,
} from "../../../../content/marketing/semrush-pricing.zh-cn.mdx";
import { buildPageSeo, pageAlternates, SITE_URL, toCanonicalUrl } from "@/lib/seo";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

const PATH = "/zh-cn/semrush-pricing";
// Every price on this page was verified against semrush.com/pricing (and the
// competitors' pricing pages) on this date. Re-check them whenever you bump it.
const UPDATED = "2026-10-05";

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: frontmatter.title,
  description: frontmatter.description,
  url: toCanonicalUrl(PATH),
  dateModified: UPDATED,
  about: {
    "@type": "SoftwareApplication",
    name: "Semrush",
    url: "https://www.semrush.com/",
  },
  publisher: { "@type": "Organization", name: "OpenSEO", url: SITE_URL },
};

export const Route = createFileRoute("/_marketing/zh-cn/semrush-pricing")({
  head: () =>
    buildPageSeo({
      title: "Semrush 2026 年价格 - 新套餐、席位与附加组件",
      description: frontmatter.description,
      path: PATH,
      ogType: "article",
      alternates: pageAlternates("/semrush-pricing"),
    }),
  component: SemrushPricingPage,
});

function SemrushPricingPage() {
  return (
    <article className="mx-auto max-w-4xl text-neutral-900">
      <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          Semrush 价格
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          {frontmatter.title}
        </h1>
        {frontmatter.description ? (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-brand-muted)]">
            {frontmatter.description}
          </p>
        ) : null}
      </header>

      <DocsBody className="min-w-0 text-neutral-800 [&_a]:!text-neutral-950 [&_h2]:!text-neutral-950 [&_h2_a]:!no-underline [&_h3]:!text-neutral-950 [&_h3_a]:!no-underline [&_h4]:!text-neutral-950 [&_h4_a]:!no-underline [&_h5_a]:!no-underline [&_h6_a]:!no-underline [&_li]:!text-neutral-700 [&_li_a]:font-medium [&_li_a]:underline [&_li_a]:decoration-[var(--color-brand-accent)] [&_li_a]:underline-offset-4 [&_li_a:hover]:!text-neutral-700 [&_p]:!text-neutral-700 [&_p_a]:font-medium [&_p_a]:underline [&_p_a]:decoration-[var(--color-brand-accent)] [&_p_a]:underline-offset-4 [&_p_a:hover]:!text-neutral-700 [&_strong]:!text-neutral-950">
        <SemrushPricingContent components={defaultMdxComponents} />
      </DocsBody>

      <section className="mt-14 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6">
        <p className="text-xl font-semibold tracking-tight text-neutral-950">
          在为用不完的 Semrush 功能付费？
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          OpenSEO 覆盖关键词研究、排名监控、站点审计、外链和竞争对手研究，每月 10 美元起，含 10 美元用量。{" "}
          <a
            href="/zh-cn/semrush-alternative"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            看它与 Semrush 的对比
          </a>
          。
        </p>
        <div className="mt-5">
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
      </section>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
    </article>
  );
}
