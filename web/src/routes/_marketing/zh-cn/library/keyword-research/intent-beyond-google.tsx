import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/intent-beyond-google.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/intent-beyond-google";

const faqs = [
  {
    question: "怎么为 Pinterest 做关键词研究？",
    answer:
      "用平台自己的搜索框和它的引导搜索建议，然后把这些词放进 Pin 标题、Pin 描述、图片上的文字，以及看板和个人资料文案。Pinterest 必须先理解账号和 Pin，才能把任意一方匹配到一次搜索，所以两层都需要这套词汇。",
  },
  {
    question: "SEO 对 LinkedIn 资料页有用吗？",
    answer:
      "有用，而且资料页比发帖更重要。平台上最高频的动作是看资料页，所以 headline 和 about 区承担着网站上 title 标签的分量。用陌生人描述你要解决的问题时会用的词来写它们。",
  },
  {
    question: "怎么为 AI 助手做优化？",
    answer:
      "把问题回答得直接、完整到可被引用的程度，同时接受一个事实：助手能一段话满足的查询，无论你排第几，点击都会更少。把研究权重偏向需要工具、价格、登录或真人的查询，因为那些还会送来一次访问。",
  },
  {
    question: "怎么度量不回传引荐数据的平台的流量？",
    answer:
      "盯品牌搜索。封闭平台上的发现，往往稍后才变成人们搜你的名字，所以投放期间 Search Console 里品牌词曲线上升，是一个有用的方向性信号。",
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
  "/_marketing/zh-cn/library/keyword-research/intent-beyond-google",
)({
  head: () =>
    buildPageSeo({
      title: "Google 之外的关键词研究：Pinterest、LinkedIn 和 AI",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/intent-beyond-google",
      ),
    }),
  component: () => (
    <>
      <LibrarySpokePage
        title={frontmatter.title}
        description={frontmatter.description}
        crumb="Google 之外的意图（Pinterest、AI、LinkedIn）"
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
