import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/seed-from-conversation.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { KEYWORD_RESEARCH_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/keyword-research/seed-from-conversation";

const faqs = [
  {
    question: "怎么做免费的关键词研究？",
    answer:
      "对话找种子词（本页），Google 自动补全加「其他人还在问」做扩展，Search Console 做验证。OpenSEO 验证并扩展这些入口给出的东西；你可以免费开始用，付费方案每月 $10 起。",
  },
  {
    question: "怎么找 LSI 关键词？",
    answer:
      "「LSI 关键词」是工具行业对相关说法的称呼。最快的免费来源是「其他人还在问」框和页脚「相关搜索」。更好的办法是用客户自己的同义词，这正是对话找种子词收获的东西。",
  },
  {
    question: "我需要多少个种子关键词？",
    answer:
      "每个主题 5 到 15 个强种子词。超过这个数你就在做扩展，不是在做播种。接着把它们喂进长尾挖掘策略。同一套客户词汇也值得对着你自己的定位用一次：看看有没有人在搜你对自己的称呼。",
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
  "/_marketing/zh-cn/library/keyword-research/seed-from-conversation",
)({
  head: () =>
    buildPageSeo({
      title: "从对话里找种子词，而不是搜索量报表",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/keyword-research/seed-from-conversation",
      ),
    }),
  component: () => (
    <>
      <LibrarySpokePage
        title={frontmatter.title}
        description={frontmatter.description}
        crumb="从对话里找种子词"
        path={PATH}
        library={KEYWORD_RESEARCH_LIBRARY_ZH_CN}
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
