import { Link } from "@tanstack/react-router";
import { DocsBody } from "fumadocs-ui/page";
import defaultMdxComponents from "fumadocs-ui/mdx";
import browserCollections from "fumadocs-mdx:collections/browser";
import { Suspense, type ComponentPropsWithoutRef } from "react";
import { PostDate } from "@/components/post-date";
import { SiteFooter } from "@/components/site-footer";
import type { SiteLocale } from "@/lib/site-i18n";

export const blogClientMdxLoader = browserCollections.blog.createClientLoader({
  id: "blog",
  component({ default: MDX }) {
    return (
      <DocsBody className="text-neutral-800 [&_a]:!text-neutral-950 [&_a]:underline [&_a]:decoration-[var(--color-brand-accent)] [&_a]:underline-offset-4 [&_h2]:text-neutral-950 [&_h2_a]:!no-underline [&_h3]:text-neutral-950 [&_h3_a]:!no-underline [&_li]:text-neutral-700 [&_p]:text-neutral-700 [&_strong]:text-neutral-950">
        <MDX
          components={{
            ...defaultMdxComponents,
            table: BlogTable,
            th: BlogTableHeader,
            td: BlogTableCell,
          }}
        />
      </DocsBody>
    );
  },
});

type BlogPostData = {
  path: string;
  title: string;
  description?: string;
  author: string;
  date: string;
};

export function BlogPostView({
  data,
  locale,
}: {
  data: BlogPostData;
  locale: SiteLocale;
}) {
  return (
    <>
      <article className="fd-light mx-auto max-w-3xl px-6 py-12 text-neutral-950 md:py-24">
        <BlogHeader
          title={data.title}
          description={data.description}
          author={data.author}
          date={data.date}
          locale={locale}
        />
        <Suspense>{blogClientMdxLoader.useContent(data.path)}</Suspense>
      </article>

      <div className="mx-auto max-w-5xl px-6 pb-12">
        <div className="border-t border-[var(--color-border-subtle)] pt-8">
          <SiteFooter className="text-xs text-neutral-600 [&_a]:transition-colors [&_a]:hover:text-neutral-900" />
        </div>
      </div>
    </>
  );
}

// Keyed by the `author` name in blog frontmatter.
const authorXUrls = new Map([
  ["Ben Senescu", "https://x.com/bensenescu"],
  ["Carter Smith", "https://x.com/carterwsmith"],
  ["Jeremy Rivera", "https://x.com/JeremyRiveraSEO"],
  ["Sohan Bhat", "https://x.com/sohanbhat2324"],
]);

function BlogHeader({
  title,
  description,
  author,
  date,
  locale,
}: Omit<BlogPostData, "path"> & { locale: SiteLocale }) {
  const authorUrl = authorXUrls.get(author);
  const isZh = locale === "zh-cn";

  return (
    <header className="mb-10 border-b border-[var(--color-border-subtle)] pb-8">
      <div className="mb-4">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-brand-muted)] transition-colors hover:text-neutral-950"
        >
          <span aria-hidden="true">&larr;</span>
          <span>{isZh ? "返回博客" : "Back to Blog"}</span>
        </Link>
      </div>
      <h1 className="mb-5 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
        {title}
      </h1>
      {description && (
        <p className="max-w-2xl text-lg leading-8 text-[var(--color-brand-muted)]">
          {description}
        </p>
      )}
      <p className="mt-6 text-sm text-[var(--color-brand-muted)]">
        {!isZh && "By "}
        {authorUrl ? (
          <a
            href={authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            {author}
          </a>
        ) : (
          <span className="font-medium text-neutral-950">{author}</span>
        )}
        <span aria-hidden="true"> · </span>
        <PostDate date={date} dataLocale={isZh ? "zh-CN" : "en-US"} />
      </p>
    </header>
  );
}

function BlogTable(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="not-prose my-8 w-full max-w-full overflow-x-auto rounded-xl border border-[var(--color-border-subtle)] bg-white">
      <table
        {...props}
        className="w-full min-w-[720px] border-collapse text-left text-sm"
      />
    </div>
  );
}

function BlogTableHeader(props: ComponentPropsWithoutRef<"th">) {
  return (
    <th
      {...props}
      className="border-b border-r border-neutral-200 bg-neutral-950 px-4 py-3 text-left text-sm font-semibold text-white last:border-r-0"
    />
  );
}

function BlogTableCell(props: ComponentPropsWithoutRef<"td">) {
  return (
    <td
      {...props}
      className="border-b border-r border-neutral-200 px-4 py-3 align-top text-sm leading-6 text-neutral-700 last:border-r-0 [&_a]:font-medium [&_a]:!text-neutral-950"
    />
  );
}
