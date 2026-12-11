import { FEATURE_PAGE_SLUGS } from "@/lib/feature-page-slugs";
import {
  featureGroups,
  featurePages,
  type FeaturePage,
} from "@/lib/feature-pages";
import type { SiteLocale } from "@/lib/site-i18n";

/**
 * Simplified Chinese translations of the eight feature pages in
 * `feature-pages.ts`. Field for field with the English data; hrefs point at
 * the /zh-cn routes that exist for features and the docs tree. Links whose
 * Chinese pages do not exist yet (skills sub-docs, library guides, free
 * tools) keep their English URLs.
 */
export const featurePagesZh = {
  keywordResearch: {
    slug: FEATURE_PAGE_SLUGS.keywordResearch,
    eyebrow: "关键词研究",
    navDescription: "挖掘关键词创意和 SERP。",
    title: "关键词研究工具：看清每个数字背后的 SERP",
    description:
      "挖掘关键词创意、比较搜索量和难度、查看 SERP 结果，并把值得做的机会保存下来。",
    seoDescription:
      "带搜索量和难度的关键词创意挖掘，逐一查看每个词背后的 Google 结果，保存值得写的选题。免费开始，之后每月 $10。",
    primaryKeyword: "关键词研究工具",
    secondaryKeywords: [
      "SEO 关键词研究工具",
      "免费关键词研究工具",
      "关键词研究",
    ],
    imageAlt: "OpenSEO 关键词研究仪表盘",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/d77077d0-cdf4-4523-0c41-56a7b4861300/public",
    workflows: [
      {
        title: "从种子词扩展",
        description:
          "输入一个或多个种子词，扩展成带搜索量、难度、CPC 和意图信号的关键词创意。",
      },
      {
        title: "查看真实 SERP",
        description:
          "把 SERP 结果和关键词指标并排打开，内容决策基于该查询下实际排名的页面。",
      },
      {
        title: "保存并整理机会",
        description:
          "把有用的关键词存进工作区，打上标签，用于内容规划、排名跟踪或 AI agent 工作流。",
      },
    ],
    metrics: [
      { label: "搜索量", value: "需求" },
      { label: "关键词难度", value: "竞争度" },
      { label: "CPC", value: "商业信号" },
      { label: "SERP 结果", value: "搜索语境" },
    ],
    showMetrics: true,
    useCases: [
      "用真实关键词数据搭建内容路线图。",
      "动笔之前先找到竞争更低的变体。",
      "把关键词分组，用于文章、落地页和排名跟踪。",
    ],
    differentiators: [
      "开源 SEO 工作流，可以自托管，也可以用托管版。",
      "DataForSEO 数据支持，但研究过程不锁在黑盒里。",
      "支持 MCP，AI agent 可以替你做研究并保存关键词。",
    ],
    headings: {
      workflows: "找创意、查 SERP、保存值得写的",
      metrics: "每个关键词自带的数据",
      useCases: "什么时候打开关键词研究",
      differentiators: "为什么在这里研究，而不是用 $100+/月的套件",
      related: "研究做完之后去哪",
      faq: "关键词研究常见问题",
    },
    toolCallout: {
      title: "注册之前先用一个主题试试",
      description: "来自 OpenSEO 的两个免费工具。无需注册。",
      links: [
        {
          title: "免费关键词生成器",
          description:
            "输入一个主题，得到最多 20 个带搜索量和难度的关键词创意。",
          href: "/keyword-generator",
        },
        {
          title: "免费竞争对手分析",
          description:
            "查看竞争对手的前 20 个关键词，以及最多 20 个它有排名而你还没有的词。",
          href: "/competitor-analysis",
        },
      ],
    },
    contextSections: [
      {
        title: "为什么 SERP 比数字更重要",
        body: '搜索量和难度不会告诉你一个创意意味着什么。用 "keyword research" 做种子词会得到 300 个创意，但只有 45 个包含 "keyword" 这个词。看起来最大最容易的是 "research synonyms"，每月 14,800 次搜索，难度为 0，但搜它的人没有一个想要 SEO 工具。为一个创意动笔之前，先打开它的结果页。如果排名的页面和你卖的东西不匹配，数字再好看也没用。',
      },
      {
        title: "和 Google Keyword Planner 以及免费工具的对比",
        body: "多数指南推荐的免费选项是 Google Keyword Planner，它在 Google Ads 里。OpenSEO 的免费关键词生成器是完整工具的精简版：输入一个主题，输出最多 20 个创意，带搜索量和难度，不用注册账号。完整工具每次搜索最多返回 500 个创意，并加上 CPC、搜索意图和每个关键词的实时结果页。关键词数据覆盖 211 个国家，其中 94 个有完整指标。另外 117 个的数据来自 Google Ads，有搜索量和 CPC，但没有难度和意图。",
      },
      {
        title: "用 ChatGPT 或 Claude 做关键词研究，用的是真实数字",
        body: "向聊天助手要搜索量，它只能猜。通过 MCP 接入 OpenSEO，助手就会从和本页相同的数据源拉取关键词创意和指标。关键词研究技能给它一套工作顺序：扩展种子词、查看谁在排名，然后把值得保留的词存进你的列表。对话留在你手里，每个数字都可以核实。",
      },
    ],
    contextImage: {
      src: "/features/keyword-research/openseo-keyword-research-ideas-on-topic.png",
      alt: "种子词 keyword research 的 290 个关键词创意散点图，以美国月搜索量和关键词难度为两轴。45 个包含 keyword 一词的创意为橙色，其余为灰色，领先的是 research synonyms，月搜索 14,800 次，难度 0。",
      caption: "一个种子词的 300 个创意。最容易、量最大的那些偏离主题。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    related: [
      { label: "关键词聚类", href: "/docs/skills/keyword-clustering" },
      { label: "关键词研究", href: "/docs/skills/keyword-research" },
      { label: "排名跟踪", href: "/zh-cn/features/rank-tracking" },
    ],
    faqs: [
      {
        question: "OpenSEO 的关键词研究最适合做什么？",
        answer:
          "最适合挖掘 SEO 关键词创意、确认需求和难度，并把这些创意变成可以随时回看的关键词列表。",
      },
      {
        question: "OpenSEO 能当免费关键词研究工具用吗？",
        answer:
          "不能无限免费：高质量关键词数据在哪都要花钱，这也是大型 SEO 套件每月 $100 起的原因。OpenSEO 可以免费开始；付费计划每月 $10，含用量积分。它也是开源的，可以用自己的 DataForSEO 账号自托管。",
      },
      {
        question: "OpenSEO 显示实时搜索结果吗？",
        answer:
          "显示。关键词研究可以配合 SERP 查看，把排名页面和指标放在一起看。",
      },
      {
        question: "一次搜索返回多少关键词创意？",
        answer:
          "最多 500 个。搜索前可选 150、300 或 500。免费关键词生成器不用注册，最多返回 20 个。",
      },
      {
        question: "哪些国家有关键词数据？",
        answer:
          "211 个国家。其中 94 个有完整指标，包括关键词难度和搜索意图。另外 117 个用 Google Ads 数据，有搜索量和 CPC，没有难度和意图。",
      },
    ],
    guides: {
      title: "关键词研究策略库",
      description:
        "从业者总结的关键词研究方法，用来发现搜索需求。每篇指南都有完整步骤讲解和可复制的 MCP 提示词。",
      items: [
        {
          label: "Seed from conversation, not a volume report",
          description:
            "Harvest seed keywords from sales calls and support tickets.",
          href: "/library/keyword-research/seed-from-conversation",
        },
        {
          label: "What are long-tail keywords, and how to mine them",
          description:
            "PAA fan-out, autocomplete harvesting, and your own GSC queries.",
          href: "/library/keyword-research/long-tail-question-mining",
        },
        {
          label: "Search-intent mapping (hot / warm / cold)",
          description: "Sort keywords by buying temperature before you write.",
          href: "/library/keyword-research/search-intent-mapping",
        },
        {
          label: "Cluster keywords into topical hubs",
          description:
            "One page per intent, plus the keyword cannibalization fix.",
          href: "/library/keyword-research/cluster-topical-hubs",
        },
      ],
      cta: {
        label: "浏览全部关键词研究策略",
        href: "/library/keyword-research",
      },
    },
  },
  siteAudit: {
    slug: FEATURE_PAGE_SLUGS.siteAudit,
    eyebrow: "站点审计",
    navDescription: "审计页面级 SEO 信号。",
    title: "SEO 站点审计工具：抓取、渲染，并按严重程度排列所有问题",
    description:
      "抓取一个站点，检查每个页面的 32 类技术问题，按顺序处理：严重问题优先，然后是警告，最后是提示。可选的 Lighthouse 检查会加上性能、无障碍和最佳实践发现。",
    seoDescription:
      "抓取你的网站，所有技术问题按严重程度排列：死链、被拦截的页面、缺失的标题，外加可选的 Lighthouse 检查。免费抓 50 页。",
    primaryKeyword: "SEO 审计工具",
    secondaryKeywords: ["SEO 站点审计", "免费 SEO 审计工具", "站点审计"],
    imageAlt: "OpenSEO 站点审计报告",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/53149e87-0027-4fa8-5d13-bcaab60c7100/public",
    workflows: [
      {
        title: "运行一次站点抓取",
        description:
          "输入网址和页数上限。爬虫遵循 robots.txt，只留在你的域名内，检查每页的状态码、标题、meta 描述、标题层级、canonical、链接、图片 alt 文本和响应时间。",
      },
      {
        title: "按严重程度处理问题",
        description:
          "严重问题排最前：页面被拦截、服务器错误、内部死链、缺失标题。警告和提示随后，报告读起来是一个队列，而不是一个分数。",
      },
      {
        title: "深入受影响的网址",
        description:
          "每个问题都能展开到它影响的具体网址，被标记的标题或 meta 描述直接显示。可以把清单导出给开发者或内容作者。",
      },
    ],
    metrics: [
      { label: "已抓取的网址", value: "覆盖范围" },
      { label: "问题严重程度", value: "优先级" },
      { label: "受影响页面", value: "影响面" },
      { label: "审计历史", value: "进度" },
    ],
    showMetrics: true,
    useCases: [
      "发布 SEO 工作之前先审计新站点。",
      "找出迁移或改版之后坏掉的东西。",
      "给开发者一份要修的网址清单，而不是一个笼统的分数。",
    ],
    differentiators: [
      "爬虫内建在和关键词、排名、外链研究同一个工作区里。",
      "你的 AI agent 可以通过 MCP 运行审计、读取问题，然后和你一起处理。",
      "开源，每一项检查在找什么都能读到。",
    ],
    headings: {
      workflows: "跑一次抓取，得到一份排好序的工作队列",
      metrics: "一次审计覆盖什么",
      useCases: "什么时候跑审计",
      differentiators: "为什么在这里审计",
      related: "和审计搭配使用的工具",
      faq: "站点审计常见问题",
    },
    toolCallout: {
      title: "审计发现的标题和 meta 问题，用免费工具修",
      description: "来自 OpenSEO 的免费工具。无需注册。",
      links: [
        {
          title: "免费 SERP 模拟器",
          description:
            "审计标记某个标题太长？把它粘进来，看 Google 在桌面端和移动端从哪里截断。",
          href: "/serp-simulator",
        },
      ],
    },
    contextSections: [
      {
        title: "33 类问题，按修复顺序排列",
        body: "爬虫报告的每个问题都带严重程度。4 个是严重问题：爬虫被拦截、服务器错误、内部死链、缺失标题。20 个是警告，包括重复的标题和内容、重定向链和循环、冲突的 canonical、内容单薄和孤儿页面。其中 4 个警告会在抓取本身提前停止时出现，所以报告很短也不会被误当成站点干净。那 9 个是提示，比如标题长度和埋得太深的页面。每个问题都能展开到它影响的网址。",
      },
      {
        title: "能看见 JavaScript 站点的审计",
        body: "只读原始 HTML 的爬虫在很多现代网站上看到的是空壳。打开渲染，OpenSEO 会先在浏览器里加载每个页面再检查，上限是你的套餐页数。被反爬挑战拦下的页面会用另一个渲染器再试一次。渲染审计按渲染的页面消耗积分，22 小时后停止。网站限流时，审计会放慢速度并重试，而不是把每个页面都标成被拦截；站长也可以先验证 OpenSEO-Audit 爬虫再放行。",
      },
      {
        title: "从你的 AI agent 发起审计",
        body: "通过 MCP 把 OpenSEO 接到 Claude、Cursor 或 ChatGPT，agent 就能发起审计、查看进度、按严重程度读取问题。让它先修哪些严重问题，或为每个标记过长的页面起草新标题，它用的就是你在应用里看到的同一份报告。",
      },
    ],
    contextImage: {
      src: "/features/site-audit/openseo-site-audit-issue-types-by-severity.png",
      alt: "OpenSEO 站点审计检查的 32 类问题列表，分三栏：4 个严重（爬虫被拦截、服务器错误、内部死链、缺失标题标签）、19 个警告、9 个提示。",
      caption: "检查清单，按报告的分组方式排列。之后新增了一个页数上限警告。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    related: [
      { label: "域名概览", href: "/zh-cn/features/domain-overview" },
      { label: "外链", href: "/zh-cn/features/backlink-checker" },
      { label: "关键词研究", href: "/zh-cn/features/keyword-research" },
    ],
    faqs: [
      {
        question: "OpenSEO 站点审计工具检查什么？",
        answer:
          "对每个抓取的页面检查 33 类问题，包括状态码、标题、meta 描述、标题层级、canonical、重定向、内链、图片 alt 文本和响应时间。开启 Lighthouse 后，抽样的页面还会得到性能、SEO、无障碍和最佳实践发现。",
      },
      {
        question: "OpenSEO 是免费的 SEO 审计工具吗？",
        answer:
          "对小站点是的：免费计划包含每次最多 50 页的站点审计。更大的抓取需要付费计划，每月 $10 起。OpenSEO 也是开源、可自托管的。",
      },
      {
        question: "一次审计能抓多少页面？",
        answer:
          "免费计划每次最多 50 页，付费计划最多 10,000 页。渲染审计遵循同样的页数上限，22 小时后停止。",
      },
      {
        question: "OpenSEO 能审计 JavaScript 站点吗？",
        answer:
          "能。打开渲染，OpenSEO 会先在浏览器里加载每个页面再检查。渲染审计比普通抓取消耗更多积分。",
      },
      {
        question: "谁应该用 OpenSEO 站点审计？",
        answer:
          "需要一份可以逐项处理并导出的共享抓取报告的创始人、营销人员、代理商和开发者。",
      },
    ],
    guides: {
      title: "站点审计策略库",
      description:
        "从业者总结的方法，把一次抓取变成排期的修复工作。每篇指南都有完整步骤讲解和可复制的 MCP 提示词。",
      items: [
        {
          label: "The technical SEO audit checklist that ends in fixes",
          description:
            "Triage 1,180 findings down to the 35 that stop a page being seen.",
          href: "/library/site-audit/technical-seo-audit-checklist",
        },
        {
          label: "Write an audit report the client will actually act on",
          description:
            "Six sections that tie each finding to a page, a cost, and an owner.",
          href: "/library/site-audit/seo-audit-report-template",
        },
        {
          label: "Index bloat: when the fix is deleting pages",
          description:
            "Check what Google actually indexed before you remove anything.",
          href: "/library/site-audit/index-bloat",
        },
      ],
      cta: {
        label: "浏览全部站点审计策略",
        href: "/library/site-audit",
      },
    },
  },
  backlinks: {
    slug: FEATURE_PAGE_SLUGS.backlinks,
    eyebrow: "外链",
    navDescription: "检查链接和引用域名。",
    title: "外链分析工具：引用域名、锚文本、垃圾链接和丢失链接",
    description:
      "分析外链、引用域名和链接页面，不用把链接研究和 SEO 工作区的其他部分分开。",
    seoDescription:
      "不止快速查外链：逐页翻看每条链接，看锚文本，过滤垃圾链接和丢失链接，任意域名都可导出清单。每月 $10。",
    primaryKeyword: "外链分析",
    secondaryKeywords: ["外链分析工具", "引用域名", "链接画像"],
    imageAlt: "OpenSEO 外链报告",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/d97206ed-bd64-447c-2b9e-1b9f07c5ec00/public",
    workflows: [
      {
        title: "查任意域名、目录或页面",
        description:
          "输入域名、子域名、目录或单个页面。概览显示外链、引用域名、域名排名和垃圾分；查整个域名还有过去 12 个月的逐月链接增长。",
      },
      {
        title: "判断这些链接",
        description:
          "按排名、垃圾分或首次发现时间排序。隐藏垃圾、丢失、失效或 nofollow 链接，可以在每个域名只看最强一条和查看每条之间切换。",
      },
      {
        title: "导出清单",
        description:
          "把外链、引用域名或被链接最多的页面发到 CSV 或 Google Sheets，用于外联、竞品研究或清理审查。",
      },
    ],
    metrics: [
      { label: "外链", value: "链接数" },
      { label: "引用域名", value: "来源" },
      { label: "目标网址", value: "分布" },
      { label: "排名与垃圾信号", value: "质量语境" },
    ],
    showMetrics: true,
    useCases: [
      "看看谁在给竞争对手传链接。",
      "检查重要页面的外链机会。",
      "在投入内容之前，先弄清一个域名有没有真实权重。",
    ],
    differentiators: [
      "外链分析和关键词研究、域名概览、审计数据放在一起。",
      "自托管，或按团队工作流改造外链报告。",
      "支持 MCP，AI agent 做 SEO 研究时可以随时拉取外链语境。",
    ],
    headings: {
      workflows: "拉取档案、判断链接、导出清单",
      metrics: "每次外链查询会告诉你什么",
      useCases: "什么时候做外链分析",
      differentiators: "为什么在关键词数据旁边分析链接",
      related: "链接研究做完之后去哪",
      faq: "外链分析常见问题",
    },
    toolCallout: {
      title: "打开完整报告之前，先查任意域名的链接",
      description: "来自 OpenSEO 的两个免费工具。无需注册。",
      links: [
        {
          title: "免费外链检查器",
          description:
            "任意域名的概览指标和前 15 条外链，每个引用域名取最强一条，按强度排序。",
          href: "/backlink-checker",
        },
        {
          title: "免费垃圾分检查器",
          description:
            "一个域名的链接垃圾分，以及给它传链接的 10 个垃圾分最高的域名。",
          href: "/spam-score-checker",
        },
      ],
    },
    contextSections: [
      {
        title: "数引用域名，不要数外链",
        body: "openseo.so 有 9,499 条外链，来自 495 个引用域名。其中一个域名从它的 3,243 个页面传链接，带来 3,754 条：占总量 40%，比接下来九个域名加起来还多。按外链数计算，这一个站像是档案的全部；按引用域名计算，它只是 495 中的一个。先看引用域名页签，再展开单个域名看它的具体链接。",
      },
      {
        title: "四步分析竞争对手的外链",
        body: "输入竞争对手的域名，打开引用域名。按首次发现时间排序，看最近谁在给他们传链接。垃圾链接默认隐藏，加上丢失和失效过滤器，读剩下的：这些就是在你所在领域传链接的站点。把清单导出做外联，或者连同外链开拓技能一起交给你的 AI agent。",
      },
      {
        title: "从你的 AI agent 做外链分析",
        body: "通过 MCP 把 OpenSEO 接到 Claude、Cursor 或 ChatGPT，agent 能在对话中途拉取外链概览或完整链接清单，过滤器和应用里相同。外链开拓技能把它变成一份短名单：有真实理由给你页面传链接的站点，以及每个站点的外联切入角度。",
      },
    ],
    contextImage: {
      src: "/features/backlink-checker/openseo-backlinks-links-vs-referring-domains.png",
      alt: "openseo.so 的两条堆叠柱。外链：9,499 条，其中头部引用域名贡献 3,754 条，接下来九个域名 2,782 条，其余 2,963 条。引用域名：495 个，同一个头部域名只占一条细缝。",
      caption: "同一份档案的两种数法。一个域名贡献 40% 的链接，但只算一次。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    guides: {
      title: "外链建设策略库",
      description:
        "从业者总结的方法，教你读懂外链档案并赢得算数的链接。每篇指南都有完整步骤讲解和可复制的 MCP 提示词。",
      items: [
        {
          label: "The backlink audit",
          description:
            "Sort by first seen, bucket the junk, read the rows that matter.",
          href: "/library/link-building/backlink-audit",
        },
        {
          label: "Referring domains, not backlinks",
          description:
            "The count to report, and what the top of the list is made of.",
          href: "/library/link-building/referring-domains",
        },
        {
          label: "How to get backlinks",
          description:
            "Start from the pages that already earn them. Four plays from the podcast.",
          href: "/library/link-building/how-to-get-backlinks",
        },
      ],
      cta: {
        label: "浏览全部外链建设策略",
        href: "/library/link-building",
      },
    },
    related: [
      { label: "外链开拓", href: "/docs/skills/link-prospecting" },
      { label: "域名概览", href: "/zh-cn/features/domain-overview" },
    ],
    faqs: [
      {
        question: "外链分析用来做什么？",
        answer:
          "帮你弄清哪些站点给某个域名或页面传链接、每条链接的排名、垃圾、失效、丢失或 nofollow 信号强不强，以及竞争对手在哪里积累权重。",
      },
      {
        question: "能在 OpenSEO 里查竞争对手的外链吗？",
        answer:
          "能。输入任意域名，你自己的或竞争对手的，拉取它的外链、引用域名和被链接最多的页面。",
      },
      {
        question: "外链研究和 SEO 规划怎么衔接？",
        answer:
          "外链告诉你一个页面是靠内容还是靠权重在排名。瞄准一个关键词之前先查外链，判断你能不能现实地超过现有排名者；查竞争对手的档案，找到可能也愿意给你传链接的站点。",
      },
      {
        question: "OpenSEO 会隐藏垃圾外链吗？",
        answer:
          "会，默认隐藏。垃圾分 40 以上（满分 100）的链接会从外链列表里消失。关掉过滤器就能看到。",
      },
      {
        question: "外链历史能追溯到多久？",
        answer:
          "域名查询显示过去 12 个月的外链和引用域名逐月数量，以及每月新增和丢失的链接。单个页面或目录只显示当前数量，没有趋势。",
      },
      {
        question: "有免费的外链检查器吗？",
        answer:
          "有。免费外链检查器不用注册，显示任意域名的概览指标和前 15 条外链。完整报告可以逐页翻看每条链接，带过滤器和导出，每次新查询消耗积分；6 小时内重复查同一目标会复用结果，不收费。",
      },
    ],
  },
  domainOverview: {
    slug: FEATURE_PAGE_SLUGS.domainOverview,
    eyebrow: "域名概览",
    navDescription: "分析竞争对手可见度。",
    title: "域名分析工具：任意网站的流量、关键词和头部页面",
    description:
      "任意网站的域名概览：估算自然流量、有排名的关键词和自然流量头部页面，过滤器、导出和保存的关键词都在同一个地方。",
    primaryKeyword: "域名概览",
    secondaryKeywords: [
      "域名分析工具",
      "竞争对手关键词分析工具",
      "网站流量查询",
    ],
    imageAlt: "OpenSEO 域名概览",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/189e22b8-fdf8-46b4-198c-e912beef2300/public",
    workflows: [
      {
        title: "分析一个域名",
        description:
          "输入域名、目录或单个页面，选一个国家。概览显示估算自然流量和该站有排名的关键词数量，然后列出它的关键词和头部页面。",
      },
      {
        title: "找竞争对手的关键词",
        description:
          "按流量、搜索量、CPC、难度或排名位置过滤关键词列表，包含或排除词语，保存值得做或值得防守的那些。",
      },
      {
        title: "把列表用起来",
        description:
          "把关键词或页面导出到 CSV、Excel 或 Google Sheets，或把关键词存进列表，用于内容规划和排名跟踪。",
      },
    ],
    metrics: [
      { label: "自然流量", value: "可见度" },
      { label: "自然关键词", value: "主题" },
      { label: "头部关键词", value: "排名" },
      { label: "头部页面", value: "自然触达" },
    ],
    showMetrics: true,
    useCases: [
      "写内容计划之前先研究竞争对手。",
      "估算一个站点的自然搜索足迹。",
      "找出你的站点和已有排名的域名之间的关键词差距。",
    ],
    differentiators: [
      "域名研究直接连到关键词、外链和排名跟踪工作流。",
      "围绕有排名的关键词、估算流量和头部页面构建，竞争对手研究实用为先。",
      "开源、可自托管，团队可以掌控自己的 SEO 技术栈。",
    ],
    headings: {
      workflows: "读懂一个域名、找到它的关键词、继续深入",
      metrics: "每份概览里的四个数字",
      useCases: "什么时候拉一份域名概览",
      differentiators: "为什么在这里做竞品研究",
      related: "域名研究做完之后去哪",
      faq: "域名概览常见问题",
    },
    toolCallout: {
      title: "注册之前先掂量任意域名",
      description: "来自 OpenSEO 的三个免费工具。无需注册。",
      links: [
        {
          title: "免费网站流量查询器",
          description:
            "任意域名的估算自然流量、关键词数量和前 5 个关键词与页面。两个域名并排比较。",
          href: "/website-traffic-checker",
        },
        {
          title: "免费竞争对手分析",
          description:
            "竞争对手的前 20 个关键词和前 10 个页面，外加最多 20 个它有排名而你还没有的词。",
          href: "/competitor-analysis",
        },
        {
          title: "免费域名年龄查询器",
          description: "一次最多查 10 个域名的注册日期、到期日期和注册商。",
          href: "/domain-age-checker",
        },
      ],
    },
    contextSections: [
      {
        title: "流量估算能信多少",
        body: '估算流量是模型，不是统计。它把每个关键词的搜索量和该位置的预期点击率组合起来，数据供应商会修订两者。openseo.so 就是一个现成的例子：10 月模型估它每月 4,556 次访问，五周后估 303。两次它都在 "linkback checker" 上排第 8，仅这一个关键词的估算就从 1,783 次访问跌到不足 1 次。引用总量之前先读它背后的关键词，比较域名要挑同一天。',
      },
      {
        title: "买、链接或合作之前，先检查一个域名",
        body: "三个问题能定下大部分判断。它有多老？域名年龄查询器显示注册时间和注册商。它的链接画像干净吗？垃圾分检查器列出给它传链接的垃圾分最高的域名。它有真实搜索流量吗，靠什么来的？概览显示估算流量、背后的关键词和有排名的页面。一个够老、干净、在自己的主题上有排名的域名，比一个流量数字很大但只靠单个关键词的域名更稳。",
      },
      {
        title: "从你的 AI agent 做竞品研究",
        body: "通过 MCP 把 OpenSEO 接到 Claude、Cursor 或 ChatGPT，agent 能拉取一个域名的流量估算和它有排名的关键词，可按位置、搜索量或品牌词过滤。竞争对手分析技能给它一套工作顺序：关键词、页面、外链和内容主题，最后落在该学什么、你的站点在哪里有更好的角度。",
      },
    ],
    contextImage: {
      src: "/features/domain-overview/openseo-domain-overview-traffic-estimate-two-dates.png",
      alt: "openseo.so 在美国的两张柱状图。全站估算自然流量从 2026 年 10 月 6 日的月 4,556 次访问降到 11 月 16 日的 303 次。两次都排第 8 的 linkback checker 估算从 1,783 跌到 0.2。",
      caption: "同一个站，同一个位置，相隔五周的两个估算。排名没变，估算变了。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    related: [
      { label: "竞争对手分析", href: "/docs/skills/competitor-analysis" },
      { label: "关键词研究", href: "/zh-cn/features/keyword-research" },
      { label: "外链", href: "/zh-cn/features/backlink-checker" },
    ],
    faqs: [
      {
        question: "什么是域名概览？",
        answer:
          "一个网站自然搜索足迹的快照：估算自然流量、有排名的关键词数量、排名最好的关键词和自然流量头部页面。它通常是竞品研究的第一步，因为它显示一个站从哪里获得可见度。",
      },
      {
        question: "和 Semrush Domain Overview 比怎么样？",
        answer:
          "OpenSEO 覆盖同一份报告的核心（估算流量、自然关键词、头部关键词和头部页面），不用付三位数的月费席位。OpenSEO 开源、可自托管，托管应用每月 $10 起，含用量积分。",
      },
      {
        question: "OpenSEO 能做竞争对手关键词分析吗？",
        answer:
          "能。输入竞争对手的域名，就能拿到它有排名的关键词和自然流量头部页面：找出值得做或值得防守的主题，原料就在这里。",
      },
      {
        question: "域名概览和流量查询器是一回事吗？",
        answer:
          "不完全是。它包含一个估算流量指标，但价值在于看到哪些关键词和页面产出了这些流量，这是单纯的流量查询器不给的。",
      },
      {
        question: "能分析目录或单个页面吗？",
        answer:
          "能。可选域名、含子域名的域名、目录或单个页面，关键词和页面列表跟着选择走。顶部的流量和关键词总量始终覆盖整个域名。",
      },
      {
        question: "OpenSEO 显示域名权重吗？",
        answer:
          "不叫这个名字。Domain Authority 是 Moz 的分数。外链报告在引用域名和垃圾分旁边显示域名排名，你能看到这个数字由什么构成。",
      },
    ],
    guides: {
      title: "竞品分析策略库",
      description:
        "从业者总结的方法，把一份域名概览变成一个决策。每篇指南都有完整步骤讲解和可复制的 MCP 提示词。",
      items: [
        {
          label: "Find out who your real competitors are",
          description:
            "Compare a keyword set and read the domains actually in your SERPs.",
          href: "/library/competitive-analysis/find-your-real-competitors",
        },
        {
          label: "Keyword gap analysis: subtract the brand terms first",
          description:
            "Strip brand from both sides and the gap becomes buildable.",
          href: "/library/competitive-analysis/keyword-gap-analysis",
        },
        {
          label: "How accurate are competitor traffic estimates?",
          description:
            "Close-variant stacking, other business lines, and how to correct for both.",
          href: "/library/competitive-analysis/competitor-traffic-estimates",
        },
        {
          label: "Read a competitor's link profile before you copy it",
          description:
            "Referring domains, spam score, and the broken links worth chasing.",
          href: "/library/competitive-analysis/backlink-gap-analysis",
        },
      ],
      cta: {
        label: "浏览全部竞品分析策略",
        href: "/library/competitive-analysis",
      },
    },
  },
  rankTracking: {
    slug: FEATURE_PAGE_SLUGS.rankTracking,
    eyebrow: "排名跟踪",
    navDescription: "监控关键词位置。",
    title: "关键词排名跟踪工具：桌面端与移动端排名监控",
    description:
      "跟踪重要的关键词，可选比较桌面端和移动端结果，让排名变化和研究工作流保持相连。",
    seoDescription:
      "按日、周或月跟踪关键词在桌面端和移动端的位置。100 个关键词每周查一次、单设备，每月成本 $3 到 $6，每次运行前都会显示。",
    primaryKeyword: "排名跟踪工具",
    secondaryKeywords: [
      "SEO 排名跟踪工具",
      "关键词排名查询",
      "Google 排名跟踪",
    ],
    imageAlt: "OpenSEO 排名跟踪表格",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/4a0f8508-1527-46a8-c91c-086456f21c00/public",
    workflows: [
      {
        title: "添加要跟踪的域名",
        description: "为你销售的每个域名、国家或城市、语言各建一个跟踪器。",
      },
      {
        title: "跟踪重要的关键词",
        description: "手动添加关键词，或从排名建议里添加，随时间监控位置。",
      },
      {
        title: "对照 SERP 语境",
        description:
          "查看配置设备的搜索结果、排名网址、位置变化和可用的 SERP 特性信号。",
      },
    ],
    metrics: [
      { label: "桌面端排名", value: "开启后可用" },
      { label: "移动端排名", value: "开启后可用" },
      { label: "SERP 特性", value: "语境" },
      { label: "位置变化", value: "动态" },
    ],
    showMetrics: true,
    useCases: [
      "内容发布之后监控目标关键词。",
      "跟踪发布、迁移和优化带来的影响。",
      "让排名检查贴近团队已经研究过的关键词。",
    ],
    differentiators: [
      "排名跟踪和关键词挖掘、审计、竞品研究在同一个工作区。",
      "可选的桌面端和移动端跟踪，避免单维度的排名报告。",
      "OpenSEO 能通过 MCP 把排名数据交给 AI agent。",
    ],
    headings: {
      workflows: "建跟踪器、加关键词、读变化",
      metrics: "每次检查记录什么",
      useCases: "什么时候跟踪排名",
      differentiators: "为什么在研究的地方跟踪",
      related: "去哪里找值得跟踪的关键词",
      faq: "排名跟踪常见问题",
    },
    toolCallout: {
      title: "先想清楚跟踪什么，再花钱去跟踪",
      description: "来自 OpenSEO 的两个免费工具。无需注册。",
      links: [
        {
          title: "免费竞争对手关键词查询器",
          description:
            "查看竞争对手最多 20 个有排名的关键词，带搜索需求、难度和排名页面。",
          href: "/competitor-keyword-finder",
        },
        {
          title: "免费 SERP 模拟器",
          description:
            "有排名但拿不到点击？在桌面端和移动端预览你的标题和描述。",
          href: "/serp-simulator",
        },
      ],
    },
    contextSections: [
      {
        title: "计划、上限和一次检查的成本",
        body: "每个跟踪器按你选的计划检查：每天、每周、每月，或只在你点击时。最多容纳 1,000 个关键词（Pro 计划 2,500 个，Max 计划 5,000 个），可选桌面端、移动端或两者，读取 1 到 10 页结果（默认前 40）。保存之前，应用会显示这个跟踪器每月的成本。每次检查都会识别 Google 给部分排名工具返回的不完整结果并换成真实结果，关键词疑似掉出排名时会再读一次。应用显示一次检查的最高成本。100 个关键词、单设备、每周检查，每月约 $1.30 到 $2.60；双设备约 $2.60 到 $5.20。排名跟踪在付费计划可用；免费计划能看到设置，但不检查位置。",
      },
      {
        title: "按城市跟踪，不只是按国家",
        body: '全国排名对匹兹堡的一个水管工说明不了什么。把跟踪器设到一个城市、县或地区，每次检查读的都是那里的搜索者看到的结果。搜索量也会切换到当地数字。"rv storage near me" 全国每月约 135,000 次搜索，在匹兹堡只有约 70 次，所以在本地跟踪器上挂全国数字会高估需求。语言按跟踪器设置，你可以在美国同时跟踪西语和英语搜索。',
      },
      {
        title: "为什么 Search Console 的平均位置不是排名",
        body: "Search Console 把所有国家、设备和个性化结果的每次曝光平均成一个数字。你卖货的那个市场里结果在动，这个数字也可能不动。跟踪器在固定的国家或城市、固定的设备、按计划检查，掉位就显示为掉位。用 Search Console 找值得跟踪的关键词，用跟踪器盯住它们。",
      },
    ],
    contextImage: {
      src: "/features/rank-tracking/openseo-rank-tracker-monthly-cost.png",
      alt: "排名跟踪成本的网格：100、250、500 和 1,000 个关键词在桌面端和移动端、前 40 结果，读取一次的成本。按月计划每次检查读一次每月 $0.50 到 $4.99，每周 $2.00 到 $19.97，每天 $14.98 到 $149.76。",
      caption:
        "按关键词数量和计划读取一次每个关键词的成本，不含现在每次读取都会做的不完整结果检查。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    related: [
      { label: "关键词聚类", href: "/docs/skills/keyword-clustering" },
      { label: "竞争对手分析", href: "/docs/skills/competitor-analysis" },
      { label: "关键词研究", href: "/zh-cn/features/keyword-research" },
    ],
    faqs: [
      {
        question: "什么是排名跟踪器？",
        answer:
          "监控一个域名在选定关键词上的位置随时间的变化，让你看到 SEO 工作有没有改善可见度。",
      },
      {
        question: "OpenSEO 跟踪移动端和桌面端排名吗？",
        answer:
          "跟踪：移动端、桌面端或两者。每个被跟踪的域名按你想要的设备配置，两个都开就能并排比较。",
      },
      {
        question: "该怎么选要跟踪的关键词？",
        answer:
          "从绑定重要页面、正在推进的内容工作和关键词研究里发现的竞争对手机会的关键词开始。",
      },
      {
        question: "OpenSEO 多久检查一次排名？",
        answer:
          "每天、每周或每月，按跟踪器设置，或只在你自己运行检查时。月度检查在月底运行。",
      },
      {
        question: "排名跟踪多少钱？",
        answer:
          "取决于关键词数量、设备、结果深度和检查频率。100 个关键词、单设备、每周检查，每月 $3 到 $6，桌面加移动端翻倍。保存之前应用会显示跟踪器每月的最高成本，检查消耗套餐内含的用量。",
      },
      {
        question: "能跟踪特定城市的排名吗？",
        answer:
          "能。设置跟踪器时选城市、县或地区。位置来自该地区的搜索结果，搜索量也显示当地数字。",
      },
    ],
    guides: {
      title: "排名跟踪策略库",
      description:
        "从业者总结的方法，跟踪重要的东西并把它写成有人读的报告。每篇指南都有完整步骤讲解和可复制的 MCP 提示词。",
      items: [
        {
          label: "Which keywords to track, and how many",
          description:
            "Twenty to fifty terms from Search Console, priced before they go in.",
          href: "/library/rank-tracking/which-keywords-to-track",
        },
        {
          label: "Is Search Console a rank tracker?",
          description:
            "What the free average position hides, and when it is enough.",
          href: "/library/rank-tracking/search-console-vs-rank-tracker",
        },
        {
          label: "Local rank tracking",
          description: "Why a local business needs a grid before a tracker.",
          href: "/library/rank-tracking/local-rank-tracking",
        },
        {
          label: "The keyword ranking report your CEO will read",
          description:
            "Lead with the business number and use rankings to explain it.",
          href: "/library/rank-tracking/keyword-ranking-report",
        },
      ],
      cta: {
        label: "浏览全部排名跟踪策略",
        href: "/library/rank-tracking",
      },
    },
  },
  savedKeywords: {
    slug: FEATURE_PAGE_SLUGS.savedKeywords,
    eyebrow: "关键词列表",
    navDescription: "整理 SEO 机会。",
    title: "关键词列表管理：保存、打标签并导出值得行动的关键词",
    description:
      "把有用的关键词创意整理好，让它们能支撑内容规划、排名跟踪决策和 AI agent 工作流。",
    seoDescription:
      "保存关键词创意并附上搜索量和难度，按页面或主题打标签，把列表复用到内容计划、排名跟踪和 AI agent。",
    primaryKeyword: "关键词列表",
    secondaryKeywords: ["SEO 关键词列表", "关键词列表工具", "关键词规划"],
    imageAlt: "OpenSEO 关键词列表",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/8938a529-b443-4d4f-9869-c972f3cef900/public",
    workflows: [
      {
        title: "保存有潜力的关键词",
        description:
          "从关键词研究、竞争对手的域名概览或你的 Search Console 查询里保存创意，或粘贴你自己的列表。",
      },
      {
        title: "按主题组织",
        description:
          "按页面、活动、内容集群或优先级给关键词打标签，然后按标签、搜索量、CPC、难度或包含的词语过滤列表。",
      },
      {
        title: "跨工作流复用",
        description:
          "把列表导出到 CSV 或 Google Sheets，或让 AI agent 通过 MCP 读取和更新它。",
      },
    ],
    metrics: [
      { label: "已保存的创意", value: "储备" },
      { label: "标签", value: "组织" },
      { label: "搜索量", value: "需求" },
      { label: "难度", value: "优先级" },
    ],
    useCases: [
      "把关键词研究里的创意按主题或页面分组打标签。",
      "准备好加入排名跟踪的候选关键词。",
      "让人工和 AI agent 的研究待在同一个工作区。",
    ],
    differentiators: [
      "关键词列表把研究、跟踪和 AI 工作流连起来。",
      "列表保留可用的指标：搜索量、CPC、难度、意图和标签。",
      "保存、打标签和导出都不消耗积分。",
    ],
    headings: {
      workflows: "存下来、打好标签、再拿出来用",
      useCases: "什么时候这份列表最值钱",
      differentiators: "为什么把列表放在研究旁边",
      related: "关键词列表做完之后去哪",
      faq: "关键词列表常见问题",
    },
    toolCallout: {
      title: "免费搭出列表的第一稿",
      description: "来自 OpenSEO 的免费工具。无需注册。",
      links: [
        {
          title: "免费关键词生成器",
          description:
            "输入一个主题，得到最多 20 个带搜索量和难度的关键词创意：列表的第一批候选。",
          href: "/keyword-generator",
        },
      ],
    },
    contextSections: [
      {
        title: "按你要建的页面打标签，不是按意图标签",
        body: '关键词研究页的示例搜索 "keyword research" 返回了 300 个创意，其中 45 个包含 "keyword" 这个词。按每个词该落在哪个页面打标签，它们分成四个页面和一堆可以丢掉的。19 个属于工具页，加起来月搜索 4,600 次。9 个适合教程指南，5 个适合定义页，2 个适合示例页。剩下 10 个把 "keywords" 用在学术含义上，比如 "keywords in research"。意图列把 19 个工具页关键词里的 16 个标成了信息型，包括 "free keyword research tool"。先读关键词，再打标签。',
      },
      {
        title: "导入你已经有的列表",
        body: "一次最多粘贴 2,000 个关键词，每行一个，或粘贴关键词在第一列的 CSV。导入时加一个标签，并选择是否现在抓取搜索量、难度和 CPC。抓取数字消耗积分；保存、打标签和导出不消耗。关键词按项目设置的国家和语言保存，所以数字和你规划的市场一致。",
      },
      {
        title: "把列表交给写作者、开发者或 AI agent",
        body: "选中关键词导出到 CSV 或 Google Sheets，做写作者的简报或客户的表格。你的 AI 助手能通过 MCP 使用同一份列表：带指标和标签保存关键词、按标签过滤读回列表、把一组词重新标进页面集群、删掉不再需要的。不管研究是人做的还是 agent 做的，列表始终是唯一的权威来源。",
      },
    ],
    contextImage: {
      src: "/features/saved-keywords/openseo-saved-keywords-tagged-by-page.png",
      alt: "45 个包含 keyword 一词的关键词创意按页面分组的柱状图：工具页 19 个关键词、月搜索 4,600；教程指南 9 个、930；定义指南 5 个、530；示例页 2 个、220；其他含义 10 个、560。19 个工具页关键词里有 16 个带信息型意图标签。",
      caption:
        "一次搜索，按每个关键词该落在哪个页面打标签。只看意图标签的话，工具页会被埋掉。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    related: [
      { label: "关键词研究", href: "/zh-cn/features/keyword-research" },
      { label: "排名跟踪", href: "/zh-cn/features/rank-tracking" },
      { label: "OpenSEO MCP", href: "/zh-cn/features/mcp" },
    ],
    faqs: [
      {
        question: "为什么要在 SEO 工具里保存关键词？",
        answer:
          "保存的关键词让研究保持有序，团队随时能回到值得去写、去优化或去跟踪的那些创意。",
      },
      {
        question: "保存的关键词能用于排名跟踪吗？",
        answer: "能。保存的关键词正是决定哪些词值得长期监控的自然来源。",
      },
      {
        question: "关键词列表在 SEO 规划里怎么用？",
        answer:
          "研究填满列表，标签把它分成页面和活动，精选名单喂给排名跟踪。关键词列表是从发现机会到采取行动之间的桥。",
      },
      {
        question: "能导出保存的关键词吗？",
        answer:
          "能。在列表里选中关键词，导出到 CSV 或 Google Sheets，或直接复制。",
      },
      {
        question: "能导入关键词列表吗？",
        answer:
          "能。一次最多粘贴 2,000 个关键词，或关键词在第一列的 CSV，导入时可以加标签。为它们抓取搜索量、难度和 CPC 是可选的，会消耗积分。",
      },
      {
        question: "AI 助手能往我的列表里加关键词吗？",
        answer:
          "能。通过 OpenSEO MCP 服务器，助手一次最多保存 100 个关键词及其指标和标签，读回列表，删掉你不再需要的。保存不消耗积分。",
      },
    ],
  },
  aiBrandVisibility: {
    slug: FEATURE_PAGE_SLUGS.aiBrandVisibility,
    eyebrow: "AI 可见度",
    navDescription: "研究提示词，跟踪提及与引用。",
    title:
      "AI 可见度工具：跟踪你的品牌在 ChatGPT、Gemini 和 Google AI 答案里的表现",
    description:
      "先研究提示词，再跟踪品牌提及、被引用的页面，以及 ChatGPT、Gemini 和 Google AI Overviews 里出现的竞争对手。",
    seoDescription:
      "看 ChatGPT、Gemini 和 Google AI Overviews 在哪里提到你的品牌、引用哪些页面、换成哪些竞争对手出场。开源，每月 $10。",
    primaryKeyword: "AI 可见度工具",
    secondaryKeywords: ["AI 搜索品牌可见度", "AI 搜索可见度", "答案引擎优化"],
    imageAlt: "OpenSEO AI 品牌可见度报告",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/cde3e4f8-079f-4890-cb17-371087107400/public",
    workflows: [
      {
        title: "研究提示词",
        description:
          "输入一个关键词，找到人们围绕它问的问题，每个问题都带 ChatGPT 的回答和它引用的来源。挑出值得跟踪的问题。",
      },
      {
        title: "随时间跟踪答案",
        description:
          "把最多 100 个问题存进主题，选择引擎和市场，核对成本估算，然后立即运行一次检查，或按每天、每周、每月定时收集。",
      },
      {
        title: "查看竞争对手和引用",
        description:
          "看哪些答案提到你的品牌、哪些引用了你的站点、项目里的哪些竞争对手取而代之，以及答案建立在哪些页面上。",
      },
    ],
    metrics: [
      { label: "提及", value: "在场" },
      { label: "引用", value: "来源" },
      { label: "平台", value: "覆盖面" },
      { label: "被引用域名", value: "来源" },
    ],
    useCases: [
      "看被跟踪的 ChatGPT、Gemini 和 Google AI Overviews 答案有没有提到你的品牌或引用你的网站。",
      "找出与品牌提及一同出现的页面和域名。",
      "用被引用的来源和提示词，为答案引擎可见度规划内容实验。",
    ],
    differentiators: [
      "AI 可见度和经典 SEO 研究放在一起，而不是取代它。",
      "工作流聚焦具体的来源和提及，不是空泛的 AI 热词。",
      "OpenSEO 帮团队把 AI 提及和引用研究接到具体的 SEO 规划上。",
    ],
    headings: {
      workflows: "找问题、跟踪答案、读来源",
      useCases: "什么时候查 AI 可见度",
      differentiators: "为什么在 SEO 数据旁边跟踪 AI 答案",
      related: "AI 可见度研究做完之后去哪",
      faq: "AI 可见度常见问题",
    },
    contextSections: [
      {
        title: "跟踪的成本",
        body: "每次检查为每个引擎的每个问题支付一条答案。ChatGPT、Gemini、AI Overviews 或 AI Mode 的定时答案每条 $0.002，所以 50 个问题、两个引擎、每周检查，每月 $0.80。立即运行从这四个引擎收集实时答案，每条 $0.006。Perplexity 每条 $0.052，Claude 每条 $0.231，定不定时都一样。开始检查或定时之前，应用会显示估算；查看或导出已保存的结果免费。",
      },
      {
        title: "六个 AI 引擎，一个跟踪器",
        body: "跟踪器默认检查 ChatGPT 和 Gemini。需要时再加 Google AI Overviews、Google AI Mode、Claude 或 Perplexity。ChatGPT 和 Gemini 的答案从它们的消费级网站收集，和顾客看到的一样。Claude 和 Perplexity 没有消费级网站收集渠道，所以每次检查都按实时 API 价格问它们的模型 API。每个跟踪器最多容纳 30 个主题下的 100 个问题；编辑一个问题的措辞会开出一个新问题，所以早先的答案保留它被收集时的措辞。",
      },
      {
        title: "什么时候算提及、什么时候算引用",
        body: "品牌名或域名出现在答案里就算提及，答案链到你自己的站点就算引用。名字来自项目语境里的品牌名，留空时用项目名。竞争对手来自同一份项目语境，所以跟踪器和你其他研究对“谁是对手”的看法一致。检查失败不等于你的品牌缺席。",
      },
    ],
    contextImage: {
      src: "/features/ai-brand-visibility/openseo-ai-visibility-tracking-monthly-cost.png",
      alt: "跟踪 50 个提示词的月成本网格。ChatGPT、Gemini、AI Overviews 或 AI Mode：每月 $0.10、每周 $0.40、每天 $3.00。Perplexity：$2.60、$10.40、$78.00。Claude：$11.55、$46.20、$346.50。",
      caption:
        "50 个被跟踪的提示词在一个引擎上的月成本，按计划频率。橙色格子能装进 Base 计划 $10 的用量。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    related: [
      { label: "AI 可见度指南", href: "/zh-cn/docs/ai-visibility" },
      { label: "提示词探索", href: "/zh-cn/features/ai-search-prompts" },
      { label: "域名概览", href: "/zh-cn/features/domain-overview" },
      { label: "OpenSEO MCP", href: "/zh-cn/features/mcp" },
    ],
    faqs: [
      {
        question: "什么是 AI 品牌可见度？",
        answer:
          "它描述在你要跟踪的提示词、引擎和市场里，品牌的提及和网站的引用。它不测量所有的 AI 对话，也不测量你网站的流量。",
      },
      {
        question: "AI 可见度和传统 SEO 有什么不同？",
        answer:
          "传统 SEO 关注排名和页面。OpenSEO 的 AI 可见度工作流看的是提及、被引用页面、相关提示词，以及来自受支持 AI 搜索来源的平台级指标。",
      },
      {
        question: "AI 可见度应该取代关键词研究吗？",
        answer:
          "不应该。它应该和关键词、域名、外链、审计数据放在一起，团队才能同时理解搜索排名和答案覆盖。",
      },
      {
        question: "OpenSEO 能跟踪哪些 AI 引擎？",
        answer:
          "ChatGPT、Gemini、Google AI Overviews、Google AI Mode、Claude 和 Perplexity。默认选中 ChatGPT 和 Gemini。",
      },
      {
        question: "AI 可见度跟踪多少钱？",
        answer:
          "ChatGPT、Gemini、AI Overviews 或 AI Mode 的定时答案每条 $0.002，所以 50 个问题、两个引擎、每周检查约每月 $0.80。Claude 和 Perplexity 更贵，因为要通过它们的模型 API 提问。提示词研究每个关键词约 $0.25。",
      },
      {
        question: "需要付费计划吗？",
        answer:
          "跟踪只需要积分。提示词研究和提示词探索在托管版 OpenSEO 上需要付费计划。",
      },
    ],
  },
  aiSearchPrompts: {
    slug: FEATURE_PAGE_SLUGS.aiSearchPrompts,
    eyebrow: "提示词探索",
    navDescription: "比较受支持模型的回答。",
    title:
      "AI 搜索提示词探索：一条提示词横跨 ChatGPT、Claude、Gemini 和 Perplexity",
    description:
      "从 ChatGPT 开始，或加上 Claude、Gemini 和 Perplexity，比较 API 模型回答和它们给出的引用。",
    seoDescription:
      "把一条提示词发给 ChatGPT、Claude、Gemini 和 Perplexity，比较各模型的回答和引用的来源。答案来自每个模型的 API。",
    primaryKeyword: "AI 搜索可见度",
    secondaryKeywords: [
      "ChatGPT 搜索可见度",
      "AI 搜索提示词",
      "答案引擎优化工具",
    ],
    imageAlt: "OpenSEO 提示词探索",
    imageSrc:
      "https://imagedelivery.net/ysLOa6bzFaM49Jxok-TAlw/9f3d38f2-aa97-417c-ca74-ae378654d700/public",
    workflows: [
      {
        title: "测试品类提示词",
        description:
          "把顾客会问 AI 工具的问题发出去，每条最长 500 字符，单个模型或四个模型同时。",
      },
      {
        title: "查看带网页依据的回答",
        description:
          "开着网页搜索时，能看到每条回答引用的页面和域名，以及模型在回答之前跑了哪些搜索。",
      },
      {
        title: "检查品牌提及",
        description: "高亮一个品牌，看每个模型在回答或引用来源里有没有提到它。",
      },
    ],
    metrics: [
      { label: "提示词", value: "问题" },
      { label: "网页语境", value: "来源" },
      { label: "网页搜索国家", value: "地区语境" },
      { label: "品牌提及", value: "在场" },
    ],
    useCases: [
      "比较受支持的 AI 模型对同一提示词的回答。",
      "查看哪些页面和域名出现在引用来源里。",
      "检查一个品牌有没有出现在 AI 回答和引用里。",
    ],
    differentiators: [
      "提示词探索和提示词研究、提示词跟踪在同一个项目里。",
      "OpenSEO 把 AI 搜索当作一个研究层，不是 SEO 基本功的替代品。",
      "OpenSEO MCP 让你的 agent 探索提示词，并使用已保存的 AI 可见度结果。",
    ],
    headings: {
      workflows: "发一条提示词、读来源、查你的品牌",
      useCases: "什么时候做提示词研究",
      differentiators: "为什么提示词研究该挨着 SEO",
      related: "提示词研究做完之后去哪",
      faq: "提示词探索常见问题",
    },
    contextSections: [
      {
        title: "同一个问题，四份短名单",
        body: "我们开着网页搜索向四个模型问了同一个问题：“对小企业主来说，最好又实惠的 SEO 工具是什么？”ChatGPT、Claude 和 Perplexity 都选了 Mangools，Gemini 把 SE Ranking 排第一。每个模型都点名了 Google Search Console、Semrush 和 Ahrefs，没有一个提到 OpenSEO。它们的来源几乎没有重叠：四条回答共 34 次引用，被不止一个模型引用的站点只有 3 个。ChatGPT 的四次搜索全在找官方定价页。每个模型跑一次只是快照，行动之前把一条提示词多跑几遍。",
      },
      {
        title: "四个模型，一条提示词，并排对比",
        body: "提示词探索把一条提示词发给 ChatGPT、Claude、Gemini 和 Perplexity，把回答并排摆开。网页搜索默认打开，可以选搜索来自哪个国家（Gemini 不接受国家设置）。每条回答带着它引用的页面、模型跑过的搜索，以及你高亮的品牌有没有出现。答案保存七天，所以同一周内在同一项目里用相同设置跑同一条提示词不花钱。",
      },
      {
        title: "探索、研究还是跟踪",
        body: "想一次性看模型怎么回答一个问题，用提示词探索。这些是 API 回答，可能和顾客在 ChatGPT 官网上看到的不一样。用提示词研究找该问哪些问题，用提示词跟踪按计划收集消费级网站的答案并观察变化。你的 AI agent 能通过 MCP 跑同样的对比；不点名其他模型时它问 ChatGPT。",
      },
    ],
    contextImage: {
      src: "/features/ai-search-prompts/openseo-prompt-explorer-four-model-shortlists.png",
      alt: "关于小企业实惠 SEO 工具的一条提示词下，ChatGPT、Claude、Gemini 和 Perplexity 点名工具的点阵图。Mangools 是 ChatGPT、Claude 和 Perplexity 的头号选择；Gemini 把 SE Ranking 排第一。Google Search Console、Semrush 和 Ahrefs 出现在全部四条回答里。OpenSEO 无一出现。",
      caption:
        "一条提示词，四个模型，四份不同的短名单。OpenSEO 没被任何一个提到。",
      width: 1600,
      height: 900,
    },
    structuredData: true,
    related: [
      { label: "AI 可见度", href: "/zh-cn/features/ai-brand-visibility" },
      { label: "关键词研究", href: "/zh-cn/features/keyword-research" },
      { label: "OpenSEO MCP", href: "/zh-cn/features/mcp" },
    ],
    faqs: [
      {
        question: "什么是 AI 搜索提示词探索？",
        answer:
          "让团队把同一条提示词发给受支持的 AI 模型，比较回答，并查看随受支持模型响应返回的引用网址。",
      },
      {
        question: "提示词研究为什么对 SEO 重要？",
        answer:
          "提示词是新的查询：它们显示顾客现在问 AI 工具的比较、问题和购买类问题。被引用的来源显示这些答案建立在哪些页面和域名上，你的覆盖缺口在哪里一目了然。",
      },
      {
        question: "这对答案引擎优化有帮助吗？",
        answer:
          "有。提示词探索是一个起点：把提示词的响应和返回的引用对应回源页面，再规划可能的 SEO 后续工作。",
      },
      {
        question: "提示词探索支持哪些 AI 模型？",
        answer:
          "ChatGPT、Claude、Gemini 和 Perplexity。单模型运行或四个一起比较，需要引用来源时可以开网页搜索并选搜索国家。",
      },
      {
        question: "AI 回答每次运行都一样吗？",
        answer:
          "不一样。同一条提示词下次运行可能返回不同回答或不同来源。重要的提示词在下结论之前多跑几遍。",
      },
      {
        question: "提示词探索多少钱？",
        answer:
          "托管版 OpenSEO 上需要付费计划，每条新回答按模型用量消耗积分。答案保存七天，同一周内在同一项目里用相同设置问同一条提示词免费。",
      },
    ],
  },
} satisfies Record<string, FeaturePage>;

export const featureGroupsZh = [
  {
    label: "关键词工作流",
    description: "找到、组织并监控重要的关键词。",
    pages: [
      featurePagesZh.keywordResearch,
      featurePagesZh.savedKeywords,
      featurePagesZh.rankTracking,
    ],
  },
  {
    label: "域名研究",
    description: "看懂竞争对手、外链和技术健康度。",
    pages: [
      featurePagesZh.domainOverview,
      featurePagesZh.backlinks,
      featurePagesZh.siteAudit,
    ],
  },
  {
    label: "AI 可见度",
    description: "研究 AI 搜索提示词、引用和品牌可见度。",
    pages: [featurePagesZh.aiBrandVisibility, featurePagesZh.aiSearchPrompts],
  },
];

/** Feature page data for a locale. */
export function featurePagesFor(locale: SiteLocale) {
  return locale === "zh-cn" ? featurePagesZh : featurePages;
}

/** Feature group copy for a locale. */
export function featureGroupsFor(locale: SiteLocale) {
  return locale === "zh-cn" ? featureGroupsZh : featureGroups;
}
