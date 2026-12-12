import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/referring-domains.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { LINK_BUILDING_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/link-building/referring-domains";

const faqs = [
  {
    question: "外链和引用域有什么区别？",
    answer:
      "一条外链是来自一个页面的一条链接。一个引用域是一个链接到你的网站，不管链了几次。两千条外链可能只来自二十个站点。引用域数的是独立来源，它更能说明有几个站点在为你背书。",
  },
  {
    question: "我需要多少个引用域？",
    answer:
      "多到能和那些在你要的词上排在你前面的页面打平，而且来自同一领域的站点。去竞争对手的档案里看这个数字；外链缺口分析会显示链到他们却没链到你的域名。",
  },
  {
    question: "来自我自己其他网站的链接有价值吗？",
    answer:
      "有一点，而且每一次都更少。它们是真实链接，但搜索引擎能看出共同的所有者和托管，而推动排名的多样性来自你控制不了的站点。把它们单独统计，免得把总数抬高了。",
  },
  {
    question: "什么是离种子站的距离？",
    answer:
      "一个站点与搜索引擎在一个领域里最信任的那些站点之间隔了几跳。一个来自「本身被行业权威引用」的站点的链接离种子近，比一个来自不相关领域高分校的链接更值钱。你看不到种子清单，但你能判断一个链接站点是不是你这个行业会引用的那种。",
  },
  {
    question: "OpenSEO 会显示引用域吗？",
    answer:
      "会。外链概览报引用域数和排名最靠前的引用域，附各自的外链数、权重、垃圾分数和首次发现日期，增长图显示近一年的外链和引用域变化。免费外链检查器无需账号即可看概览。",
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
  "/_marketing/zh-cn/library/link-building/referring-domains",
)({
  head: () =>
    buildPageSeo({
      title: "看引用域，不是外链数：真正推动排名的数字",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/library/link-building/referring-domains"),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="引用域"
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
