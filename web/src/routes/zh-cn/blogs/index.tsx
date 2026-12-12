import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PostDate } from "@/components/post-date";
import { getBlogPosts } from "@/lib/content.functions";
import { buildPageSeo } from "@/lib/seo";
import { blogAlternates } from "@/lib/blog-i18n";

const blogIndexDescription = "OpenSEO 的 SEO 文章与实战指南。";

export const Route = createFileRoute("/zh-cn/blogs/")({
  head: () =>
    buildPageSeo({
      title: "OpenSEO 博客",
      description: blogIndexDescription,
      path: "/zh-cn/blogs",
      alternates: blogAlternates(undefined, ["zh-cn"]),
    }),
  component: ZhCnBlogIndex,
  loader: async () => ({
    posts: await getBlogPosts({ data: { language: "zh-cn" } }),
  }),
});

function ZhCnBlogIndex() {
  const { posts } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 md:py-24">
      <p className="text-sm font-medium text-[var(--color-brand-accent)]">
        资源
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl">
        博客
      </h1>

      {posts.length === 0 ? (
        <p className="mt-8 text-[var(--color-brand-muted)]">
          暂无文章，敬请期待。
        </p>
      ) : (
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.url}>
              <Link
                to="/zh-cn/blogs/$"
                params={{ _splat: post.slugs.join("/") }}
                className="group block h-full rounded-lg border border-[var(--color-border-subtle)] bg-white p-6 transition-colors hover:border-neutral-900"
              >
                <PostDate
                  date={post.date}
                  dataLocale="zh-CN"
                  className="block text-sm text-[var(--color-brand-muted)]"
                />
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-[var(--color-brand-accent)]">
                  {post.title}
                </h2>
                {post.description && (
                  <p className="mt-3 text-sm leading-6 text-[var(--color-brand-muted)]">
                    {post.description}
                  </p>
                )}
                <p className="mt-5 text-sm font-medium text-neutral-950">
                  阅读全文 <span aria-hidden="true">&rarr;</span>
                </p>
              </Link>
            </article>
          ))}
        </div>
      )}

      <div className="mt-16 border-t border-[var(--color-border-subtle)] pt-8">
        <SiteFooter className="text-xs text-neutral-600 [&_a]:transition-colors [&_a]:hover:text-neutral-900" />
      </div>
    </div>
  );
}
