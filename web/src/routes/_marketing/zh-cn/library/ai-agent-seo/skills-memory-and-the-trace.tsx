import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/skills-memory-and-the-trace.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { AI_AGENT_SEO_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/ai-agent-seo/skills-memory-and-the-trace";

const faqs = [
  {
    question: "什么是代理技能？",
    answer:
      "一个文件，通常是 SKILL.md，告诉 AI 助手怎么做一件事：按什么顺序调用哪些工具、检查什么、输出应该长什么样。OpenSEO 为关键词研究、竞争分析、站点审计、本地 SEO、外链挖掘、报表和项目设置提供技能，所以助手每次都用同样的方式跑每套流程。",
  },
  {
    question: "为什么 ChatGPT 或 Claude 对同一条提示词给出不同答案？",
    answer:
      "因为空白对话本来就是被设计成有变化的；没有任何东西约束从提示词到答案的路径。把工作流存成技能、给助手一份它每次运行前都会读的记忆、要求它记录每一步，都能降低这种方差。技能尤其如此，它按同样的顺序跑同样的步骤。",
  },
  {
    question: "我怎么给 AI 代理记忆？",
    answer:
      "一个它开始前会读的纯文本存储：记录决策、对话和规则的 markdown 文件，或者像 OpenSEO 那样结构化的项目上下文，装着目标、定位、竞争对手、关键页面和研究日志。写进那个存储的反馈会变成一条规则；在对话里只说一次的反馈会被忘掉。",
  },
  {
    question: "我怎么知道一份 AI SEO 报告准不准？",
    answer:
      "让助手记录每一次工具调用，并为每个数字引用对应的日志行。没有工具调用支撑的数字来自模型而不是数据。然后把全文读完，而不是前五行，并且只在你也能看出错答案的那个领域里信任它。",
  },
  {
    question: "OpenSEO 有项目记忆吗？",
    answer:
      "有。每个项目持有一份共享上下文：业务概览、当前目标、定位、写作偏好、竞争对手、关键页面和研究日志。MCP 用 get_project_context 读它，用 update_project_context 更新它，seo-project-setup 技能在第一次运行时把它填好。",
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
  "/_marketing/zh-cn/library/ai-agent-seo/skills-memory-and-the-trace",
)({
  head: () =>
    buildPageSeo({
      title: "技能、记忆与痕迹：让好结果可以重复",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/ai-agent-seo/skills-memory-and-the-trace",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="技能、记忆与痕迹"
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
