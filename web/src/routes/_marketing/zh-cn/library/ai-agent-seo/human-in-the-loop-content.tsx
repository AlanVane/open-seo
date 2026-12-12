import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/human-in-the-loop-content.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { AI_AGENT_SEO_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/ai-agent-seo/human-in-the-loop-content";

const faqs = [
  {
    question: "怎么用 AI 写 SEO 内容而不产出通用页面？",
    answer:
      "自己写简报：读者是谁、读完应该做的一件事、你自己的数据、逐字引语、不能说的内容。让模型据此起草。发布前对照简报做一遍事实核查，再做一遍机器措辞清理。每一步省掉都会体现在结果里。",
  },
  {
    question: "简报和初稿应该让 AI 写哪个？",
    answer:
      "初稿。模型写的简报只包含模型已经知道的东西，也就是每个竞争页面都在说的东西。人写的简报带着让页面不同的数据和引语。初稿是体力活；简报是知识。",
  },
  {
    question: "什么是人在回路的内容？",
    answer:
      "一种工作流：人负责两端——简报和编辑——模型做中间。它和常见模式正好相反；常见模式是模型写简报做编辑、人执笔，产出精致但空洞的页面。",
  },
  {
    question: "怎么检查 AI 草稿？",
    answer:
      "两遍。事实：每个数字、引语和产品说法都能追到简报或来源。机器味：清掉标记机器写作的措辞和句式，比如填充式开头、假对比、堆叠的反问句。OpenSEO 在自己的仓库里维护着这两份清单，每页都跑。",
  },
  {
    question: "OpenSEO 会写内容吗？",
    answer:
      "不会。MCP 拉取简报的数据部分：Search Console 表现、关键词指标、SERP 结果、竞争对手、审计发现。你连接的助手根据你补全的简报来写。产品自己的页面走同样的循环，评审规则公开在它的仓库里。",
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
  "/_marketing/zh-cn/library/ai-agent-seo/human-in-the-loop-content",
)({
  head: () =>
    buildPageSeo({
      title: "人在回路的内容：简报才是核心工作",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/ai-agent-seo/human-in-the-loop-content",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="人在回路的内容"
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
