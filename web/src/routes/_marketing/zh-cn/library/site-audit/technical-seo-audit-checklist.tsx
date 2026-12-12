import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/technical-seo-audit-checklist.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { SITE_AUDIT_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/site-audit/technical-seo-audit-checklist";

const faqs = [
  {
    question: "技术 SEO 审计包含什么？",
    answer:
      "至少包括可抓取性和访问权限、状态码、canonical 和可索引信号、标题和 meta description、标题层级、内链（含死链和孤页）、重复内容、图片 alt 覆盖率，以及服务器响应时间。OpenSEO 在这些范围内检查 33 类问题，还可以对最多 10 个页面跑 Lighthouse，拿到性能和可访问性发现。",
  },
  {
    question: "多久跑一次技术 SEO 审计？",
    answer:
      "每次迁移、模板改动或平台升级前后都跑一次，因为严重问题正是这些事件造成的。除此之外，一个稳定的站点每季度抓一次就够。在一个没人改动的站点上每月审计，只会月月得到同一份报告，然后教会所有人忽略它。",
  },
  {
    question: "技术 SEO 审计和 SEO 审计有什么区别？",
    answer:
      "技术审计问的是搜索引擎能不能到达、渲染并理解你的页面。范围更大的 SEO 审计再加上内容质量、关键词覆盖和外链。技术这一层排在前面，因为一个 Google 抓不到的页面上的内容问题，不是你要解决的问题。",
  },
  {
    question: "为什么 SEO 审计会报出那么多问题？",
    answer:
      "因为多数问题类型是页面级的，而多数站点是模板化的，于是一个模板错误会乘上使用它的页面数。318 个页面报出 1,180 个问题，通常只是十几个根因。数任何数字之前，先按问题类型分组。",
  },
  {
    question: "有免费的技术 SEO 审计工具吗？",
    answer:
      "部分免费。Google Search Console 免费报告你自己已验证属性的覆盖和收录情况，只要是 Google 特有的问题，它都是更可靠的来源。抓取工具补上 Search Console 不给你的站内和内链画面。OpenSEO 是开源的，可以免费开始用，免费方案抓 50 页，每月 $10 的方案抓 10,000 页。",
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
  "/_marketing/zh-cn/library/site-audit/technical-seo-audit-checklist",
)({
  head: () =>
    buildPageSeo({
      title: "以修复收尾的技术 SEO 审计清单",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates(
        "/library/site-audit/technical-seo-audit-checklist",
      ),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="技术 SEO 审计清单"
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
