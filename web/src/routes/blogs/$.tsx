import { createFileRoute } from "@tanstack/react-router";
import { BlogPostView, blogClientMdxLoader } from "@/components/blog-page";
import { getBlogPost } from "@/lib/content.functions";
import { buildPageSeo } from "@/lib/seo";
import { blogAlternates } from "@/lib/blog-i18n";

export const Route = createFileRoute("/blogs/$")({
  loader: async ({ params }: { params: { _splat?: string } }) => {
    const slugs = params._splat?.split("/") ?? [];
    const data = await getBlogPost({ data: { slugs } });
    await blogClientMdxLoader.preload(data.path);
    return data;
  },
  head: ({ loaderData }: { loaderData?: unknown }) => {
    const data = loaderData as
      | {
          title?: string;
          description?: string;
          url?: string;
          slugs?: string[];
          translations?: string[];
          ogImage?: string;
        }
      | undefined;
    const title = data?.title ?? "OpenSEO Blog";
    const description = data?.description;
    return buildPageSeo({
      title,
      description,
      path: data?.url ?? "/blogs",
      titleSuffix: "OpenSEO Blog",
      ogType: "article",
      alternates: data?.slugs?.[0]
        ? blogAlternates(data.slugs[0], data.translations ?? [])
        : undefined,
      imagePath: data?.ogImage,
    });
  },
  component: BlogPost,
});

function BlogPost() {
  const data = Route.useLoaderData();

  return <BlogPostView data={data} locale="en" />;
}
