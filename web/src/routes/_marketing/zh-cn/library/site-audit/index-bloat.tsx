import { createFileRoute } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import Content, {
  frontmatter,
} from "../../../../../../content/marketing/library/index-bloat.zh-cn.mdx";
import { LibrarySpokePage } from "@/components/library-page";
import { buildPageSeo, pageAlternates } from "@/lib/seo";
import { SITE_AUDIT_LIBRARY_ZH_CN } from "@/lib/strategy-libraries.zh-cn";

const PATH = "/zh-cn/library/site-audit/index-bloat";

const faqs = [
  {
    question: "怎么知道我的站点有没有索引膨胀？",
    answer:
      "把你想被收录的 URL 数，和 Search Console 页面收录报告里的已收录数比一比。差距大就是信号。然后抽查多出来的那些 URL，因为抓取工具可能报出几百个 Google 从未抓取的近似重复页面，而那不是膨胀。",
  },
  {
    question: "索引膨胀会伤排名吗？",
    answer:
      "规模化之后会：当一个域名里很大一部分页面是薄内容或重复内容，而域名是被整体评估的时候。在一个几百页的站点上，更常见的影响是浪费抓取，以及把内部链接权重摊到本来就不打算排名的 URL 上。单看任何一条都不算紧急。",
  },
  {
    question: "重复页面该设 noindex 还是删掉？",
    answer:
      "页面对用户有用途时用 noindex，比如一个带筛选的列表页或分页归档。页面毫无用途时用 410 或 301。只把 URL 从站点地图里摘掉并不能让它退出收录，那只是不再请求收录。",
  },
  {
    question: "一个网站该收录多少个页面？",
    answer:
      "有多少件值得排名的不同东西，就收多少；对多数小型生意站点来说是几十个，不是几千个。数量不如比例要紧：如果已收录的 URL 里大部分一年没有展示量，这个集合就比站点撑得起的更大。",
  },
  {
    question: "站点审计工具能发现索引膨胀吗？",
    answer:
      "不能直接发现，因为每个膨胀页面都返回 200，也过得掉逐页检查。抓取工具给你的是原料：重复标题、薄字数、反复出现的 URL 形状。拿它配上 Search Console 的 URL 检查，才知道这些 URL 里 Google 留了哪些。OpenSEO 两者都做：免费方案抓最多 50 页，$10/月 方案抓 10,000 页，并对已接入的属性跑 URL 检查，不消耗点数。",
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
  "/_marketing/zh-cn/library/site-audit/index-bloat",
)({
  head: () =>
    buildPageSeo({
      title: "索引膨胀：当解法是删页面",
      description: frontmatter.description,
      path: PATH,
      titleSuffix: "OpenSEO",
      ogType: "article",
      alternates: pageAlternates("/library/site-audit/index-bloat"),
    }),
  component: () => (
    <LibrarySpokePage
      title={frontmatter.title}
      description={frontmatter.description}
      crumb="索引膨胀"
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
