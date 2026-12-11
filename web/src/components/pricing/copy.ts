import type { SiteLocale } from "@/lib/site-i18n";

/** Copy of the pricing page. Page-level copy lives next to its page. */
const en = {
  seo: {
    title: "OpenSEO Pricing: Plans from $10 a Month",
    description:
      "Plans from $10/mo, each with usage included every month. Pro and Max include 20% more usage than you pay for. Estimate what your month would cost.",
  },
  eyebrow: "Pricing",
  heroTitle: "Starts at $10/month",
  heroSubtitle: "Other SEO tools are too expensive. OpenSEO grows with you.",
  billingGroup: "Billing period",
  monthly: "Monthly",
  yearly: "Yearly (2 months free)",
  plansAria: "Plans",
  rankCheckLabels: {
    0: "Manual",
    1: "Weekly",
    7: "Daily",
  } as Record<number, string>,
  payAsYouGo: "Pay as you go for extra usage",
  plans: {
    base: {
      audience: "For your own website.",
      signUpNote: "Try for free" as string | undefined,
      features: [
        "Keyword research, backlinks, rank tracking, and site audits",
        "AI visibility, prompt research, and tracking",
        "Works inside Claude, Cursor, and ChatGPT",
        "Free Google Search Console data",
        "Unlimited projects, and no per-seat fee for teammates",
        "Pay as you go for extra usage",
      ],
    },
    pro: {
      audience: "For freelancers and growing teams.",
      signUpNote: undefined as string | undefined,
      features: [
        "Everything in Base",
        "20% more usage than you pay for",
        "Priority email support",
        "Pay as you go for extra usage",
      ],
    },
    max: {
      audience: "For teams running SEO at scale.",
      signUpNote: undefined as string | undefined,
      features: [
        "Everything in Pro",
        "20% more usage than you pay for",
        "Dedicated Slack Connect channel",
        "AI enablement: hands-on help setting up agents and workflows for your team",
        "Pay as you go for extra usage",
      ],
    },
  },
  howUsage: {
    title: "How usage-based pricing works",
    markup: (percent: string) =>
      `Every plan includes a monthly amount of usage. Usage pays for new SEO data you look up: keyword research, backlinks, rank checks, site audits, and AI visibility checks. Each action costs what the data costs us plus a flat ${percent}%, rounded up to the nearest tenth of a cent, so a keyword search is about $0.05 and a rank check is up to 1.5 cents per keyword.`,
    neverExpires:
      "Your projects, saved results, exports, and Google Search Console data never use any. When you need more than your plan includes, buy extra usage or turn on auto-reload up to a monthly limit you set. Extra usage never expires.",
  },
  estimator: {
    title: "Estimate your monthly usage",
    personaGroup: "Choose a starting point",
    personas: {
      business: "My own business",
      freelancer: "Freelancer / agency",
    },
    sliders: {
      keywordRuns: {
        label: "Keyword searches / month",
        hint: "About $0.05 per search at typical result limits.",
      },
      backlinks: {
        label: "Backlink checks / month",
        hint: "About $0.08 for a domain overview with one year of history.",
      },
      aiPromptChecks: {
        label: "AI prompt checks / month",
        hint: "One prompt on one AI platform. About $0.002 per check.",
      },
      localSerps: {
        label: "Local SERP checks / month",
        hint: "Google Maps or Local Finder via MCP, about $0.005 per check.",
      },
      sites: { label: "Websites" },
      keywordsPerSite: { label: "Keywords tracked per site" },
      rankFrequency: { label: "Rank tracking frequency" },
    },
  },
  estimate: {
    title: "Your estimated bill",
    perMonth: "/mo",
    includedNote: (usage: string) =>
      `${usage} of estimated usage fits inside the $10 already included.`,
    topUpNote: (topUp: string) =>
      `$10 plan + ~${topUp} of extra usage. Extra usage never expires.`,
    whereItGoes: "Where it goes",
    labels: {
      keywords: "Keyword research",
      backlinks: "Backlink checks",
      ai: "AI prompt tracking",
      localSerp: "Local SERP checks",
      rank: "Rank tracking",
    },
    details: {
      searches: (n: string) => `${n} searches this month`,
      checks: (n: string) => `${n} checks this month`,
    },
    upTo: "Up to ",
  },
  comparison: {
    before: "For comparison: ",
    linkText: "Ahrefs Lite",
    middle: " is ",
    priceWithUnit: (price: string) => `${price}/mo`,
    end: ".",
  },
  faqTitle: "FAQ",
  faq: [
    {
      q: "Is there a free trial?",
      a: "Yes. The free trial includes $0.50 of credits so you can test OpenSEO before subscribing. You don't need a credit card to start.",
    },
    {
      q: "What if I use all my credits for the month?",
      a: "Buy top-up credits at any time, or turn on auto-reload so OpenSEO buys them for you when you run low, up to a monthly limit you set.",
    },
    {
      q: "What features use credits?",
      a: "Keyword research, backlinks, competitor data, site audits, rank tracking, and AI visibility research and tracking use credits. Your projects, settings, and any data already fetched don't cost credits.",
    },
    {
      q: "Do unused credits roll over?",
      a: "Top-up credits roll over indefinitely. The Usage Credits included with your plan reset each billing cycle.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel from your billing portal at any time. Your access continues through the end of the current billing period.",
    },
    {
      q: "Do I need a subscription or just usage credits?",
      a: "You can try OpenSEO on the $0.50 of free trial credits. To keep going after that, or to use rank checks and Prompt Research, you need an active subscription. Top-up Usage Credits roll over and don't expire, but you can only buy them on a paid plan.",
    },
  ],
  planCard: {
    getStarted: "Get started",
    includes: (usd: string) => `Includes ${usd} of usage every month`,
    perMo: "/mo",
    perYr: "/yr",
    includedSr: "Included:",
    questionsFirst: "Questions first? ",
    bookACall: "Book a call",
  },
};

const zhCn: typeof en = {
  seo: {
    title: "OpenSEO 定价：每月 $10 起",
    description:
      "方案每月 $10 起，每个套餐均含每月用量。Pro 和 Max 比你付的价格多 20% 用量。估算你的每月花费。",
  },
  eyebrow: "定价",
  heroTitle: "$10/月起",
  heroSubtitle: "其他 SEO 工具太贵。OpenSEO 随你一起成长。",
  billingGroup: "计费周期",
  monthly: "按月",
  yearly: "按年（免费 2 个月）",
  plansAria: "套餐",
  rankCheckLabels: {
    0: "手动",
    1: "每周",
    7: "每天",
  },
  payAsYouGo: "额外用量按量付费",
  plans: {
    base: {
      audience: "适合你自己的网站。",
      signUpNote: "免费试用",
      features: [
        "关键词研究、外链、排名跟踪和站点审计",
        "AI 可见度、提示词研究与跟踪",
        "可在 Claude、Cursor 和 ChatGPT 中使用",
        "免费使用 Google Search Console 数据",
        "项目数量不限，团队成员不按席位收费",
        "额外用量按量付费",
      ],
    },
    pro: {
      audience: "适合自由职业者和成长型团队。",
      signUpNote: undefined,
      features: [
        "包含 Base 全部功能",
        "用量比你支付的多 20%",
        "优先邮件支持",
        "额外用量按量付费",
      ],
    },
    max: {
      audience: "适合大规模运营 SEO 的团队。",
      signUpNote: undefined,
      features: [
        "包含 Pro 全部功能",
        "用量比你支付的多 20%",
        "专属 Slack Connect 频道",
        "AI 落地支持：为你的团队提供智能体与工作流的实操配置帮助",
        "额外用量按量付费",
      ],
    },
  },
  howUsage: {
    title: "按用量计价是如何工作的",
    markup: (percent: string) =>
      `每个套餐都包含每月用量。用量用于支付你查询的新 SEO 数据：关键词研究、外链、排名检查、站点审计和 AI 可见度检查。每次操作的成本是数据成本加固定的 ${percent}%，向上取整到 0.1 美分，因此一次关键词搜索约 $0.05，一次排名检查每个关键词最多 1.5 美分。`,
    neverExpires:
      "你的项目、已保存的结果、导出和 Google Search Console 数据不消耗任何用量。当用量超出套餐包含的部分时，可以购买额外用量，或开启自动充值（按你设定的每月上限）。额外用量永不过期。",
  },
  estimator: {
    title: "估算你的每月用量",
    personaGroup: "选择起点",
    personas: {
      business: "自己的业务",
      freelancer: "自由职业者 / 代理机构",
    },
    sliders: {
      keywordRuns: {
        label: "每月关键词搜索次数",
        hint: "在常见结果数上限下，每次搜索约 $0.05。",
      },
      backlinks: {
        label: "每月外链检查次数",
        hint: "查询一个域名概况（含一年历史）约 $0.08。",
      },
      aiPromptChecks: {
        label: "每月 AI 提示词检查次数",
        hint: "一个提示词在一个 AI 平台上的检查。每次约 $0.002。",
      },
      localSerps: {
        label: "每月本地 SERP 检查次数",
        hint: "通过 MCP 查询 Google Maps 或 Local Finder，每次约 $0.005。",
      },
      sites: { label: "网站数量" },
      keywordsPerSite: { label: "每个网站跟踪的关键词数" },
      rankFrequency: { label: "排名检查频率" },
    },
  },
  estimate: {
    title: "你的预估账单",
    perMonth: "/月",
    includedNote: (usage: string) =>
      `预估用量 ${usage} 已包含在自带的 $10 中。`,
    topUpNote: (topUp: string) =>
      `$10 套餐 + 约 ${topUp} 的额外用量。额外用量永不过期。`,
    whereItGoes: "费用去向",
    labels: {
      keywords: "关键词研究",
      backlinks: "外链检查",
      ai: "AI 提示词跟踪",
      localSerp: "本地 SERP 检查",
      rank: "排名跟踪",
    },
    details: {
      searches: (n: string) => `本月 ${n} 次搜索`,
      checks: (n: string) => `本月 ${n} 次检查`,
    },
    upTo: "最多 ",
  },
  comparison: {
    before: "作为对比：",
    linkText: "Ahrefs Lite",
    middle: " 每月 ",
    priceWithUnit: (price: string) => price,
    end: "。",
  },
  faqTitle: "常见问题",
  faq: [
    {
      q: "有免费试用吗？",
      a: "有。免费试用包含 $0.50 试用额度，订阅前可以先试用 OpenSEO。开始使用不需要信用卡。",
    },
    {
      q: "当月额度用完了怎么办？",
      a: "随时购买加购额度，或者开启自动充值，由 OpenSEO 在额度不足时按你设定的每月上限自动购买。",
    },
    {
      q: "哪些功能消耗额度？",
      a: "关键词研究、外链、竞品数据、站点审计、排名跟踪，以及 AI 可见度研究和跟踪会消耗额度。你的项目、设置和已获取的数据不消耗额度。",
    },
    {
      q: "未用完的额度会结转吗？",
      a: "加购额度可以无限期结转。套餐自带的用量额度每个计费周期重置。",
    },
    {
      q: "可以随时取消吗？",
      a: "可以。随时在账单门户取消。使用权会保留到当前计费周期结束。",
    },
    {
      q: "需要订阅还是只买用量额度？",
      a: "可以先用 $0.50 免费试用额度体验 OpenSEO。试用之后继续使用，或使用排名检查和 Prompt Research，需要有效订阅。加购的用量额度可以结转、永不过期，但只能在付费套餐下购买。",
    },
  ],
  planCard: {
    getStarted: "开始使用",
    includes: (usd: string) => `每月含 ${usd} 用量`,
    perMo: "/月",
    perYr: "/年",
    includedSr: "包含：",
    questionsFirst: "想先聊聊？",
    bookACall: "预约通话",
  },
};

export const pricingCopy: Record<SiteLocale, typeof en> = {
  en,
  "zh-cn": zhCn,
};
