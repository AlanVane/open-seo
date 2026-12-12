import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/what-to-automate.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { AI_AGENT_SEO_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/ai-agent-seo/what-to-automate";

const faqs = [
  {
    question: "哪些 SEO 任务可以自动化？",
    answer:
      "输入输出固定、不需要判断的都可以：定时排名检查、Search Console 拉数、固定日子启动的网站审计、数据导出。代理可以加上第二层——从这些数据里做总结和起草——前提是有人读结果。选追踪什么、建什么、跟客户说什么，留在人手里。",
  },
  {
    question: "SEO 自动化和 AI SEO 代理有什么区别？",
    answer:
      "自动化按计划运行同一个任务，不涉及模型，比如每周排名检查。代理用语言模型把可变的输入变成结构化的输出，比如读检查结果并写总结。很多打着代理旗号卖的产品是定时任务加提示词；那有用，但仍然需要有人读。",
  },
  {
    question: "SEO 报告可以自动化吗？",
    answer:
      "数据收集可以：追踪器和 Search Console 的拉数自己运行，读取不花点数。草稿也可以，用代理加一条保存好的提示词。但那句「这对业务意味着什么」的话，发出去之前应该由人来写，至少由人来读。",
  },
  {
    question: "OpenSEO 的定时排名追踪要花多少钱？",
    answer:
      "应用会在任何东西运行前给出估算。作为参考：25 个关键词、移动端、每周查前 40 名，每月最多花 $1.50 点数；100 个关键词最多 $6。托管应用上的排名检查需要 $10/月 的套餐。",
  },
  {
    question: "内容生产应该自动化吗？",
    answer:
      "不应该端到端自动化。[人在回路的内容](/library/ai-agent-seo/human-in-the-loop-content)那篇策略讲了有效的分工：人写简报，代理起草，人来编辑。把简报或编辑也自动化，产出的内容读起来就像所有其他自动化站点。",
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
  "/_marketing/zh-cn/library/ai-agent-seo/what-to-automate",
)({
  head: () =>
    buildPageSeo({
      title: "哪些交给自动化，哪些留给人：分诊规则",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/library/ai-agent-seo/what-to-automate"),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="哪些交给自动化"
      path={PATH}
      library={AI_AGENT_SEO_LIBRARY_ZH_CN}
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
