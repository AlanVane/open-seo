import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/backlink-gap-analysis.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/competitive-analysis/backlink-gap-analysis";

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/competitive-analysis/backlink-gap-analysis",
)({
  head: () =>
    buildPageSeo({
      title: "复制之前，先读懂竞争对手的外链档案",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/competitive-analysis/backlink-gap-analysis",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="先读懂外链档案"
      path={PATH}
      library={COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN}
      locale="zh-cn"
    >
      <Content components={{ ...defaultMdxComponents }} />
    </LibrarySpokePage>
  ),
});
