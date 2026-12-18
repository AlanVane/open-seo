import type { ReactNode } from "react";
import { DocsBody } from "fumadocs-ui/page";
import { APP_SIGN_UP_URL } from "@/lib/app-url";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { siteHref, type SiteLocale } from "@/lib/site-i18n";

const KEYWORD_RESEARCH_LIBRARY = {
  name: "Keyword Research",
  path: "/library/keyword-research",
};

type LibraryRef = {
  name: string;
  path: string;
};

type LibrarySpokePageProps = {
  title: string;
  description?: string;
  crumb: string;
  path: string;
  library?: LibraryRef;
  locale?: SiteLocale;
  children: ReactNode;
};

const LIBRARY_COPY = {
  en: {
    root: "Strategy Library",
    rootHref: "/library",
    breadcrumb: "Breadcrumb",
    ctaTitle: "Run this strategy in OpenSEO",
    ctaBody:
      "Run the MCP prompt in this guide with OpenSEO. OpenSEO is open source, free to try, and does not require a credit card.",
    ctaStart: "Start with OpenSEO",
    ctaBack: (name: string) => `Back to ${name}`,
  },
  "zh-cn": {
    root: "策略库",
    rootHref: "/zh-cn/library",
    breadcrumb: "面包屑导航",
    ctaTitle: "在 OpenSEO 里运行这条策略",
    ctaBody:
      "用 OpenSEO 运行本指南中的 MCP 提示。OpenSEO 开源、可免费试用，不需要信用卡。",
    ctaStart: "从 OpenSEO 开始",
    ctaBack: (name: string) => `返回${name}`,
  },
} as const;

export function LibrarySpokePage({
  title,
  description,
  crumb,
  path,
  library = KEYWORD_RESEARCH_LIBRARY,
  locale = "en",
  children,
}: LibrarySpokePageProps) {
  const copy = LIBRARY_COPY[locale];
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: copy.root, path: copy.rootHref },
    { name: library.name, path: library.path },
    { name: crumb, path },
  ]);

  return (
    <article className="mx-auto max-w-3xl text-neutral-900">
      <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
        <nav
          aria-label={copy.breadcrumb}
          className="text-sm text-[var(--color-brand-muted)]"
        >
          <a
            href={siteHref(copy.rootHref, locale)}
            className="font-medium text-[var(--color-brand-accent)]"
          >
            {copy.root}
          </a>{" "}
          /{" "}
          <a
            href={siteHref(library.path, locale)}
            className="font-medium text-[var(--color-brand-accent)]"
          >
            {library.name}
          </a>{" "}
          / <span>{crumb}</span>
        </nav>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-brand-muted)]">
            {description}
          </p>
        ) : null}
      </header>

      <DocsBody className="min-w-0 text-neutral-800 [&_a]:!text-neutral-950 [&_h2]:!text-neutral-950 [&_h2_a]:!no-underline [&_h3]:!text-neutral-950 [&_h3_a]:!no-underline [&_li]:!text-neutral-700 [&_li_a]:font-medium [&_li_a]:underline [&_li_a]:decoration-[var(--color-brand-accent)] [&_li_a]:underline-offset-4 [&_li_a:hover]:!text-neutral-700 [&_p]:!text-neutral-700 [&_p_a]:font-medium [&_p_a]:underline [&_p_a]:decoration-[var(--color-brand-accent)] [&_p_a]:underline-offset-4 [&_p_a:hover]:!text-neutral-700 [&_strong]:!text-neutral-950">
        {children}
      </DocsBody>

      <LibrarySpokeCta library={library} locale={locale} />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </article>
  );
}

function LibrarySpokeCta({
  library,
  locale,
}: {
  library: LibraryRef;
  locale: SiteLocale;
}) {
  const copy = LIBRARY_COPY[locale];
  return (
    <section className="mt-14 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6">
      <p className="text-xl font-semibold tracking-tight text-neutral-950">
        {copy.ctaTitle}
      </p>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
        {copy.ctaBody}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={APP_SIGN_UP_URL}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          {copy.ctaStart}
          <span className="ml-2" aria-hidden="true">
            &rarr;
          </span>
        </a>
        <a
          href={siteHref(library.path, locale)}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-white px-4 text-sm font-medium text-neutral-950 transition-colors hover:border-neutral-950"
        >
          {copy.ctaBack(library.name)}
        </a>
      </div>
    </section>
  );
}
