import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/competitor-traffic-estimates.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/competitive-analysis/competitor-traffic-estimates";

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/competitive-analysis/competitor-traffic-estimates",
)({
  head: () =>
    buildPageSeo({
      title: "竞争对手流量估算有多准？",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/competitive-analysis/competitor-traffic-estimates",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="竞争对手流量估算"
      path={PATH}
      library={COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN}
      locale="zh-cn"
    >
      <Content components={{ ...defaultMdxComponents }} />
    </LibrarySpokePage>
  ),
});
