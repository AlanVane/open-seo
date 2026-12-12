import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/seo-audit-report-template.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { SITE_AUDIT_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/site-audit/seo-audit-report-template";

const faqs = [
  {
    question: "一份 SEO 审计报告里该有什么？",
    answer:
      "范围和抓取可靠性、带责任人和具体改法的严重问题、按根因而不是按 URL 归类的警告、用客户自己的指标估算每组问题的代价、一份排好优先级的建议，以及一份带日期的简短衡量计划。原始明细放附录。",
  },
  {
    question: "SEO 审计报告该写多长？",
    answer:
      "正文要短到能在一场会议里读完，实际就是四到八页。篇幅放在附录里。正文很长，说明明细没有分过级，而分级才是客户付钱要的东西。",
  },
  {
    question: "SEO 审计报告要不要给一个分数？",
    answer:
      "不要给总分。一个百分制的数字会把讨论引向权重怎么分，挤掉「哪些改动排进排期」这场对话。按严重程度报数量，这是可核对的，判断交给建议部分。Lighthouse 的分类分数可以放，只要说清它覆盖多少个页面。",
  },
  {
    question: "怎么向客户讲审计发现？",
    answer:
      "先讲你想要的决策，再讲你收集到的证据。开头就给建议和代价，严重问题做成一份可以直接转发的清单，其余按根因归类，完整导出放链接后面。哪几个数字是估算，直接说。",
  },
  {
    question: "有免费的 SEO 审计报告模板吗？",
    answer:
      "本页的结构就是模板，它比一份排好版的文档更有用，因为它告诉你每一节放什么、不放什么。OpenSEO 能用一次真实抓取生成上面说的每一节；它是开源的，可以免费开始用，更大规模的抓取从每月 $10 起。",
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
  "/_marketing/zh-cn/library/site-audit/seo-audit-report-template",
)({
  head: () =>
    buildPageSeo({
      title: "写一份客户真的会照做的 SEO 审计报告",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/site-audit/seo-audit-report-template",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="写一份客户会照做的审计报告"
      path={PATH}
      library={SITE_AUDIT_LIBRARY_ZH_CN}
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
