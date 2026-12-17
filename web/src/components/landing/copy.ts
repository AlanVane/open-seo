import type { SiteLocale } from "@/lib/site-i18n";

/** Copy of the marketing landing page. */
const en = {
  seo: {
    title: "OpenSEO - Open Source SEO Platform",
    description:
      "OpenSEO is the open source alternative to Ahrefs and Semrush. Keyword research, backlinks, rank tracking, and site audits, billed by usage instead of a $100-plus monthly subscription. Self-host the software for free, or connect it to your AI agents over MCP.",
    imageAlt: "OpenSEO keyword research dashboard preview",
  },
  hero: {
    phLaurelAria: "Number 1 Product of the Day on Product Hunt",
    titleLead: "Grow your business",
    titleRest: " with SEO",
    subtitle:
      "Connect your favorite AI agent in 2 minutes. OpenSEO gives the data, tools and integrations you need to grow your business's organic traffic.",
    ctaLabel: "Start enjoying SEO",
    ctaNote: "No credit card required",
  },
  demoVideo: {
    videoAria:
      "OpenSEO product demo: keyword research, AI visibility, backlinks, site audit, and an agent report",
    playAria: "Play the OpenSEO demo video",
  },
  testimonialsTitle: "Trusted by 8,000+ entrepreneurs",
  product: {
    title: "SEO data for the work ahead",
    subtitle:
      "Keyword research, competitor analysis, backlinks, rank tracking, technical audits, and AI-search visibility, all on real DataForSEO data and connected to each other.",
    allFeatures: "All features",
  },
  featureCards: {
    keywordResearch: "Find ideas, demand, difficulty, intent, and live SERPs.",
    domainOverview: "Estimate organic traffic and ranking keywords.",
    backlinks: "Inspect backlinks, referring domains, and link quality.",
    rankTracking: "Track keyword positions over time.",
    siteAudit: "Crawl pages and surface technical issues.",
    aiBrandVisibility: "Review AI mentions, citations, and prompts.",
    aiSearchPrompts: "Compare prompts across supported AI models.",
    savedKeywords: "Organize ideas for content and tracking.",
  },
  mcp: {
    title: "Get superpowers with the MCP",
    skills: {
      seoCoach: "Learn how to start with SEO.",
      seoAudit: "What 1-2 things will drive more traffic?",
      keywordResearch: "Find topics worth writing about.",
      competitorAnalysis: "Understand your competitor's strategy.",
    },
    copyButton: "Copy setup prompt",
    toastCopied: "Copied! Paste it into your agent to get started.",
    toastError: "Couldn't copy. Use the setup guide instead.",
    setupGuide: "Setup guide",
    terminalPrompt: "find and cluster keywords for",
    terminalSaved: "Saved 3 keywords to your workspace.",
    terminalView: "View data in app: ",
  },
  beyond: {
    title: "Beyond data",
    subtitleBefore:
      "An SEO tool is nothing without quality data. That's why OpenSEO uses ",
    subtitleAfter: ". But we also do much more.",
    cards: {
      integrations: {
        title: "Integrations: GSC + more",
        body: "Connect Google Search Console and more so your agent sees what is actually happening on your site.",
        gsc: "Google Search Console",
        ga4: "Google Analytics 4",
      },
      projectContext: {
        title: "Project Context",
        body: "As you use the OpenSEO skills, your agent saves what it learns about your business and how you like to write. No repeating yourself every session.",
        savedContext: "Saved context",
      },
      agentReports: {
        title: "Agent reports",
        body: "Reading agents output is annoying. Every piece of research your agent does is saved as a beautiful, easy to read report.",
        reportName: "Agent report",
        linkLabel: "See an example report",
      },
    },
  },
  openSource: {
    title: "100% open source",
    subtitle:
      "People should have the option to self-host and customize their tools. If you ever hear someone talking about building their own tool from scratch, tell them to build on top of OpenSEO.",
    starGithub: "Star on GitHub",
    alternativeLink: "The open source alternative to Semrush and Ahrefs",
  },
  footer: {
    stayInLoop: "Stay in the loop",
    stayInLoopBody:
      "Product updates, new features, and the occasional behind-the-scenes.",
  },
};

const zhCn: typeof en = {
  seo: {
    title: "OpenSEO - 开源 SEO 平台",
    description:
      "OpenSEO 是 Ahrefs 和 Semrush 的开源替代。关键词研究、外链、排名跟踪和站点审计，按用量计费，而不是每月 $100 以上的订阅。免费自托管，或通过 MCP 接入你的 AI 智能体。",
    imageAlt: "OpenSEO 关键词研究仪表盘预览",
  },
  hero: {
    phLaurelAria: "Product Hunt 每日第一名产品",
    titleLead: "用 SEO",
    titleRest: "发展你的业务",
    subtitle:
      "2 分钟接好你常用的 AI 智能体。OpenSEO 提供发展自然流量所需的数据、工具和集成。",
    ctaLabel: "开始体验 SEO",
    ctaNote: "无需信用卡",
  },
  demoVideo: {
    videoAria:
      "OpenSEO 产品演示：关键词研究、AI 可见度、外链、站点审计和智能体报告",
    playAria: "播放 OpenSEO 产品演示视频",
  },
  testimonialsTitle: "8,000+ 创业者的选择",
  product: {
    title: "为接下来的工作准备 SEO 数据",
    subtitle:
      "关键词研究、竞品分析、外链、排名跟踪、技术审计和 AI 搜索可见度，全部基于真实的 DataForSEO 数据，且相互打通。",
    allFeatures: "全部功能",
  },
  featureCards: {
    keywordResearch: "发现点子、搜索需求、难度、意图和实时 SERP。",
    domainOverview: "估算自然流量和排名关键词。",
    backlinks: "查看外链、引用域名和链接质量。",
    rankTracking: "长期跟踪关键词排名。",
    siteAudit: "抓取页面，发现技术问题。",
    aiBrandVisibility: "查看 AI 提及、引用和提示词。",
    aiSearchPrompts: "比较各 AI 平台的提示词表现。",
    savedKeywords: "整理内容创作和跟踪的点子。",
  },
  mcp: {
    title: "用 MCP 获得超能力",
    skills: {
      seoCoach: "学习如何上手 SEO。",
      seoAudit: "哪一两件事能带来更多流量？",
      keywordResearch: "找到值得写的主题。",
      competitorAnalysis: "理解竞争对手的策略。",
    },
    copyButton: "复制安装提示词",
    toastCopied: "已复制！粘贴到你的智能体即可开始。",
    toastError: "复制失败，请改用安装指南。",
    setupGuide: "安装指南",
    terminalPrompt: "查找并聚类关键词：",
    terminalSaved: "已将 3 个关键词保存到你的工作区。",
    terminalView: "在应用中查看数据：",
  },
  beyond: {
    title: "不止数据",
    subtitleBefore: "SEO 工具离开高质量数据什么都不是。所以 OpenSEO 使用 ",
    subtitleAfter: "。但我们做的远不止这些。",
    cards: {
      integrations: {
        title: "集成：GSC 及更多",
        body: "接入 Google Search Console 等数据源，让你的智能体看到网站上实际发生的事。",
        gsc: "Google Search Console",
        ga4: "Google Analytics 4",
      },
      projectContext: {
        title: "项目上下文",
        body: "使用 OpenSEO 技能时，你的智能体会记下它了解到的你的业务和写作偏好，不必每次会话重新介绍。",
        savedContext: "已保存的上下文",
      },
      agentReports: {
        title: "智能体报告",
        body: "读智能体的输出很累。智能体做的每项研究都会保存成一份美观易读的报告。",
        reportName: "智能体报告",
        linkLabel: "查看示例报告",
      },
    },
  },
  openSource: {
    title: "100% 开源",
    subtitle:
      "人们应该可以选择自托管和定制自己的工具。如果听到有人说要从零开始造一个工具，告诉他们：在 OpenSEO 之上构建。",
    starGithub: "在 GitHub 上点星",
    alternativeLink: "Semrush 和 Ahrefs 的开源替代",
  },
  footer: {
    stayInLoop: "获取最新动态",
    stayInLoopBody: "产品更新、新功能，以及偶尔的幕后故事。",
  },
};

export const landingCopy: Record<SiteLocale, typeof en> = {
  en,
  "zh-cn": zhCn,
};

export type LandingCopy = typeof en;
