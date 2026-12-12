import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/long-tail-question-mining.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/long-tail-question-mining";

const faqs = [
  {
    question: "SEO 里的长尾关键词是什么？",
    answer:
      "具体的多个词组成的查询，单个搜索量更低，但合计流量更高、意图比大词更清楚。对新站点来说这是最快的排名路径，因为竞争都集中在大词上。",
  },
  {
    question: "怎么在内容里使用长尾关键词？",
    answer:
      "一个页面一个意图。自然的情况下，把长尾查询原样做成 H2（或 H1），第一段就回答它，深度在下面再挣。别把二十条长尾撒在一个页面上；先把相关的长尾聚成组，再按意图拆分。",
  },
  {
    question: "有免费的长尾关键词生成器吗？",
    answer:
      "Google 免费给你两个：自动补全和 People Also Ask。你的 Search Console 是第三个，也是最好的一个；它是你站点真实的长尾。OpenSEO 连上你的 Search Console，把找到的词扩展成完整的关键词列表。可以免费开始，付费方案 $10/月起。",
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
  "/_marketing/zh-cn/library/keyword-research/long-tail-question-mining",
)({
  head: () =>
    buildPageSeo({
      title: "什么是长尾关键词？怎么找到并使用它们",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/long-tail-question-mining",
      ),
    }),
  component: () => (
    <>
      <LibrarySpokePage
        title={frontmatter.title}
        description={frontmatter.description}
        crumb="什么是长尾关键词，以及怎么挖掘"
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
