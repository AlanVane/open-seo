import type { FreeToolSlug } from "@/lib/free-tools/tool-pages";

/**
 * Simplified Chinese copy for the free-tool pages, the /tools hub, and the
 * tool names used by the footer and hub cards. Mirrors the English literals in
 * the routes under src/routes/_marketing/*.tsx and tool-pages.ts; a copy edit
 * there needs a matching edit here.
 */

export type FreeToolPageCopy = {
  head: { title: string; description: string };
  heading: string;
  subhead: string;
  highlights: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  cta: { heading: string; body: string; featureLabel: string };
  /** Trailing paragraph under the tool; href stays with the route shell. */
  tail?: { before: string; linkLabel: string; after?: string };
};

export const freeToolsZh: Record<
  FreeToolSlug,
  { name: string; shortDescription: string }
> = {
  "backlink-checker": {
    name: "外链检查工具",
    shortDescription:
      "任意网站的外链画像：域名权重、引用域名和指向它的头部外链。",
  },
  "competitor-keyword-finder": {
    name: "竞品关键词查找器",
    shortDescription: "查竞品的头部自然关键词、搜索量、排名位置和排名页面。",
  },
  "keyword-generator": {
    name: "关键词生成器",
    shortDescription: "把一个主题变成带搜索量和难度估算的关键词点子。",
  },
  "website-traffic-checker": {
    name: "网站流量检查工具",
    shortDescription: "任意域名的预估自然流量、关键词数量、头部关键词和页面。",
  },
  "competitor-analysis": {
    name: "竞品分析",
    shortDescription: "竞品的头部关键词和页面，以及它有排名、你没有的关键词。",
  },
  "spam-score-checker": {
    name: "垃圾分检查工具",
    shortDescription: "域名的外链垃圾分，以及指向它的垃圾信号最强的外链。",
  },
  "da-pa-checker": {
    name: "DA PA 检查工具",
    shortDescription: "并排查看域名和单个页面的外链强度评分。",
  },
  "domain-age-checker": {
    name: "域名年龄检查工具",
    shortDescription: "查域名什么时候注册、什么时候到期、用哪家注册商。",
  },
  "serp-simulator": {
    name: "SERP 模拟器",
    shortDescription: "在桌面端和移动端搜索结果里预览你的标题和描述。",
  },
  "seo-report": {
    name: "SEO 报告",
    shortDescription:
      "一份书面报告：某个站点的客户在搜什么、该建哪些页面，发到你的邮箱。",
  },
};

const backlinkChecker: FreeToolPageCopy = {
  head: {
    title: "免费外链检查工具：查任意网站的外链",
    description:
      "查任意域名的外链：引用域名、头部外链、锚文本和 follow 状态。即时出结果，无需注册，不留邮箱。",
  },
  heading: "免费外链检查工具",
  subhead:
    "查任意网站的外链。输入域名，得到它的域名权重、引用域名，以及带锚文本和 follow 状态的头部外链。",
  highlights: [
    {
      title: "外链画像概览",
      description: "你查的域名的域名权重、外链总数、引用域名和失效外链。",
    },
    {
      title: "头部外链",
      description:
        "指向这个域名最强的链接，每个引用域名取一条，带锚文本和 follow 状态。",
    },
    {
      title: "看竞品的外链",
      description: "任何域名都能查，看谁链向竞品，他们的权重从哪来。",
    },
  ],
  faqs: [
    {
      question: "外链数据从哪来？",
      answer:
        "结果来自 DataForSEO 的链接索引，和 OpenSEO 站内外链研究用的是同一个数据源。索引持续刷新，所以计数可能和其他自建爬虫的工具略有出入。",
    },
    {
      question: "免费能看到多少外链？",
      answer:
        "免费检查展示域名的汇总指标和前 15 条外链，每个引用域名取一条，按域名强度排序。注册 OpenSEO 可以翻完整列表、看引用域名和锚文本、过滤垃圾外链，还能导出数据。",
    },
    {
      question: "能查竞品的外链吗？",
      answer:
        "能。输入你的域名、竞品的域名，或者你正在评估要不要建交的站点。外链数据是公开网络数据，不需要站点所有权验证。",
    },
    {
      question: "域名权重是什么？",
      answer:
        "域名权重是一个 0-100 的分数，衡量域名外链画像的强度，和其他工具的域名权威指标类似。分数越高，说明指向这个域名的链接越多、越强。",
    },
  ],
  cta: {
    heading: "探索更多外链",
    body: "在 OpenSEO 里浏览引用域名、查看锚文本、按条件过滤外链。先用免费试用额度开始。",
    featureLabel: "了解外链功能",
  },
};

const websiteTrafficChecker: FreeToolPageCopy = {
  head: {
    title: "免费网站流量检查工具：估算任意网站的自然流量",
    description:
      "估算任意网站的自然流量、关键词数量和流量价值，附头部关键词和页面。支持两个域名对比。无需注册，不留邮箱。",
  },
  heading: "免费网站流量检查工具",
  subhead:
    "估算任意网站从自然搜索拿到多少流量、哪些关键词带来流量、哪些页面接住流量。加第二个域名做对比。",
  highlights: [
    {
      title: "自然流量估算",
      description:
        "预估月自然访问量、域名有排名的关键词数量，以及这些流量买下来要花多少钱。",
    },
    {
      title: "头部关键词和页面",
      description:
        "带来最多流量的五个关键词和接住流量的五个页面，带搜索量、排名位置和排名网址。",
    },
    {
      title: "两个域名对比",
      description:
        "加第二个域名，对比流量和关键词数量，再看各自域名的头部关键词和页面。",
    },
  ],
  faqs: [
    {
      question: "这些流量数字有多准？",
      answer:
        "DataForSEO 从排名和搜索量估算自然流量。这些估算适合用来比较域名；它们不测量真实访问量。",
    },
    {
      question: "为什么和 Google Analytics 不一样？",
      answer:
        "Analytics 统计的是实际发生的访问，覆盖所有渠道。这里只估算一个国家的自然搜索访问，依据是排名数据。有出入是正常的。",
    },
    {
      question: "免费能拿到多少？",
      answer:
        "汇总指标，加上每个域名的前 5 个关键词和前 5 个页面，一次看一个国家。OpenSEO 里可以浏览更多关键词和页面、筛选结果，并把关键词保存进排名跟踪。",
    },
    {
      question: "数据从哪来？",
      answer:
        "DataForSEO 的 Labs 索引——和 OpenSEO 域名分析用的是同一个源。每个域名和国家的结果缓存 24 小时。",
    },
  ],
  cta: {
    heading: "探索更多关键词和页面",
    body: "在 OpenSEO 里浏览域名报告、保存值得关注的关键词、跟踪它们的排名。先用免费试用额度开始。",
    featureLabel: "了解域名分析功能",
  },
};

const competitorAnalysis: FreeToolPageCopy = {
  head: {
    title: "免费 SEO 竞品分析工具",
    description:
      "看竞品的头部自然关键词和页面，对比他们的流量和你的，找出他们有排名、你没有的关键词。无需注册，不留邮箱。",
  },
  heading: "免费 SEO 竞品分析工具",
  subhead:
    "查任意竞品的自然关键词和头部页面，对比他们的搜索流量和你的，找出他们有排名、你没有的关键词。",
  highlights: [
    {
      title: "他们的最佳关键词",
      description:
        "竞品有排名的前 20 个关键词，带搜索量、难度、排名位置和排名网址。",
    },
    {
      title: "他们的最佳页面",
      description: "预估自然流量最高的 10 个页面，看哪些内容带来访客。",
    },
    {
      title: "和你的差距",
      description:
        "加上你的域名，看两边预估流量的对比，以及他们有排名、你完全没有出现的关键词。",
    },
  ],
  faqs: [
    {
      question: "免费工具展示多少关键词？",
      answer:
        "竞品按预估流量排的前 20 个自然关键词、前 10 个页面，以及最多 20 个他们有排名、你没有的关键词。报告会说明索引里总共有多少关键词。",
    },
    {
      question: "必须输入自己的域名吗？",
      answer:
        "不必。不填也能拿到竞品的关键词和页面。填了你的域名，还会得到并排的流量对比和两家的关键词差距。",
    },
    {
      question: "数据从哪来？",
      answer:
        "DataForSEO 的 Labs 索引，和 OpenSEO 竞品研究用的是同一个源。流量数字是模型估算值，不是竞品的分析数据。",
    },
    {
      question: "该查哪个竞品？",
      answer:
        "选一个在你业务相关关键词上有排名的网站。它可能和你在销售里遇到的对手不一样。",
    },
  ],
  cta: {
    heading: "把差距变成计划",
    body: "在 OpenSEO 里浏览更多竞品关键词，保存相关的，加进排名跟踪。先用免费试用额度开始。",
    featureLabel: "了解域名分析功能",
  },
  // The library has no Chinese pages yet, so this link keeps its English target.
  tail: {
    before: "刚入门？",
    linkLabel: "竞品分析资料库",
    after: "讲了在拉取竞品关键词之前，怎么挑对竞品。",
  },
};

const competitorKeywordFinder: FreeToolPageCopy = {
  head: {
    title: "免费竞品关键词查找器",
    description:
      "查竞品在 Google 上有排名的关键词，带搜索量、排名位置和排名页面。输入域名即可开始。",
  },
  heading: "免费竞品关键词查找器",
  subhead:
    "查竞品在 Google 上有排名的关键词，带搜索量、排名位置和排名页面。输入域名即可开始。",
  highlights: [
    {
      title: "他们的头部关键词",
      description: "最多 20 个自然关键词，从预估带来最多 Google 流量的开始。",
    },
    {
      title: "搜索需求和难度",
      description: "选定方向前，先比较可得数据的预估月搜索量和难度。",
    },
    {
      title: "有排名的页面",
      description: "打开每个关键词的排名网址，看你要和什么内容竞争。",
    },
  ],
  faqs: [
    {
      question: "能查自己的网站吗？",
      answer: "能。输入你的域名或竞品的域名。不需要事先知道它的任何关键词。",
    },
    {
      question: "这和排名查询工具有什么不同？",
      answer:
        "排名查询查的是你已经知道的关键词的位置。这个工具发现一个域名有排名的关键词，帮你找到没想到的点子。",
    },
    {
      question: "数据从哪来？",
      answer:
        "结果来自 DataForSEO 为所选国家收录的 Google 关键词数据库。它是已知排名的一个样本，不是实时 Google 搜索，也不是完整列表。结果可能缓存 24 小时。",
    },
    {
      question: "能看他们的头部页面或对比两个网站吗？",
      answer:
        "用我们的竞品分析工具看头部页面，还可以选填你的域名做关键词对比。",
    },
    {
      question: "这是免费的吗？",
      answer:
        "是。不用注册就能拿到最多 20 个关键词。有用量限制。完整的 OpenSEO 工作区使用付费额度；有免费试用额度可以开始。",
    },
  ],
  cta: {
    heading: "选你的下一个内容主题",
    body: "在 OpenSEO 里继续研究，把关键词保存到你的项目。先用免费试用额度开始。",
    featureLabel: "探索域名分析",
  },
  tail: {
    before: "想要他们的头部页面，以及和你网站的对比？",
    linkLabel: "试试竞品分析 →",
  },
};

const keywordGenerator: FreeToolPageCopy = {
  head: {
    title: "免费关键词生成器",
    description:
      "从一个主题出发，找到人们在搜的关键词点子。比较目标国家的预估搜索量和难度。",
  },
  heading: "免费关键词生成器",
  subhead:
    "从一个主题出发，找到人们在搜的关键词点子。比较目标国家的预估搜索量和难度。",
  highlights: [
    {
      title: "从一个主题出点子",
      description: "一个短语，比如邮件营销或跑鞋，最多拿到 20 个关键词建议。",
    },
    {
      title: "月搜索量",
      description:
        "看所选国家的预估 Google 搜索量。搜索量用来比较需求，不用来预测访问量。",
    },
    {
      title: "难度估算",
      description:
        "把可得的 0-100 难度分当初步检查，选定关键词前再人工看一遍搜索结果。",
    },
  ],
  faqs: [
    {
      question: "这是用 AI 凭空造关键词吗？",
      answer:
        "不是。建议来自 DataForSEO 的 Google 关键词数据库，带可得的搜索量和难度指标。有些主题或国家可能返回很少或没有结果。",
    },
    {
      question: "起始主题怎么选？",
      answer:
        "用一个能描述你的产品、服务或受众问题的短语。结果太宽泛就换更具体的；没有结果就换更宽泛的。",
    },
    {
      question: "指标缺失是什么意思？",
      answer:
        "短横线表示数据商没有这个指标的值，不等于零搜索或零竞争。搜索量是估算值，相近的变体可能共用同一个估算。",
    },
    {
      question: "结果有多新？",
      answer:
        "工具用 DataForSEO 的关键词数据库，定期更新。结果可能缓存最多 24 小时；它们不是实时的搜索计数。",
    },
    {
      question: "这是免费的吗？",
      answer:
        "是。不用注册就能拿到最多 20 个关键词点子。有用量限制。完整的 OpenSEO 工作区使用付费额度。有免费试用额度可以开始。",
    },
  ],
  cta: {
    heading: "选你的下一个内容主题",
    body: "在 OpenSEO 里继续研究，把关键词保存到你的项目。先用免费试用额度开始。",
    featureLabel: "探索关键词研究",
  },
  tail: {
    before: "已经知道圈子里的一个竞品？",
    linkLabel: "查他们的排名关键词 →",
  },
};

const spamScoreChecker: FreeToolPageCopy = {
  head: {
    title: "免费外链垃圾分检查工具",
    description:
      "查一个域名的外链垃圾分，看指向它的垃圾信号最强的外链。无需注册，不留邮箱。",
  },
  heading: "免费外链垃圾分检查工具",
  subhead: "看一个域名的外链画像有多像垃圾，以及哪些引用域名把分数拉了上去。",
  highlights: [
    {
      title: "两个垃圾分",
      description:
        "一个打给指向域名的外链，一个打给域名本身。它们回答不同的问题，而且经常不一致。",
    },
    {
      title: "最严重的那批",
      description:
        "垃圾信号最强的 10 个引用域名，带来源页面、锚文本，以及链接是 follow 还是 nofollow。",
    },
    {
      title: "把分数放进上下文",
      description:
        "垃圾分和引用域名、域名权重一起看。分数高是去检查链接的理由，不是惩罚的证据。",
    },
  ],
  faqs: [
    {
      question: "垃圾分到底测什么？",
      answer:
        "DataForSEO 按 0 到 100 给外链画像打分，依据是索引里和低质量网站关联的信号——内容单薄或重复、链接网络、异常的出站链接模式。分数越高，这类信号越多。它不是 Google 惩罚分；Google 不发布这种数字。",
    },
    {
      question: "要把展示的链接放进拒绝列表吗？",
      answer:
        "通常不用。Google 自己会忽略大部分低质量链接，错误拒绝好链接反而有真实伤害。高分是去查看的理由，不是待办清单。",
    },
    {
      question: "免费检查展示多少条链接？",
      answer:
        "垃圾信号最强的 10 个引用域名，各取一条链接。OpenSEO 里可以按垃圾分过滤完整外链画像，看画像里有多大比例受影响。",
    },
    {
      question: "数据从哪来？",
      answer:
        "DataForSEO 的外链索引，每个域名缓存 24 小时。和 OpenSEO 做外链研究用的是同一份数据。",
    },
  ],
  cta: {
    heading: "查看更多外链画像",
    body: "在 OpenSEO 里按垃圾分、权重和 follow 状态过滤外链。先用免费试用额度开始。",
    featureLabel: "了解外链功能",
  },
};

const domainAgeChecker: FreeToolPageCopy = {
  head: {
    title: "免费域名年龄检查工具：注册时间和年龄",
    description:
      "查一个域名的注册时间、年龄、到期时间和注册商——一次最多 10 个域名。无需注册，不留邮箱。",
  },
  heading: "免费域名年龄检查工具",
  subhead:
    "看一个域名什么时候注册、多老了、什么时候到期、用哪家注册商。一次最多 10 个域名，数据直接来自注册局。",
  highlights: [
    {
      title: "按年和月算的年龄",
      description:
        "你贴进去的每个域名的注册时间、按年和月算的年龄、最近更新时间和到期时间。",
    },
    {
      title: "在册的注册商",
      description: "域名通过谁注册，注册局公开时才显示。",
    },
    {
      title: "一次十个",
      description: "评估一批建交候选域名或过期域名时有用，日期集中在一张表里。",
    },
  ],
  faqs: [
    {
      question: "域名年龄影响排名吗？",
      answer:
        "单看年龄，影响很小。Google 说过年龄不是排名因素。和年龄相关的是网站这些年积累的一切——链接、内容、品牌搜索——这些才重要。又老又空的域名，排名不如新而有用的。",
    },
    {
      question: "数据从哪来？",
      answer:
        "RDAP，取代 WHOIS 的注册局协议。查询直接打到持有域名的注册局，没有第三方数据源，也不用付费。",
    },
    {
      question: "为什么有的域名没有注册数据？",
      answer:
        "一些国家级顶级域名不发布 RDAP 记录，一些注册局隐藏日期。工具会如实标注那一行，而不是猜一个；列表里其他域名照常返回。",
    },
    {
      question: "年龄和网站上线时间是一回事吗？",
      answer:
        "不是。它是域名第一次注册的时间。域名可以停放着好几年，也可能转手后换新内容重来。下结论前先看它现在有什么排名。",
    },
  ],
  cta: {
    heading: "查这个域名的排名和外链",
    body: "在 OpenSEO 里查这个域名的排名关键词和外链。先用免费试用额度开始。",
    featureLabel: "了解域名分析功能",
  },
};

const serpSimulator: FreeToolPageCopy = {
  head: {
    title: "免费 SERP 模拟器：预览你的 Google 标题和 Meta 描述",
    description:
      "在桌面端和移动端搜索结果里预览你的标题和 meta 描述，带像素测量和近似截断。无需注册，不留邮箱。",
  },
  heading: "免费 SERP 模拟器",
  subhead:
    "在桌面端和移动端预览你的 Google 标题和 meta 描述。发布前检查长度和措辞。",
  highlights: [
    {
      title: "测量标题宽度",
      description: "看你的标题在预览字体里的宽度，旁边就是字符数。",
    },
    {
      title: "桌面端和移动端",
      description: "在桌面和移动预览之间切换，检查文字的折行。",
    },
    {
      title: "什么都不离开页面",
      description: "你的标题和描述只留在浏览器里。不需要账号。",
    },
  ],
  faqs: [
    {
      question: "标题标签多长合适？",
      answer:
        "把主要话题放在开头附近。这个预览用 600 像素的桌面标题和两行移动标题做参考。字母宽度不一，所以单看字符数判断不了标题放不放得下。",
    },
    {
      question: "Meta 描述多长合适？",
      answer:
        "最有用的信息放前面。这个预览允许桌面两行、移动三行，包括可选的日期。实际摘要随搜索词和屏幕尺寸变化。",
    },
    {
      question: "这能保证 Google 会这么显示吗？",
      answer:
        "不能。Google 会经常改写标题和描述，尤其是它们和搜索词不匹配的时候。这是近似效果；Google 可能选不同的文字、字体或布局。",
    },
    {
      question: "这个工具会把我的文字发到别处吗？",
      answer: "不会。你的标题、描述和 URL 只留在浏览器里。预览随输入即时更新。",
    },
  ],
  cta: {
    heading: "找出所有需要改的页面",
    body: "用 OpenSEO 站点审计找出缺失、重复和过长的标题和描述。先用免费试用额度开始。",
    featureLabel: "了解站点审计功能",
  },
};

const seoReport: FreeToolPageCopy = {
  head: {
    title: "免费 SEO 报告：你的网站的关键词和页面",
    description:
      "输入你的网站，收到一份书面 SEO 报告：你的客户是谁、他们搜什么关键词、谁有排名、该建哪些页面。",
  },
  heading: "免费 SEO 报告",
  subhead:
    "输入你的网站，我们会把一份书面报告发到你的邮箱：你的客户搜什么关键词、谁有排名、该建哪些页面。",
  highlights: [
    {
      title: "你客户的搜索",
      description:
        "你的客户输入的关键词，经过测量并分成若干组，每组带月搜索量和难度。",
    },
    {
      title: "今天谁有排名",
      description:
        "每组关键词在 Google 第一页的网站，以及你的网站排在哪——如果它有排名的话。",
    },
    {
      title: "该建的页面",
      description:
        "三到五个要新建或重写的页面，按价值排序，附第一页偏好的内容形式。",
    },
  ],
  faqs: [
    {
      question: "报告里有什么？",
      answer:
        "你的客户是谁，他们搜索时想完成什么。他们输入的关键词，按单个页面能覆盖的方式分组，每组带月搜索量和难度。每组关键词谁占着 Google 第一页，你的网站排在哪。然后是三到五个要新建或重写的页面，最好的排前面。",
    },
    {
      question: "要等多久？",
      answer:
        "大约五分钟。同一时间只写少量报告，忙的时候你的报告会排队，当天晚些送到。",
    },
    {
      question: "数据从哪来？",
      answer:
        "搜索量、关键词难度和 Google 结果来自 DataForSEO，和 OpenSEO 用的是同一个源。选择目标国家/地区即可查看当地人们在搜什么；表单会显示关键词使用的语言。每个数字都是估算。",
    },
    {
      question: "谁写的？",
      answer:
        "一个 AI 模型写的，依据是你网站的公开页面和搜索数据。发出之前没有人读过，所以请对照你对自己客户的了解核实它的结论。",
    },
    {
      question: "能要几份报告？",
      answer:
        "每个邮箱地址一天一份。如果同一网站和同一国家/地区在过去 30 天内已经生成过报告，我们会把那份报告的链接发给你。",
    },
    {
      question: "能让我的网站不参与吗？",
      answer:
        "能。报告抓取器以 openseo-reports 的名义遵守 robots.txt，你也可以发邮件到 support@openseo.so 停止关于你网站的报告。",
    },
  ],
  cta: {
    heading: "照着报告行动",
    body: "在 OpenSEO 里跟踪报告关键词的排名，继续研究更多。先用免费试用额度开始。",
    featureLabel: "了解关键词研究功能",
  },
};

const daPaChecker: FreeToolPageCopy = {
  head: {
    title: "免费 DA PA 检查工具：域名权重和页面权重",
    description: "按 0–100 分检查域名和单个页面的外链强度。无需注册。",
  },
  heading: "DA PA 检查工具",
  subhead: "查看域名权重和页面权重——两项衡量外链强度的 0–100 分指标。",
  highlights: [
    {
      title: "域名权重",
      description: "看这个网站外链画像在其页面上的整体强度。",
    },
    {
      title: "页面权重",
      description:
        "检查指向单个 URL 的链接强度。新文章即使在知名网站上分数也可能不高。",
    },
    {
      title: "检查的确切地址",
      description: "连结尾斜杠都可能改变页面分数。",
    },
  ],
  faqs: [
    {
      question: "这和 Moz 的 DA 和 PA 一样吗？",
      answer:
        "不一样。Moz 用自家链接索引计算 Domain Authority（DA）和 Page Authority（PA）。这个工具用的是 DataForSEO 的 Domain Rank 和 Page Rank。",
    },
    {
      question: "域名或页面分数多少算好？",
      answer: "用和你目标关键词排名相近的网站或页面做参照。",
    },
    {
      question: "页面权重为 0 是不是没有数据？",
      answer:
        "不是。0 是最低的页面权重。缺少分数会显示“暂无数据”。请检查重定向后的最终 URL，包括 www 和结尾斜杠。",
    },
    {
      question: "工具会把哪些地址发给 DataForSEO？",
      answer:
        "我们会发送域名和页面 URL，包括查询参数。如果只输入域名或子域名，例如 blog.example.com，我们会用它的 HTTPS 首页。如果 www 是子域名，我们只在页面 URL 中保留它。",
    },
  ],
  cta: {
    heading: "看看哪些页面在吸引外链",
    body: "查看每个页面的引用域名和锚文本。",
    featureLabel: "了解外链功能",
  },
};

export const freeToolPagesZh: Record<FreeToolSlug, FreeToolPageCopy> = {
  "backlink-checker": backlinkChecker,
  "website-traffic-checker": websiteTrafficChecker,
  "competitor-analysis": competitorAnalysis,
  "competitor-keyword-finder": competitorKeywordFinder,
  "keyword-generator": keywordGenerator,
  "spam-score-checker": spamScoreChecker,
  "da-pa-checker": daPaChecker,
  "domain-age-checker": domainAgeChecker,
  "serp-simulator": serpSimulator,
  "seo-report": seoReport,
};

/** Copy for the /tools hub page. */
export const toolsHubZh = {
  head: {
    title: "免费 SEO 工具",
    description:
      "用 OpenSEO 的免费 SEO 工具查竞品关键词、生成关键词点子，检查外链、流量、垃圾分和域名年龄。无需注册。",
  },
  eyebrow: "免费工具",
  heading: "免费 SEO 工具",
  subhead:
    "查外链、排名、流量和域名信息，或者预览一条搜索结果。这些工具不用账号就能用。",
  gscHeading: "接上你的 Search Console 数据",
  gscDescription:
    "把 Claude、Codex 或任何 MCP 客户端指向你自己的 Search Console 数据。连接你的 Google 账号即可开始；不需要 Google Cloud 项目。",
  whyHeading: "为什么这些工具免费",
  whyBody:
    "这些工具让你不用账号就能先看清一个网站。数据查询有用量限制，为了保持免费。要做更深入的研究，OpenSEO 把关键词研究、排名跟踪、外链和站点审计放进一个工作区，有试用额度可以开始。",
  tryCta: "试试 OpenSEO",
  seeAllFeatures: "查看全部功能",
  breadcrumbHome: "首页",
  breadcrumbTools: "免费工具",
};
