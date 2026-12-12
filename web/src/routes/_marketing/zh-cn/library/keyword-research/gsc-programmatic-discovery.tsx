import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/gsc-programmatic-discovery.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/gsc-programmatic-discovery";

const faqs = [
  {
    question: "可以用 Google Search Console 做关键词研究吗？",
    answer:
      "可以，而且它是你手里最可靠的数据源，因为它报告的是真正到达你站点的查询，而不是在估算一个市场。它的限制是只显示你已经有排名的词，并且会隐藏低于隐私阈值的查询。用它做扩展和验证；你还没接住的需求，交给关键词工具。",
  },
  {
    question: "什么是一步之遥的关键词？",
    answer:
      "指你排名大致在第 11 到 30 位之间的查询。它们待在第二页，点击很少，却证明 Google 已经把你的页面当作可能的答案。在多数站点上，这是改善成本最低的排名。",
  },
  {
    question: "Google Search Console 的数据能追溯多久？",
    answer:
      "16 个月。多数导出默认的窗口短得多，把整个范围拉出来，才能看到 90 天视图藏住的季节性查询和历史排名。",
  },
  {
    question: "为什么查询表里的点击加起来不等于总数？",
    answer:
      "Google 会对搜索人数太少的查询做匿名化，它们从不以名字出现，但点击仍计入总数。缺口从一小部分到大部分都有，取决于站点规模。改在页面级别而不是查询级别读同样的页面，能找回不少计数。",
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
  "/_marketing/zh-cn/library/keyword-research/gsc-programmatic-discovery",
)({
  head: () =>
    buildPageSeo({
      title: "用 Search Console 做关键词研究：一步之遥的查询词",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/gsc-programmatic-discovery",
      ),
    }),
  component: () => (
    <>
      <LibrarySpokePage
        title={frontmatter.title}
        description={frontmatter.description}
        crumb="用 Search Console 做程序化挖掘"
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
