import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/search-console-vs-rank-tracker.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { RANK_TRACKING_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/rank-tracking/search-console-vs-rank-tracker";

const faqs = [
  {
    question: "Google Search Console 是排名追踪器吗？",
    answer:
      "通常意义上不是。它按查询或页面报一个平均位置，混合了设备、国家和日期，而且只覆盖你自己已验证的站点。24 小时视图显示的是近期初步数据，最终报告要晚一些。排名追踪器按计划记录每个关键词、设备和地点各一个位置，也可以包含不属于你的站点。",
  },
  {
    question: "为什么我的 Search Console 位置和排名追踪器不一致？",
    answer:
      "因为它们测的不是同一件事。Search Console 把你在这段时间里每次展示的最好位置取平均，所以一个在某个州排 3、在别处排 15 的词，报出来会是中间某个数。追踪器报的是某一天某一台设备从某一个地方看到的位置。两者相差几个位置是正常的。",
  },
  {
    question: "Search Console 的平均位置有多准？",
    answer:
      "它是 Google 自己数的你的结果出现在哪里，所以展示量和点击跟你可能拿到的任何数据一样准。作为平均，这个位置是准的；它不是排名。按设备和国家过滤之后，平均数会接近搜索者真正看到的样子。",
  },
  {
    question: "怎么免费查关键词排名？",
    answer:
      "打开 Search Console，进「效果」，过滤到你在意的页面或查询，打开平均位置指标。过滤到单一设备和国家，这个数字才有意义。这覆盖你自己的站点；要知道竞争对手的排名，你需要一个会抓取结果的工具，而这件事在哪里都要花钱。",
  },
  {
    question: "OpenSEO 读 Search Console 要花点数吗？",
    answer:
      "不花。在 OpenSEO 里，无论是应用内还是通过 MCP，Search Console 和 URL 检查的读取都是免费的。排名追踪检查要点数，因为它们抓取实时结果，在托管版上还需要每月 $10 的方案，其中包含 $10 点数。",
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
  "/_marketing/zh-cn/library/rank-tracking/search-console-vs-rank-tracker",
)({
  head: () =>
    buildPageSeo({
      title: "Search Console 是排名追踪器吗？免费数据在哪里到头",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/rank-tracking/search-console-vs-rank-tracker",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="Search Console 对排名追踪器"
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
