import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/aeo-playbook.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { AI_VISIBILITY_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/ai-visibility/aeo-playbook";

const faqs = [
  {
    question: "什么是 AEO？",
    answer:
      "答案引擎优化：让品牌在 ChatGPT、Claude、Gemini、Perplexity 以及 Google AI Overviews 和 AI Mode 的答案里被点名、被引用、被推荐。GEO（生成式引擎优化，generative engine optimization）通常指的是同一件事。",
  },
  {
    question: "AEO 和 SEO 有什么区别？",
    answer:
      "SEO 让页面排进链接列表。AEO 让品牌被选进一个答案里。两者有重叠，因为先搜索再回答的引擎会从有排名的页面里挑来源，但 AI 答案很大程度上依赖第三方页面、社区讨论，以及整个网络对你描述得是否一致。",
  },
  {
    question: "应该追踪多少个问题？",
    answer:
      "足够看出模式，而不是只看一次性的答案。两到三个主题、十二到十五个问题是个可行的起点。少于十个左右时，把结果当成需要验证的方向，而不是结论。",
  },
  {
    question: "多久能在 AI 答案里出现？",
    answer:
      "会搜索网络的答案，一等到它引用的页面变化就能变，所以进入被引用的名单或者修好一个页面，几周内就能看到。来自模型已有知识的答案变化慢，要等整个网络对你的描述慢慢改变。",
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
  "/_marketing/zh-cn/library/ai-visibility/aeo-playbook",
)({
  head: () =>
    buildPageSeo({
      title: "AEO 实战手册：如何让 AI 推荐你",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/library/ai-visibility/aeo-playbook"),
    }),
  component: () => (
    <>
      <LibrarySpokePage
        title={frontmatter.title}
        description={frontmatter.description}
        crumb="AEO 实战手册"
        path={PATH}
        library={AI_VISIBILITY_LIBRARY_ZH_CN}
        locale="zh-cn"
      >
        <Content components={{ ...defaultMdxComponents }} />
      </LibrarySpokePage>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </>
  ),
});
