import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/opportunity-sizing-forecasting.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/opportunity-sizing-forecasting";

const faqs = [
  {
    question: "SEO 预测有多准？",
    answer:
      "方向上有用，精确上是错的——这正是输出应该是区间的原因。搜索量是估算，点击率曲线是横跨差异极大的 SERP 的平均值，而排名时间表取决于同样在努力的竞争对手。预测是用来相互比较机会的，不是用来承诺一个数字的。",
  },
  {
    question: "什么样的 SEO 投资回报算好？",
    answer:
      "这取决于转化价值和回本周期，而不是某个基准。有用的算法是内容与外链的成本，对比 12 个月里的预测收入，再看这是否超过同样预算投在付费渠道上的回报。SEO 通常在第一个月输掉这场比较，到第九个月赢回来，所以时间线和倍数一样重要。",
  },
  {
    question: "SEO 哪些 KPI 重要？",
    answer:
      "线索和收入是企业当作精确值看待的两个数字。其他一切，包括排名、会话数和展示数，都是诊断性的：用来解释那两个精确数字为什么动很有用，单独拿来当目标就不行。",
  },
  {
    question: "怎么计算关键词的潜在流量？",
    answer:
      "关键词组的搜索量合计乘以你预期位置的点击率，得到估算会话数。再乘以转化率和转化价值得到收入。跑三遍、三个位置，最后拿到的是一个区间，而不是一个谁都不该信的单一数字。",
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
  "/_marketing/zh-cn/library/keyword-research/opportunity-sizing-forecasting",
)({
  head: () =>
    buildPageSeo({
      title: "投入一个季度之前，先把机会算清楚",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/opportunity-sizing-forecasting",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="估算机会与回报"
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
