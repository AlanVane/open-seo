import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/keyword-ranking-report.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { RANK_TRACKING_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/rank-tracking/keyword-ranking-report";

const faqs = [
  {
    question: "一份 SEO 排名报告该包含什么？",
    answer:
      "被追踪页面相对上一周期的业务指标、排名变动按四个数字报（进前三、进首页、离开首页、不变）、解释变动的三行明细并标注 SERP 特性、品牌词与非品牌词分开，以及一份做了和计划做的工作短清单。完整关键词表放附件。",
  },
  {
    question: "排名报告多久发一次？",
    answer:
      "多数业务按月发，发布或迁移期间按周发。追踪器可以每天查，报告不该；周与周之间的排名噪声是真实的，把它报出来只会训练读者忽略这份报告。",
  },
  {
    question: "排名报告该展示平均排名吗？",
    answer:
      "不要跨全部关键词展示。它是一堆互不相干的查询的均值，列表一变它就跟着变，对不懂 SEO 的读者也没有意义。只对少数要紧的行报单个关键词的位置，其余报变动数量。",
  },
  {
    question: "怎么向客户或上级解释一次排名下跌？",
    answer:
      "说出关键词、之前和现在的位置、URL，以及结果页上现在多了什么，然后说你打算怎么办。如果位置没掉而点击降了，就展示拿走点击的那个 SERP 特性。下跌带原因和计划的报告是正常报告，两样都没有的下跌才是问题。",
  },
  {
    question: "OpenSEO 能生成排名报告吗？",
    answer:
      "它提供零件：带上一周期位置和 SERP 特性的已追踪排名、按页面和查询分的 Search Console 点击（不花点数），以及一套 MCP，让助手能按上面那样的提示词把报告拼出来。它故意不做综合分数。",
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
  "/_marketing/zh-cn/library/rank-tracking/keyword-ranking-report",
)({
  head: () =>
    buildPageSeo({
      title: "一份你的 CEO 真的会读完的排名报告",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/rank-tracking/keyword-ranking-report",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="关键词排名报告"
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
