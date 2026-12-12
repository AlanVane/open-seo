import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/local-rank-tracking.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { RANK_TRACKING_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/rank-tracking/local-rank-tracking";

const faqs = [
  {
    question: "为什么我的本地排名在手机上和同事手机上不一样？",
    answer:
      "因为你们站在不同位置，或者 Google 认为你们站在不同位置。距离是本地查询最强的信号之一，所以相隔几公里的两个搜索者，经常看到不同的地图包。只从一个点检查的追踪器，报的是其中一份视图。",
  },
  {
    question: "什么是本地排名网格？",
    answer:
      "一组从某个地点周围网格点发出的搜索，通常是 3x3 或 5x5，报出商户在每个点上的排名。它显示一家店的可见度能覆盖多远、竞争对手从哪里接手，这是一次单点排名检查给不了的。",
  },
  {
    question: "本地排名网格该设多少个点？",
    answer:
      "九个，间距覆盖你服务的区域，就够看出形状。做选址决策时用二十五个。再密就是为不会付诸行动的精细度付钱。",
  },
  {
    question: "服务区域型业务该在 Google 上设服务区域还是地址？",
    answer:
      "用和你实际服务方式相符的设置。一个既符合门店条件、又上门或配送的店，可以同时展示地址和服务区域。如果客户不会来你的地址，就把它隐藏起来，列出服务区域。",
  },
  {
    question: "OpenSEO 做本地排名追踪吗？",
    answer:
      "做。MCP 的本地排名网格测量商家资料在地图里的位置。定时排名追踪器从选定地点测量网站自然排名。两者都用点数。在托管版上，定时和即时的排名追踪检查需要每月 $10 的方案，其中包含 $10 点数。",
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
  "/_marketing/zh-cn/library/rank-tracking/local-rank-tracking",
)({
  head: () =>
    buildPageSeo({
      title: "本地排名追踪：位置取决于搜索者站在哪里",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/library/rank-tracking/local-rank-tracking"),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="本地排名追踪"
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
