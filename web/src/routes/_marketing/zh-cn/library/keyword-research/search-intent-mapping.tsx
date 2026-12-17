import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/search-intent-mapping.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/search-intent-mapping";

const faqs = [
  {
    question: "为什么搜索意图对 SEO 重要？",
    answer:
      "因为 Google 排的是满足意图的页面，不是提到关键词的页面。一个优化得再好但对着错误意图的页面赢不了。把 SERP 读一遍，你就能看出 Google 判定这个查询带着什么意图。",
  },
  {
    question: "什么是购买意图关键词？",
    answer:
      "透出购买准备的查询：「价格」「对比」「替代品」「最适合 Y 的 X」「折扣」。它们量小、按点击算竞争高，但通常仍是投入回报最好的，因为搜索者到的时候已经想买了。",
  },
  {
    question: "怎么判断一个关键词的搜索意图？",
    answer:
      "搜它。当前的前十条就是 Google 的答案：如果全是清单文，意图是商业比较；全是文档和定义，就是信息型。OpenSEO 也会为研究过的关键词在多数国家自动标注意图。",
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
  "/_marketing/zh-cn/library/keyword-research/search-intent-mapping",
)({
  head: () =>
    buildPageSeo({
      title: "为已经准备下单的搜索而排名",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/search-intent-mapping",
      ),
    }),
  component: () => (
    <>
      <LibrarySpokePage
        title={frontmatter.title}
        description={frontmatter.description}
        crumb="搜索意图映射"
        path={PATH}
        library={KEYWORD_RESEARCH_LIBRARY_ZH_CN}
        locale="zh-cn"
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
