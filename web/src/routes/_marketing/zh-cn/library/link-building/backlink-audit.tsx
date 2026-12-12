import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/backlink-audit.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { LINK_BUILDING_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/link-building/backlink-audit";

const faqs = [
  {
    question: "怎么做外链审计？",
    answer:
      "从一页外链明细开始，一个引用域一行，按首次发现时间排序，垃圾过滤关掉。把它们分成疑似垃圾、目标已失效、nofollow、值得读四类。失效页面要先检查，再决定是恢复还是选一个相关的重定向。剩下的行逐条读，判断来源页上的人有没有理由点进来。",
  },
  {
    question: "什么是有毒外链？",
    answer:
      "来自只为了卖链或托管链接而存在的页面的链接：卖链站点列表、私域网络广告、博彩和医药域名，以及对外链接几百个又互不相干的页面。它们往往垃圾分数高、锚文本读起来像广告。Google 通常直接忽略它们。",
  },
  {
    question: "域名权重或 DA 是衡量外链的好标准吗？",
    answer:
      "它是排序辅助，不是判定。一个垃圾域名带的权值可能比一个相关的小站点还高。用分数给列表排序，然后逐条判断链接页讲的是不是和你同一件事、是不是真实站点发布的。",
  },
  {
    question: "OpenSEO 会显示失效外链吗？",
    answer:
      "概览会报失效外链和失效目标页面。明细行包含失效状态、dofollow 或 nofollow、域名权重、垃圾分数和首次发现日期。本文用到的外链档案请求返回的是现存外链，所以它列不出丢失的链接。免费外链检查器无需账号即可看概览和前 15 条链接。",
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
  "/_marketing/zh-cn/library/link-building/backlink-audit",
)({
  head: () =>
    buildPageSeo({
      title: "外链审计：先按首次发现排，再按相关度排",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/library/link-building/backlink-audit"),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="外链审计"
      path={PATH}
      library={LINK_BUILDING_LIBRARY_ZH_CN}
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
