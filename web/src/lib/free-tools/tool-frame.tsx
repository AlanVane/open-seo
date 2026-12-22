import type { ReactNode } from "react";
import { APP_SIGN_UP_URL } from "@/lib/app-url";
import { toolFrameCopy } from "@/lib/free-tools/copy";
import { type FreeTool, freeTools } from "@/lib/free-tools/tool-pages";
import { freeToolsZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildBreadcrumbJsonLd, SITE_URL, toCanonicalUrl } from "@/lib/seo";
import { siteHref, type SiteLocale } from "@/lib/site-i18n";

type ToolHighlight = { title: string; description: string };

/** A longer answer to a question people bring to the tool, shown above the FAQ. */
type ToolSection = { heading: string; body: ReactNode };

type ToolFrameProps = {
  tool: FreeTool;
  heading: string;
  wideHeading?: boolean;
  subhead: string;
  highlights: ToolHighlight[];
  sections?: ToolSection[];
  faqs: ToolFaq[];
  cta: { heading: string; body: string; featureLabel: string };
  children: ReactNode;
  locale?: SiteLocale;
};

/**
 * The shared shape of a free tool page: hero, the tool itself, what you get,
 * any longer sections, FAQ, closing CTA, sibling tools, and the JSON-LD blocks.
 */
export function ToolFrame({
  tool,
  heading,
  wideHeading = false,
  subhead,
  highlights,
  sections,
  faqs,
  cta,
  children,
  locale = "en",
}: ToolFrameProps) {
  const t = toolFrameCopy[locale];
  return (
    <article className="mx-auto max-w-5xl">
      <header className={wideHeading ? undefined : "max-w-3xl"}>
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          {t.badge}
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          {heading}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--color-brand-muted)]">
          {subhead}
        </p>
      </header>

      <div className="mt-8">{children}</div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          {t.whatYouGet}
        </h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {highlights.map((item, index) => (
            <li
              key={item.title}
              className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5"
            >
              <span className="font-mono text-sm tabular-nums text-[var(--color-brand-accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-base font-semibold text-neutral-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {sections?.map((section) => (
        <section key={section.heading} className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
            {section.heading}
          </h2>
          <div className="mt-3 space-y-3 text-base leading-7 text-neutral-700 [&_a]:font-medium [&_a]:text-neutral-950 [&_a]:underline [&_a]:decoration-[var(--color-brand-accent)] [&_a]:underline-offset-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_strong]:text-neutral-950 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {section.body}
          </div>
        </section>
      ))}

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          {t.faq}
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

      <section className="mt-12 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6 md:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          {cta.heading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          {cta.body}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a
            href={APP_SIGN_UP_URL}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            {t.tryOpenSeo}
            <span aria-hidden="true" className="ml-2">
              &rarr;
            </span>
          </a>
          <a
            href={siteHref(tool.featureHref, locale)}
            className="text-sm font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            {cta.featureLabel}
            <span aria-hidden="true" className="ml-1">
              &rarr;
            </span>
          </a>
        </div>
      </section>

      <RelatedTools tool={tool} locale={locale} />

      {buildToolJsonLd(tool, faqs, locale).map((block) => (
        <script
          key={block["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </article>
  );
}

function RelatedTools({
  tool,
  locale,
}: {
  tool: FreeTool;
  locale: SiteLocale;
}) {
  const t = toolFrameCopy[locale];
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
        {t.moreFreeTools}
      </h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {tool.related
          .map((slug) => freeTools[slug])
          .map((sibling) => {
            const zh = freeToolsZh[sibling.slug];
            return (
              <a
                key={sibling.slug}
                href={siteHref(sibling.path, locale)}
                className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-4 transition-colors hover:border-neutral-900"
              >
                <span className="text-sm font-medium text-neutral-950">
                  {locale === "zh-cn" ? zh.name : sibling.name}
                  <span
                    aria-hidden="true"
                    className="ml-1 text-[var(--color-brand-accent)]"
                  >
                    &rarr;
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-5 text-[var(--color-brand-muted)]">
                  {locale === "zh-cn" ? zh.shortDescription : sibling.shortDescription}
                </span>
              </a>
            );
          })}
      </div>
      <div className="mt-4">
        <a
          href={siteHref("/tools", locale)}
          className="text-sm font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
        >
          {t.allFreeTools}
          <span aria-hidden="true" className="ml-1">
            &rarr;
          </span>
        </a>
      </div>
    </section>
  );
}

type ToolFaq = { question: string; answer: string };

/**
 * Every free tool page emits the same three blocks: the tool itself, its FAQ,
 * and the Home -> Free tools -> Tool trail.
 */
function buildToolJsonLd(tool: FreeTool, faqs: ToolFaq[], locale: SiteLocale) {
  const zh = freeToolsZh[tool.slug];
  const name = locale === "zh-cn" ? zh.name : tool.name;
  const description =
    locale === "zh-cn" ? zh.shortDescription : tool.shortDescription;
  const path = locale === "zh-cn" ? `/zh-cn${tool.path}` : tool.path;
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `OpenSEO ${name}`,
      applicationCategory: "SEO",
      operatingSystem: "Web",
      url: toCanonicalUrl(path),
      description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      provider: {
        "@type": "Organization",
        name: "OpenSEO",
        url: SITE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildBreadcrumbJsonLd([
      { name: locale === "zh-cn" ? "首页" : "Home", path: locale === "zh-cn" ? "/zh-cn" : "/" },
      { name: locale === "zh-cn" ? "免费工具" : "Free tools", path: locale === "zh-cn" ? "/zh-cn/tools" : "/tools" },
      { name, path },
    ]),
  ];
}
