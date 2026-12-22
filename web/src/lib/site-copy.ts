import type { SiteLocale } from "@/lib/site-i18n";

/**
 * Copy of the shared marketing chrome: header, footer, newsletter, and the
 * marketing layout. Page-level copy lives next to its page; this covers the
 * pieces every marketing page renders.
 */
const en = {
  pricing: "Pricing",
  features: "Features",
  docs: "Docs",
  agentSetup: "Agent setup",
  resources: "Resources",
  resourceItems: {
    mcp: { label: "MCP", description: "Connect OpenSEO to AI clients." },
    skills: { label: "Skills", description: "Focused OpenSEO workflows." },
    library: {
      label: "Strategy Library",
      description: "Practical SEO strategies grouped by topic.",
    },
    blog: { label: "Blog", description: "SEO articles and guides." },
    docs: {
      label: "Docs",
      description: "Setup, MCP, skills, and self-hosting guides.",
    },
  },
  aiAgents: "AI agents",
  openSeoMcp: {
    label: "OpenSEO MCP",
    description: "Connect Claude, Codex, and agents.",
  },
  searchConsoleMcp: {
    label: "Search Console MCP",
    description: "Search Console data for agents.",
  },
  viewAllFeatures: "View all features",
  signIn: "Sign in",
  tryOpenSeo: "Try OpenSEO",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavigation: "Main navigation",
  mobileNavigation: "Mobile navigation",
  socialMedia: "OpenSEO social media",
  githubStars: (stars: string) => `GitHub, ${stars} stars`,
  partOfBefore: "Part of ",
  partOfAfter: "",
  allFeatures: "All features",
  compare: "Compare",
  compareLinks: {
    vsDataForSeo: "OpenSEO vs DataForSEO",
    semrushAlternative: "Semrush alternative",
    semrushPricing: "Semrush pricing",
    ahrefsAlternative: "Ahrefs alternative",
    ahrefsPricing: "Ahrefs pricing",
    ahrefsFreeTrial: "Ahrefs free trial",
  },
  library: "Strategy Library",
  openSource: "Open Source",
  freeTools: "Free Tools",
  allFreeTools: "All free tools",
  company: "Company",
  about: "About",
  careers: "Careers",
  whyOpenSeo: "Why OpenSEO",
  support: "Support",
  roadmap: "Roadmap",
  privacy: "Privacy",
  terms: "Terms",
  backedByYc: "Backed by Y Combinator",
  stayInTheLoop: "Stay in the loop",
  loopDescription:
    "Product updates, new features, and the occasional behind-the-scenes.",
  emailLabel: "Email address",
  subscribe: "Subscribe",
  subscribed: "You're on the list.",
  somethingWentWrong: "Something went wrong",
};

const zhCn: typeof en = {
  pricing: "定价",
  features: "功能",
  docs: "文档",
  agentSetup: "Agent 配置",
  resources: "资源",
  resourceItems: {
    mcp: { label: "MCP", description: "将 OpenSEO 接入 AI 客户端。" },
    skills: { label: "技能", description: "OpenSEO 专项工作流。" },
    library: {
      label: "策略库",
      description: "按主题整理的实用 SEO 策略。",
    },
    blog: { label: "博客", description: "SEO 文章与指南。" },
    docs: {
      label: "文档",
      description: "安装、MCP、技能与自托管指南。",
    },
  },
  aiAgents: "AI 智能体",
  openSeoMcp: {
    label: "OpenSEO MCP",
    description: "连接 Claude、Codex 与各类智能体。",
  },
  searchConsoleMcp: {
    label: "Search Console MCP",
    description: "为智能体提供 Search Console 数据。",
  },
  viewAllFeatures: "查看全部功能",
  signIn: "登录",
  tryOpenSeo: "试用 OpenSEO",
  openMenu: "打开菜单",
  closeMenu: "关闭菜单",
  mainNavigation: "主导航",
  mobileNavigation: "移动端导航",
  socialMedia: "OpenSEO 社交媒体",
  githubStars: (stars) => `GitHub，${stars} stars`,
  partOfBefore: "",
  partOfAfter: " 旗下产品",
  allFeatures: "全部功能",
  compare: "对比",
  compareLinks: {
    vsDataForSeo: "OpenSEO vs DataForSEO",
    semrushAlternative: "Semrush 替代方案",
    semrushPricing: "Semrush 价格",
    ahrefsAlternative: "Ahrefs 替代方案",
    ahrefsPricing: "Ahrefs 价格",
    ahrefsFreeTrial: "Ahrefs 免费试用",
  },
  library: "策略库",
  openSource: "开源",
  freeTools: "免费工具",
  allFreeTools: "全部免费工具",
  company: "公司",
  about: "关于",
  careers: "招聘",
  whyOpenSeo: "为什么选择 OpenSEO",
  support: "支持",
  roadmap: "路线图",
  privacy: "隐私政策",
  terms: "服务条款",
  backedByYc: "获 Y Combinator 投资",
  stayInTheLoop: "获取产品动态",
  loopDescription: "产品更新、新功能，以及偶尔的幕后花絮。",
  emailLabel: "邮箱地址",
  subscribe: "订阅",
  subscribed: "订阅成功。",
  somethingWentWrong: "出错了，请稍后再试。",
};

export const chromeCopy: Record<SiteLocale, typeof en> = {
  en,
  "zh-cn": zhCn,
};

const featurePageEn = {
  tryCta: "Try OpenSEO",
  bottomCtaTitle: "Try OpenSEO",
  bottomCtaDescription:
    "The open source alternative to bloated, expensive, legacy SEO tools.",
  headings: {
    workflows: "What you can do",
    metrics: "Data you can act on",
    useCases: "Use cases",
    differentiators: "Why OpenSEO",
    related: "Related features",
    faq: "FAQ",
  },
  imageCaption: (eyebrow: string) => `${eyebrow} in an OpenSEO demo project.`,
  breadcrumbHome: "Home",
  breadcrumbFeatures: "Features",
};

const featurePageZhCn: typeof featurePageEn = {
  tryCta: "试用 OpenSEO",
  bottomCtaTitle: "试用 OpenSEO",
  bottomCtaDescription: "臃肿、昂贵的老牌 SEO 工具，开源替代。",
  headings: {
    workflows: "你能做什么",
    metrics: "可操作的数据",
    useCases: "使用场景",
    differentiators: "为什么选择 OpenSEO",
    related: "相关功能",
    faq: "常见问题",
  },
  imageCaption: (eyebrow) => `OpenSEO 演示项目中的${eyebrow}。`,
  breadcrumbHome: "首页",
  breadcrumbFeatures: "功能",
};

export const featurePageCopy: Record<SiteLocale, typeof featurePageEn> = {
  en: featurePageEn,
  "zh-cn": featurePageZhCn,
};

const notFoundEn = {
  title: "Page Not Found",
  body: "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.",
  backHome: "Back to Home",
};

const notFoundZhCn: typeof notFoundEn = {
  title: "页面不存在",
  body: "你要找的页面可能已被删除、改了名字，或者暂时无法访问。",
  backHome: "返回首页",
};

export const notFoundCopy: Record<SiteLocale, typeof notFoundEn> = {
  en: notFoundEn,
  "zh-cn": notFoundZhCn,
};
