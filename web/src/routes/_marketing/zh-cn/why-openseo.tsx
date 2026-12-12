import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { DocsBody } from "fumadocs-ui/page";
import WhyOpenSeoContent, {
  frontmatter,
} from "../../../../content/marketing/why-openseo.zh-cn.mdx";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

export const Route = createFileRoute("/_marketing/zh-cn/why-openseo")({
  head: () =>
    buildPageSeo({
      title: "为什么选择 OpenSEO？为你和你的 AI agent 而做的 SEO",
      description: frontmatter.description,
      path: "/zh-cn/why-openseo",
      alternates: pageAlternates("/why-openseo"),
    }),
  component: WhyOpenSeoPage,
});

function WhyOpenSeoPage() {
  return (
    <article className="mx-auto max-w-3xl text-neutral-900">
      <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          {frontmatter.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          把 SEO 做简单。让 AI 为你的业务干活。
        </p>
      </header>

      <DocsBody className="min-w-0 text-neutral-800 [&_a]:!text-neutral-950 [&_h2]:!text-neutral-950 [&_h2_a]:!no-underline [&_h3]:!text-neutral-950 [&_h3_a]:!no-underline [&_li]:!text-neutral-700 [&_li_a]:font-medium [&_li_a]:underline [&_li_a]:decoration-[var(--color-brand-accent)] [&_li_a]:underline-offset-4 [&_li_a:hover]:!text-neutral-700 [&_p]:!text-neutral-700 [&_p_a]:font-medium [&_p_a]:underline [&_p_a]:decoration-[var(--color-brand-accent)] [&_p_a]:underline-offset-4 [&_p_a:hover]:!text-neutral-700 [&_strong]:!text-neutral-950">
        <WhyOpenSeoContent components={defaultMdxComponents} />
      </DocsBody>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={APP_SIGN_UP_URL}
          className="inline-flex h-11 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          开始使用
        </a>
        <a
          href="/docs/agent-setup"
          className="inline-flex h-11 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-white px-5 text-sm font-medium text-neutral-950 transition-colors hover:border-neutral-950"
        >
          连接你的 AI agent
        </a>
      </div>
    </article>
  );
}
