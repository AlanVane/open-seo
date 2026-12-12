import { createFileRoute } from "@tanstack/react-router";
import { freeToolList } from "@/lib/free-tools/tool-pages";
import { freeToolsZh, toolsHubZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { buildBreadcrumbJsonLd, buildPageSeo, pageAlternates } from "@/lib/seo";
import { siteHref } from "@/lib/site-i18n";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

export const Route = createFileRoute("/_marketing/zh-cn/tools")({
  head: () =>
    buildPageSeo({
      title: toolsHubZh.head.title,
      description: toolsHubZh.head.description,
      path: "/zh-cn/tools",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/tools"),
    }),
  component: ToolsPage,
});

const breadcrumbLd = buildBreadcrumbJsonLd([
  { name: toolsHubZh.breadcrumbHome, path: "/zh-cn" },
  { name: toolsHubZh.breadcrumbTools, path: "/zh-cn/tools" },
]);

function ToolsPage() {
  return (
    <article className="mx-auto max-w-5xl">
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          {toolsHubZh.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          {toolsHubZh.heading}
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          {toolsHubZh.subhead}
        </p>
      </header>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {freeToolList.map((tool) => {
          const zh = freeToolsZh[tool.slug];
          return (
            <a
              key={tool.slug}
              href={siteHref(tool.path, "zh-cn")}
              className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-neutral-900"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-base font-semibold text-neutral-950">
                  {zh.name}
                  <span
                    aria-hidden="true"
                    className="ml-1 text-[var(--color-brand-accent)]"
                  >
                    &rarr;
                  </span>
                </h2>
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                {zh.shortDescription}
              </p>
            </a>
          );
        })}
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-neutral-950">
          {toolsHubZh.gscHeading}
        </h2>
        <a
          href={siteHref("/google-search-console-mcp", "zh-cn")}
          className="mt-4 block rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-neutral-900"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-base font-semibold text-neutral-950">
              Google Search Console MCP
              <span
                aria-hidden="true"
                className="ml-1 text-[var(--color-brand-accent)]"
              >
                &rarr;
              </span>
            </h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
            {toolsHubZh.gscDescription}
          </p>
        </a>
      </section>

      <section className="mt-12 rounded-xl border border-[var(--color-border-subtle)] bg-white p-6 md:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          {toolsHubZh.whyHeading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-brand-muted)]">
          {toolsHubZh.whyBody}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a
            href={APP_SIGN_UP_URL}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            {toolsHubZh.tryCta}
            <span aria-hidden="true" className="ml-2">
              &rarr;
            </span>
          </a>
          <a
            href={siteHref("/features", "zh-cn")}
            className="text-sm font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            {toolsHubZh.seeAllFeatures}
            <span aria-hidden="true" className="ml-1">
              &rarr;
            </span>
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </article>
  );
}
