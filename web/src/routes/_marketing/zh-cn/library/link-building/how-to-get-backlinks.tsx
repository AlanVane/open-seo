import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/how-to-get-backlinks.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { LINK_BUILDING_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/link-building/how-to-get-backlinks";

const faqs = [
  {
    question: "新网站怎么拿到外链？",
    answer:
      "从和你共享客户、又不和你竞争的那些生意开始：合作伙伴、供应商、你客户在用的工具、他们所在的社群。在对对方读者有帮助的地方求一个提及。然后做一件值得被链接的东西，一个工具或一份数据，再告诉最可能用上它的十个人。",
  },
  {
    question: "什么是可链接资产？",
    answer:
      "一个页面，它为别的站点的读者做了一件一段文字做不到的事：计算器、模板、数据集、清单、工具。在上面这个站点上，一个流量计算器有来自 17 个域名的链接；站上没有一篇文章超过 10 个。",
  },
  {
    question: "外链外联还有效吗？",
    answer:
      "对一份短名单做一对一联系有效。那位播客主持人曾经靠十封手写信拿到十条链接。给买来的名单群发邮件，收到的回复大多是卖链的人，而正是这些链接会以 60 多分的垃圾分数出现在审计里。",
  },
  {
    question: "我该买外链吗？",
    answer:
      "不该。给你发邮件的卖方做出来的链接来自搜索引擎直接忽略的博彩和私域网络域名，还会让你的档案看起来像人造的。播客上的从业者还提醒，AI 搜索系统可能不会像 Google 最后那样原谅一份被操纵过的档案。",
  },
  {
    question: "OpenSEO 怎么帮做外链建设？",
    answer:
      "外链工具显示你的哪些页面在吸引链接、从哪里来，这就是上面的起点。它对任何竞争对手也一样，所以你能列出链到他们却没链到你的域名。用应用里的热门页面表格按页面比较引用域数；MCP 提供外链概览和逐条外链明细。外链挖掘技能把竞争对手这套流程打包好了。",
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
  "/_marketing/zh-cn/library/link-building/how-to-get-backlinks",
)({
  head: () =>
    buildPageSeo({
      title: "怎么拿外链：从已经在赚到链接的页面开始",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/library/link-building/how-to-get-backlinks"),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="怎么拿外链"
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
