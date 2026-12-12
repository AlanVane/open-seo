import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/find-your-real-competitors.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/competitive-analysis/find-your-real-competitors";

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/competitive-analysis/find-your-real-competitors",
)({
  head: () =>
    buildPageSeo({
      title: "你战情板上的竞争对手，不是 SERP 里的那几家",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/competitive-analysis/find-your-real-competitors",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="找到真正的竞争对手"
      path={PATH}
      library={COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN}
      locale="zh-cn"
    >
      <Content components={{ ...defaultMdxComponents }} />
    </LibrarySpokePage>
  ),
});
