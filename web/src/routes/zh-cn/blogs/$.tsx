import { createFileRoute } from "@tanstack/react-router";
import { BlogPostView, blogClientMdxLoader } from "@/components/blog-page";
import { getBlogPost } from "@/lib/content.functions";
import { buildPageSeo } from "@/lib/seo";
import { blogAlternates, blogPathForLocale } from "@/lib/blog-i18n";

export const Route = createFileRoute("/zh-cn/blogs/$")({
  loader: async ({ params }: { params: { _splat?: string } }) => {
    const slugs = params._splat?.split("/") ?? [];
    const data = await getBlogPost({ data: { slugs, language: "zh-cn" } });
    await blogClientMdxLoader.preload(data.path);
    return data;
  },
  head: ({ loaderData }: { loaderData?: unknown }) => {
    const data = loaderData as
      | {
          title?: string;
          description?: string;
          slugs?: string[];
          translations?: string[];
        }
      | undefined;

    // An untranslated localized URL serves the English post; point crawlers
    // at the English page instead of creating a duplicate.
    const translated = data?.translations?.includes("zh-cn") ?? false;
    if (data?.slugs?.[0] && !translated) {
      return buildPageSeo({
        title: data.title ?? "OpenSEO 博客",
        description: data.description,
        path: blogPathForLocale(data.slugs[0], "en"),
        titleSuffix: "OpenSEO",
        ogType: "article",
      });
    }

    return buildPageSeo({
      title: data?.title ?? "OpenSEO 博客",
      description: data?.description,
      path: data?.slugs?.[0]
        ? blogPathForLocale(data.slugs[0], "zh-cn")
        : "/zh-cn/blogs",
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: data?.slugs?.[0]
        ? blogAlternates(data.slugs[0], data.translations ?? [])
        : undefined,
    });
  },
  component: ZhCnBlogPost,
});

function ZhCnBlogPost() {
  const data = Route.useLoaderData();

  return <BlogPostView data={data} locale="zh-cn" />;
}
