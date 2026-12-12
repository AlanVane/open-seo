import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/keyword-gap-analysis.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/competitive-analysis/keyword-gap-analysis";

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/competitive-analysis/keyword-gap-analysis",
)({
  head: () =>
    buildPageSeo({
      title: "关键词差距分析：先把品牌词减掉",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/competitive-analysis/keyword-gap-analysis",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="先减掉品牌词"
      path={PATH}
      library={COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN}
      locale="zh-cn"
    >
      <Content components={{ ...defaultMdxComponents }} />
    </LibrarySpokePage>
  ),
});
