import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/which-keywords-to-track.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { RANK_TRACKING_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/rank-tracking/which-keywords-to-track";

const faqs = [
  {
    question: "SEO 该跟踪多少个关键词？",
    answer:
      "典型的中小站点跟踪二十到五十个：挂在赚钱页面上的词、Search Console 里一步之遥的查询、一两个品牌词作对照，再要几个竞争对手的词。只有当有人会读那些多出来的行时，才该多跟踪。",
  },
  {
    question: "先跟踪哪些关键词？",
    answer:
      "Search Console 里已经显示你在第 4 到第 20 位、且有真实展示的那些。它们有需求，离首页只差一步，位置一变也够快到能马上从点击里学到东西。",
  },
  {
    question: "已经排第一的关键词还要跟踪吗？",
    answer:
      "要跟踪几个。品牌词进追踪器当预警对照；一个排名靠前但点击率低的词值得为它的 SERP 特性而跟踪，因为结果上方的一个特性比位置更能解释点击为什么少了。",
  },
  {
    question: "跟踪更多关键词会更贵吗？",
    answer:
      "会，按比例贵。在 OpenSEO 里，一次检查的成本是关键词数乘设备数，再乘查看的结果深度，再乘每次检查要做的三到六次读取。添加关键词或开始运行之前，应用会显示它最多可能花多少。在托管版上，排名检查需要每月 $10 的方案，其中包含 $10 点数。",
  },
  {
    question: "多久重选一次关键词？",
    answer:
      "一步之遥那一组按季度重选，因为页面一动这些查询就跟着变。赚钱页面那一组只在业务变化时才变。",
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
  "/_marketing/zh-cn/library/rank-tracking/which-keywords-to-track",
)({
  head: () =>
    buildPageSeo({
      title: "该跟踪哪些关键词，以及跟踪多少个",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/rank-tracking/which-keywords-to-track",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="该跟踪哪些关键词"
      path={PATH}
      library={RANK_TRACKING_LIBRARY_ZH_CN}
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
