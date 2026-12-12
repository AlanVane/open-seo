import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/run-seo-from-your-ai-assistant.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { AI_AGENT_SEO_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/ai-agent-seo/run-seo-from-your-ai-assistant";

const faqs = [
  {
    question: "SEO 里的 MCP 是什么？",
    answer:
      "Model Context Protocol，一个让 AI 助手调用外部工具并接收数据的标准。SEO MCP 服务器把 Search Console、关键词、SERP、外链、排名追踪和审计数据送进对话，让助手可以直接取数和分析，而不只是根据你粘贴的内容写作。",
  },
  {
    question: "哪些 AI 助手支持 OpenSEO MCP？",
    answer:
      "Claude Code、Claude Desktop、Codex 和 Cursor，共用一份服务器配置。文档里有各自的接入方法。代理技能（描述 SEO 工作流的 SKILL.md 文件）随之一并安装。",
  },
  {
    question: "使用 MCP 花点数吗？",
    answer:
      "Search Console 读取、URL 检查和审计读取不花点数。从数据服务商取数的调用——关键词指标、SERP 结果、域名与外链数据、排名检查——花点数，每个工具在运行前会说明成本。托管应用 $10 套餐含点数；自行部署直接向数据服务商付费。",
  },
  {
    question: "AI 代理能自己做 SEO 吗？",
    answer:
      "取数、过滤、排序、起草可以自己做。它分不出机器人查询和真人查询，判断不了一个排名值不值得要，也不知道业务会照哪个建议行动。这里的工作流在这些判断发生的步骤上保留一个人。",
  },
  {
    question: "接上 MCP 后第一件事跑什么？",
    answer:
      "项目设置，然后拉一遍 Search Console 第 4 到 20 位、有真实展示量的查询，加上过滤机器人查询和垃圾的规则。它不花钱，产出的是其他所有工作流的起点清单。",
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
  "/_marketing/zh-cn/library/ai-agent-seo/run-seo-from-your-ai-assistant",
)({
  head: () =>
    buildPageSeo({
      title: "在你的 AI 助手里做 SEO：MCP 工作流",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/ai-agent-seo/run-seo-from-your-ai-assistant",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="在 AI 助手里做 SEO"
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
