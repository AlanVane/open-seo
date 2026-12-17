import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { DocsBody } from "fumadocs-ui/page";
import AhrefsFreeTrialContent, {
  frontmatter,
} from "../../../../content/marketing/ahrefs-free-trial.zh-cn.mdx";
import { APP_SIGN_UP_URL } from "@/lib/app-url";
import {
  buildPageSeo,
  pageAlternates,
  SITE_URL,
  toCanonicalUrl,
} from "@/lib/seo";

const PATH = "/zh-cn/ahrefs-free-trial";
const UPDATED = "2026-12-08";

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: frontmatter.title,
  description: frontmatter.description,
  url: toCanonicalUrl(PATH),
  dateModified: UPDATED,
  about: {
    "@type": "SoftwareApplication",
    name: "Ahrefs",
    url: "https://ahrefs.com/",
  },
  publisher: { "@type": "Organization", name: "OpenSEO", url: SITE_URL },
};

export const Route = createFileRoute("/_marketing/zh-cn/ahrefs-free-trial")({
  head: () =>
    buildPageSeo({
      title: "Ahrefs 免费试用：没有，以及哪些可以免费用",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/ahrefs-free-trial"),
    }),
  component: AhrefsFreeTrialPage,
});

function AhrefsFreeTrialPage() {
  return (
    <article className="mx-auto max-w-4xl text-neutral-900">
      <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          Ahrefs 免费试用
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

      <DocsBody className="min-w-0 text-neutral-800 [&_a]:!text-neutral-950 [&_h2]:!text-neutral-950 [&_h2_a]:!no-underline [&_h3]:!text-neutral-950 [&_h3_a]:!no-underline [&_h4_a]:!no-underline [&_h5_a]:!no-underline [&_h6_a]:!no-underline [&_li]:!text-neutral-700 [&_li_a]:font-medium [&_li_a]:underline [&_li_a]:decoration-[var(--color-brand-accent)] [&_li_a]:underline-offset-4 [&_li_a:hover]:!text-neutral-700 [&_p]:!text-neutral-700 [&_p_a]:font-medium [&_p_a]:underline [&_p_a]:decoration-[var(--color-brand-accent)] [&_p_a]:underline-offset-4 [&_p_a:hover]:!text-neutral-700 [&_strong]:!text-neutral-950">
        <AhrefsFreeTrialContent components={defaultMdxComponents} />
      </DocsBody>

      <section className="mt-14 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6">
        <p className="text-xl font-semibold tracking-tight text-neutral-950">
          付费之前先试用一个 SEO 工具
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          OpenSEO 从 0.50 美元试用额度开始，无需信用卡，之后每月 10 美元，含 10
          美元用量。它覆盖关键词研究、外链、竞品研究、排名跟踪和站点审计。{" "}
          <a
            href="/zh-cn/ahrefs-alternative"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            看看它和 Ahrefs 的对比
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
