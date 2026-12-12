import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/positioning-to-demand.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/positioning-to-demand";

const faqs = [
  {
    question: "我应该给自己的品类取一个新名字吗？",
    answer:
      "只有在有填补需求空档的计划时才该。自造词在第一天没有搜索支撑，可能永远也赚不到，所以陌生人需要找到的任何东西，都必须能通过已经存在的词汇被找到。自造词留给路演，那里你拿得住别人的注意力。",
  },
  {
    question: "如果我的关键词没有搜索量怎么办？",
    answer:
      "把它当成关于市场的信号，而不是工具的限制。品类词搜索量为零，通常意味着人们用另一种说法描述这个问题，而那些真正有量的相关词会告诉你他们怎么说的。低搜索量和零不一样，意图强的时候低搜索量也值得占下来。",
  },
  {
    question: "我怎么找到客户用的词？",
    answer:
      "销售电话、支持工单和录下来的访谈——这也正是产出好种子词的同一个来源。人们描述问题时用的语言，不来自任何关键词数据库，因为数据库只知道那些被输入过足够多次、因而能被记录下来的说法。",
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
  "/_marketing/zh-cn/library/keyword-research/positioning-to-demand",
)({
  head: () =>
    buildPageSeo({
      title: "确认真的有人在搜你叫的那个名字",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/positioning-to-demand",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="把定位对应到真实需求"
      path={PATH}
      library={KEYWORD_RESEARCH_LIBRARY_ZH_CN}
      locale="zh-cn"
    >
      <Content components={{ ...defaultMdxComponents }} />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </LibrarySpokePage>
  ),
});
