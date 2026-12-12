import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/cluster-topical-hubs.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/cluster-topical-hubs";

const faqs = [
  {
    question: "最好的关键词聚类工具是什么？",
    answer:
      "要在规模上按 SERP 重叠聚类，有付费工具；但对多数站点，OpenSEO 的关键词研究加一轮意图分组（上面的 MCP 提示）就够了。判断工具的标准是它是否按 SERP 重叠聚类；按词面相似度聚类的只是玩具。",
  },
  {
    question: "有免费的关键词聚类工具吗？",
    answer:
      "没有不限量的。分组这一步本身免费（上面的 MCP 提示做的就是它），但它跑在研究过的关键词上，而高质量关键词数据在哪里都是花钱的那部分。OpenSEO 把聚类这一步包含在关键词研究里，所以没有单独要买的聚类工具；你可以免费开始，付费方案 $10/月起。",
  },
  {
    question: "什么是关键词映射模板？",
    answer:
      "一张每个组一行的表：主关键词、支撑关键词、意图、目标 URL、状态。上面的关键词地图就是可用的例子，照抄结构即可。加一列预测，它就变成施工顺序：在定下这个季度的投入之前，先估算每组的机会。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export const Route = createFileRoute(
  "/_marketing/zh-cn/library/keyword-research/cluster-topical-hubs",
)({
  head: () =>
    buildPageSeo({
      title: "关键词聚类：把关键词列表变成主题中心（并修复蚕食）",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/cluster-topical-hubs",
      ),
    }),
  component: () => (
    <>
      <LibrarySpokePage
        title={frontmatter.title}
        description={frontmatter.description}
        crumb="把关键词聚合成主题中心"
        path={PATH}
        locale="zh-cn"
        library={KEYWORD_RESEARCH_LIBRARY_ZH_CN}
      >
        <Content components={{ ...defaultMdxComponents }} />
      </LibrarySpokePage>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </>
  ),
});
