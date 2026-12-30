import type { SiteLocale } from "@/lib/site-i18n";

/**
 * Bilingual UI copy for the free tools: the shared frame/form/table chrome and
 * the strings inside each tool component. Page-level copy (hero, highlights,
 * FAQs) lives in tool-pages.zh-cn.ts; the English page copy stays in each route.
 *
 * English values mirror the literals in the components, so a copy edit must
 * update both places. The zh values follow the same claims and caveats as the
 * English text.
 */

const frameEn = {
  badge: "Free tool",
  whatYouGet: "What you get",
  faq: "FAQ",
  tryOpenSeo: "Try OpenSEO",
  moreFreeTools: "More free tools",
  allFreeTools: "All free SEO tools",
};

const frameZh: typeof frameEn = {
  badge: "免费工具",
  whatYouGet: "你能得到什么",
  faq: "常见问题",
  tryOpenSeo: "试试 OpenSEO",
  moreFreeTools: "更多免费工具",
  allFreeTools: "全部免费 SEO 工具",
};

export const toolFrameCopy: Record<SiteLocale, typeof frameEn> = {
  en: frameEn,
  "zh-cn": frameZh,
};

const formEn = {
  checking: "Checking…",
  verifying: "Verifying…",
  freeNoSignup: "Free · No signup",
  verifyPrompt: "Verifying your browser. Complete the check above if prompted.",
  verifyError:
    "Verification could not complete. Check your connection and try again.",
  retryVerification: "Retry verification",
  /** Whole sentence so the word order can follow each language. */
  cacheNotice: (duration: string) =>
    `Results may be cached for up to ${duration}.`,
};

const formZh: typeof formEn = {
  checking: "查询中…",
  verifying: "验证中…",
  freeNoSignup: "免费 · 无需注册",
  verifyPrompt: "正在验证你的浏览器。如果上方出现人机验证，请先完成它。",
  verifyError: "验证没有完成。请检查网络连接后重试。",
  retryVerification: "重新验证",
  cacheNotice: (duration: string) => `结果可能缓存最多 ${duration}。`,
};

export const toolFormCopy: Record<SiteLocale, typeof formEn> = {
  en: formEn,
  "zh-cn": formZh,
};

const tableEn = {
  scrollSideways: "Scroll sideways to see all columns.",
};

const tableZh: typeof tableEn = {
  scrollSideways: "左右滑动查看全部列。",
};

export const toolTableCopy: Record<SiteLocale, typeof tableEn> = {
  en: tableEn,
  "zh-cn": tableZh,
};

const keywordTableEn = {
  keyword: "Keyword",
  volume: "Volume",
  difficulty: "Difficulty",
  position: "Position",
  traffic: "Traffic",
  rankingUrl: "Ranking URL",
  empty: "No ranking keywords found in the available data for this country.",
  labelOnlyCompetitor: "Competitor-only keywords",
  labelCompetitorTop: "Competitor top keywords",
};

const keywordTableZh: typeof keywordTableEn = {
  keyword: "关键词",
  volume: "搜索量",
  difficulty: "难度",
  position: "排名位置",
  traffic: "流量",
  rankingUrl: "排名网址",
  empty: "现有数据里没有这个国家的排名关键词。",
  labelOnlyCompetitor: "竞品独有关键词",
  labelCompetitorTop: "竞品头部关键词",
};

export const keywordTableCopy: Record<SiteLocale, typeof keywordTableEn> = {
  en: keywordTableEn,
  "zh-cn": keywordTableZh,
};

const upsellEn = {
  defaultCta: "Explore more in OpenSEO",
};

const upsellZh: typeof upsellEn = {
  defaultCta: "在 OpenSEO 里探索更多",
};

export const upsellCopy: Record<SiteLocale, typeof upsellEn> = {
  en: upsellEn,
  "zh-cn": upsellZh,
};

const infoTipEn = {
  moreInformation: "More information",
};

const infoTipZh: typeof infoTipEn = {
  moreInformation: "更多信息",
};

export const infoTipCopy: Record<SiteLocale, typeof infoTipEn> = {
  en: infoTipEn,
  "zh-cn": infoTipZh,
};

/**
 * Strings inside the KeywordDiscoveryTool, shared by the keyword generator and
 * the competitor keyword finder.
 */
const keywordDiscoveryEn = {
  labelCompetitor: "Competitor domain",
  labelTopic: "Topic or keyword",
  placeholderTopic: "e.g. email marketing",
  labelCountry: "Country",
  idleCompetitor: "Find competitor keywords",
  idleTopic: "Find keywords",
  loading: "Finding keywords…",
  resultsAria: "Keyword results",
  topKeywordsFor: (target: string) => `Top keywords for ${target}`,
  ideasFor: (keyword: string) => `Keyword results for ${keyword}`,
  resultsNote: (country: string) =>
    `Volume shows estimated monthly searches (${country}). Difficulty runs from 0 to 100, where lower scores mean less competition. A dash means data is unavailable.`,
  metricSearches: "Monthly searches",
  metricSearchesTip: (country: string) =>
    `Estimated monthly Google searches (${country}). A dash means no estimate is available.`,
  metricDifficulty: "Keyword difficulty",
  metricDifficultyTip:
    "Difficulty ranges from 0 to 100. Lower scores mean less competition. A dash means no estimate is available.",
  relatedIdeas: (count: number) => `Related keyword ideas (${count})`,
  relatedIdeasLabel: "Related keyword ideas",
  ideasEmpty: "No related ideas found. Try a broader topic or another country.",
  upsellCta: "Continue keyword research",
  upsellBody:
    "Explore more keywords and save the ones worth pursuing in OpenSEO.",
};

const keywordDiscoveryZh: typeof keywordDiscoveryEn = {
  labelCompetitor: "竞品域名",
  labelTopic: "主题或关键词",
  placeholderTopic: "例如：邮件营销",
  labelCountry: "国家",
  idleCompetitor: "查竞品关键词",
  idleTopic: "查找关键词",
  loading: "正在查关键词…",
  resultsAria: "关键词结果",
  topKeywordsFor: (target: string) => `${target} 的头部关键词`,
  ideasFor: (keyword: string) => `「${keyword}」的关键词结果`,
  resultsNote: (country: string) =>
    `搜索量显示预估月搜索量（${country}）。难度范围 0 到 100，分数越低竞争越小。短横线表示数据不可用。`,
  metricSearches: "月搜索量",
  metricSearchesTip: (country: string) =>
    `Google 预估月搜索量（${country}）。短横线表示暂无估算。`,
  metricDifficulty: "关键词难度",
  metricDifficultyTip:
    "难度范围 0 到 100，分数越低竞争越小。短横线表示暂无估算。",
  relatedIdeas: (count: number) => `相关关键词点子（${count}）`,
  relatedIdeasLabel: "相关关键词点子",
  ideasEmpty: "没有找到相关点子。换个更宽泛的主题或别的国家再试。",
  upsellCta: "继续关键词研究",
  upsellBody: "在 OpenSEO 里探索更多关键词，把值得做的保存下来。",
};

const backlinkCheckerEn = {
  srLabel: "Domain to check",
  idle: "Check backlinks",
  /** Split around the accented target so either word order can wrap it. */
  profileBefore: "Backlink profile for ",
  profileAfter: "",
  metricDomainRank: "Domain rank",
  metricDomainRankTip:
    "DataForSEO's 0-100 strength score for a domain's link profile. Similar idea to Ahrefs DR or Moz DA, but each tool uses its own index and formula, so numbers differ between tools.",
  metricBacklinks: "Backlinks",
  metricBacklinksTip:
    "Total individual links pointing at this domain, counting multiple links from the same website.",
  metricReferringDomains: "Referring domains",
  metricReferringDomainsTip:
    "Unique websites that link to this domain at least once.",
  metricBroken: "Broken backlinks",
  metricBrokenTip:
    "Links pointing at pages on this domain that no longer load, such as deleted pages returning 404.",
  resultsTableLabel: "Backlink Checker results",
  headerRank: "Rank",
  headerRankTip:
    "Strength (0-100) of the linking website's own link profile. Links from higher-rank domains generally carry more weight.",
  headerReferringPage: "Referring page",
  headerAnchorTarget: "Anchor and target",
  headerAnchorTargetTip:
    "The clickable text of the link, and the page on this domain the link points to.",
  headerType: "Type",
  headerTypeTip:
    "Follow links can pass ranking value to the target. Nofollow links ask search engines not to count them.",
  follow: "Follow",
  nofollow: "Nofollow",
  empty: "No live backlinks found for this domain in the index yet.",
  upsellCta: "Explore more backlinks",
  upsellMore: (top: number, total: string) =>
    `Showing the top ${top} backlinks, one per referring domain, strongest domains first. ${total} total backlinks are in the index for this domain.`,
  upsellFull:
    "Explore the full picture: referring domains, anchors, new and lost links, and spam signals.",
};

const backlinkCheckerZh: typeof backlinkCheckerEn = {
  srLabel: "要查询的域名",
  idle: "查外链",
  profileBefore: "",
  profileAfter: " 的外链画像",
  metricDomainRank: "域名权重",
  metricDomainRankTip:
    "DataForSEO 对域名外链画像强度的 0-100 评分，思路类似 Ahrefs DR 或 Moz DA，但各家用自己的索引和公式，数字会对不上。",
  metricBacklinks: "外链总数",
  metricBacklinksTip: "指向这个域名的全部外链，同一个网站的多个链接分开计。",
  metricReferringDomains: "引用域名",
  metricReferringDomainsTip: "至少链过一次这个域名的不同网站。",
  metricBroken: "失效外链",
  metricBrokenTip:
    "指向这个域名上已无法打开页面的链接，比如返回 404 的已删页面。",
  resultsTableLabel: "外链检查结果",
  headerRank: "权重",
  headerRankTip:
    "来源网站自己外链画像的强度（0-100）。权重越高的域名给的链接通常分量越重。",
  headerReferringPage: "来源页面",
  headerAnchorTarget: "锚文本与目标",
  headerAnchorTargetTip: "链接的可点击文字，以及它指向这个域名上的哪个页面。",
  headerType: "类型",
  headerTypeTip:
    "Follow 链接可以传递排名权重。Nofollow 链接告诉搜索引擎不要计入这条链接。",
  follow: "Follow",
  nofollow: "Nofollow",
  empty: "索引里还没有这个域名的有效外链。",
  upsellCta: "探索更多外链",
  upsellMore: (top: number, total: string) =>
    `按引用域名各取一条、按域名强度从高到低，展示前 ${top} 条外链。索引里这个域名共有 ${total} 条外链。`,
  upsellFull:
    "完整画像还包括：引用域名、锚文本、新增和丢失的外链，以及垃圾信号。",
};

const competitorAnalysisEn = {
  labelCompetitor: "Competitor domain",
  labelYourDomain: "Your domain (optional)",
  labelCountry: "Country",
  idle: "Analyze competitor",
  metricTraffic: (domain: string) => `${domain} traffic`,
  metricTrafficTip:
    "Estimated monthly organic visits for the competitor in the selected country.",
  metricKeywords: (domain: string) => `${domain} keywords`,
  yourMetricTrafficTip:
    "Estimated monthly organic visits for your domain in the selected country.",
  trafficValueLine: (a: string, b: string) =>
    `Traffic value: ${a} vs ${b} per month.`,
  gapHeading: "Keywords they rank for that you don’t",
  gapFailed:
    "We couldn't load the keyword comparison. Try again. The competitor's keywords and pages below are still available.",
  gapEmpty:
    "No competitor-only keywords were found in the available data for this country.",
  /** Split around the accented competitor so either word order can wrap it. */
  topKeywordsBefore: "Top keywords for ",
  topKeywordsAfter: "",
  topPages: "Top pages",
  pagesEmpty: "No ranking pages found in the available data for this country.",
  pagesTableLabel: "Competitor top pages",
  headerUrl: "URL",
  headerTraffic: "Traffic",
  headerKeywords: "Keywords",
  upsellCta: "Explore more competitor keywords",
  upsellShown: (shown: number, total: string | null) =>
    total === null
      ? `Showing ${shown} ranking keywords. `
      : `Showing ${shown} of ${total} ranking keywords. `,
  upsellTryAnother:
    "Try another country or competitor to explore more ranking data. ",
  upsellBody:
    "Browse more competitor keywords in OpenSEO, filter by search volume, difficulty, and ranking position, and save keywords for further research.",
};

const competitorAnalysisZh: typeof competitorAnalysisEn = {
  labelCompetitor: "竞品域名",
  labelYourDomain: "你的域名（可选）",
  labelCountry: "国家",
  idle: "分析竞品",
  metricTraffic: (domain: string) => `${domain} 流量`,
  metricTrafficTip: "所选国家里竞品的预估月自然访问量。",
  metricKeywords: (domain: string) => `${domain} 关键词`,
  yourMetricTrafficTip: "所选国家里你的域名的预估月自然访问量。",
  trafficValueLine: (a: string, b: string) => `流量价值：每月 ${a} 对 ${b}。`,
  gapHeading: "他们有排名、你没有的关键词",
  gapFailed:
    "关键词对比没有加载成功，可以重试。下面的竞品关键词和页面仍然可用。",
  gapEmpty: "现有数据里没有找到这个国家竞品独有的关键词。",
  topKeywordsBefore: "",
  topKeywordsAfter: " 的头部关键词",
  topPages: "头部页面",
  pagesEmpty: "现有数据里没有这个国家的排名页面。",
  pagesTableLabel: "竞品头部页面",
  headerUrl: "URL",
  headerTraffic: "流量",
  headerKeywords: "关键词数",
  upsellCta: "探索更多竞品关键词",
  upsellShown: (shown: number, total: string | null) =>
    total === null
      ? `已展示 ${shown} 个排名关键词。`
      : `已展示 ${total} 个排名关键词中的 ${shown} 个。`,
  upsellTryAnother: "换一个国家或竞品，探索更多排名数据。",
  upsellBody:
    "在 OpenSEO 里浏览更多竞品关键词，按搜索量、难度和排名位置筛选，保存关键词继续研究。",
};

const domainAgeEn = {
  srLabel: "Domains to check, one per line",
  limitNote: (max: number) => `One domain per line, up to ${max}.`,
  overLimit: (entered: number, max: number) =>
    `You pasted ${entered} domains. Only the first ${max} domains are checked.`,
  idle: "Check domain age",
  cacheDuration: "7 days",
  resultsTableLabel: "Domain Age Checker results",
  headerDomain: "Domain",
  headerAge: "Age",
  headerRegistered: "Registered",
  headerUpdated: "Updated",
  headerExpires: "Expires",
  headerRegistrar: "Registrar",
  formatAge: (years: number, months: number) =>
    years === 0
      ? months === 1
        ? "1 month"
        : `${months} months`
      : `${years === 1 ? "1 year" : `${years} years`}, ${months === 1 ? "1 month" : `${months} months`}`,
  upsellCta: "See ranking keywords",
  upsellBody:
    "Age alone says very little. What matters is whether the domain has earned links and rankings in those years — OpenSEO shows both.",
};

const domainAgeZh: typeof domainAgeEn = {
  srLabel: "要查询的域名，每行一个",
  limitNote: (max: number) => `每行一个域名，最多 ${max} 个。`,
  overLimit: (entered: number, max: number) =>
    `你粘贴了 ${entered} 个域名，只查询前 ${max} 个。`,
  idle: "查域名年龄",
  cacheDuration: "7 天",
  resultsTableLabel: "域名年龄检查结果",
  headerDomain: "域名",
  headerAge: "年龄",
  headerRegistered: "注册时间",
  headerUpdated: "更新时间",
  headerExpires: "到期时间",
  headerRegistrar: "注册商",
  formatAge: (years: number, months: number) =>
    years === 0
      ? months === 1
        ? "1 个月"
        : `${months} 个月`
      : `${years} 年 ${months} 个月`,
  upsellCta: "看排名关键词",
  upsellBody:
    "单看年龄说明不了多少。真正要紧的是这些年里域名攒下了多少外链和排名——OpenSEO 两者都能看。",
};

const seoReportEn = {
  accepted: "Check your inbox in about 5 minutes.",
  inLine: "You're in line. We'll email your report within about a day.",
  sent: "This site's report is already written. We've emailed you the link.",
  invalidRequest: "Something went wrong. Try again.",
  invalidSite: "Enter a website, like yourcompany.com.",
  invalidEmail: "Enter an email address.",
  siteNotFound: "We couldn't find that site.",
  removed: "We don't write reports for that site.",
  notHuman: "Human verification failed. Refresh the page and try again.",
  originNotAllowed: "Cross-site submissions are not allowed.",
  rateLimited: "Too many tries. Try again in a minute.",
  emailLimit:
    "That address has already asked for a report today. Try again tomorrow.",
  networkLimit:
    "Your network has asked for 3 reports today. Try again tomorrow.",
  dayFull: "We've sent all the reports we can today. Try again tomorrow.",
  lineFull: "The line is full. Try again in a few hours.",
  siteBusy: "Too many people are already waiting on this site's report.",
  unavailable: "Reports aren't available right now.",
  labelSite: "Website",
  labelEmail: "Email",
  labelCountry: "Target country",
  idle: "Email me the report",
  loading: "Sending…",
  note: (countryLanguage: string) =>
    `Free. We research keywords in ${countryLanguage} and email you the report in English.`,
  upsellCta: "Try OpenSEO",
  upsellBody:
    "The report names the keywords worth going after. OpenSEO tracks where you rank for them.",
};

const seoReportZh: typeof seoReportEn = {
  accepted: "报告大约 5 分钟后到，请查收邮箱。",
  inLine: "你已排队，报告会在一天内发到你的邮箱。",
  sent: "这个站点的报告已经写好，链接已发到你的邮箱。",
  invalidRequest: "出了点问题，请重试。",
  invalidSite: "请输入网站，例如 yourcompany.com。",
  invalidEmail: "请输入邮箱地址。",
  siteNotFound: "没有找到那个网站。",
  removed: "我们不写那个网站的报告。",
  notHuman: "人机验证没有通过，请刷新页面后重试。",
  originNotAllowed: "不允许跨站提交。",
  rateLimited: "尝试次数太多，请一分钟后再试。",
  emailLimit: "这个邮箱今天已经申请过报告了，明天再试。",
  networkLimit: "你的网络今天已经申请了 3 份报告，明天再试。",
  dayFull: "今天的报告名额已经用完，明天再试。",
  lineFull: "队列已满，请过几小时再试。",
  siteBusy: "这个网站已经有不少人在排队等报告了。",
  unavailable: "报告暂时不可用。",
  labelSite: "网站",
  labelEmail: "邮箱",
  labelCountry: "目标国家/地区",
  idle: "把报告发给我",
  loading: "发送中…",
  note: (countryLanguage: string) =>
    `免费。我们使用${countryLanguage}搜索数据研究关键词，并以英文把报告发到你的邮箱。`,
  upsellCta: "试试 OpenSEO",
  upsellBody: "报告会列出值得做的关键词。OpenSEO 帮你跟踪这些关键词的排名。",
};

const serpSimulatorEn = {
  exampleTitle: "Free SERP Simulator: Preview Your Google Snippet - OpenSEO",
  exampleDescription:
    "Preview your title and meta description on desktop and mobile. Check how your text fits before publishing. Free, no signup.",
  labelTitle: "Page title",
  labelDescription: "Meta description",
  labelUrl: "URL",
  characterCount: (count: number) => `${count} characters`,
  measuringWidth: "Measuring width…",
  overDesktop: " · Exceeds the 600px desktop preview",
  desktopGuide: " · Desktop guide: 600px",
  descriptionNote: "Check how the text wraps in each preview.",
  showDate: "Show date",
  privacyNote: "Free · No signup · Your text stays in your browser",
  previewHeading: "Search preview",
  previewAria: "Search result preview",
  deviceGroupAria: "Preview device",
  deviceDesktop: "desktop",
  deviceMobile: "mobile",
  desktopPreviewNote: "Desktop preview at 600px text width.",
  mobilePreviewNote: "Mobile preview at 328px text width.",
  approximateNote: "Layout and truncation are approximate.",
  scrollSideways: "Scroll sideways to see the full preview.",
  regionAria: (device: string) => `${device} search preview`,
  googleNote:
    "Google may rewrite your title or description for a search query. Actual results also vary by screen size and layout.",
};

const serpSimulatorZh: typeof serpSimulatorEn = {
  exampleTitle: "免费 SERP 模拟器：预览你的 Google 摘要 - OpenSEO",
  exampleDescription:
    "在桌面端和移动端预览你的标题和 meta 描述，发布前检查文字放不放得下。免费，无需注册。",
  labelTitle: "页面标题",
  labelDescription: "Meta 描述",
  labelUrl: "URL",
  characterCount: (count: number) => `${count} 个字符`,
  measuringWidth: "正在测量宽度…",
  overDesktop: " · 超出桌面端 600px 预览宽度",
  desktopGuide: " · 桌面端参考：600px",
  descriptionNote: "检查文字在每个预览里的折行。",
  showDate: "显示日期",
  privacyNote: "免费 · 无需注册 · 文字只留在你的浏览器里",
  previewHeading: "搜索结果预览",
  previewAria: "搜索结果预览",
  deviceGroupAria: "预览设备",
  deviceDesktop: "桌面端",
  deviceMobile: "移动端",
  desktopPreviewNote: "桌面端预览，文字宽度 600px。",
  mobilePreviewNote: "移动端预览，文字宽度 328px。",
  approximateNote: "布局和截断是近似效果。",
  scrollSideways: "左右滑动查看完整预览。",
  regionAria: (device: string) => `${device} 搜索预览`,
  googleNote:
    "Google 可能会根据搜索词改写你的标题或描述。实际效果也随屏幕尺寸和布局变化。",
};

const spamScoreEn = {
  srLabel: "Domain to check",
  idle: "Check spam score",
  /** Split around the accented target so either word order can wrap it. */
  signalsBefore: "Spam signals for ",
  signalsAfter: "",
  metricBacklinkScore: "Backlink spam score",
  metricBacklinkScoreTip:
    "DataForSEO's 0-100 estimate of how spammy the links pointing at this domain look, based on signals like the linking sites' own profiles. Higher is worse.",
  metricDomainScore: "Domain spam score",
  metricDomainScoreTip:
    "The same 0-100 scale applied to this domain itself rather than to the links pointing at it.",
  metricReferringDomains: "Referring domains",
  metricReferringDomainsTip:
    "Unique websites linking to this domain at least once.",
  metricDomainRank: "Domain rank",
  metricDomainRankTip:
    "DataForSEO's 0-100 link-profile strength score for this domain.",
  worstHeading: "The spammiest links pointing here",
  resultsTableLabel: "Spam Score Checker results",
  headerSpamScore: "Spam score",
  headerLinkingPage: "Linking page",
  headerAnchor: "Anchor",
  headerType: "Type",
  follow: "Follow",
  nofollow: "Nofollow",
  empty: "No live backlinks found for this domain in the index yet.",
  contextNote:
    "Spammy links are normal. A handful of scraper sites is not a problem; a profile where most referring domains score high is worth a closer look.",
  upsellCta: "Audit the whole profile",
  upsellBody:
    "The free check lists the 10 spammiest referring domains. OpenSEO filters the full backlink profile by spam score so you can see how much of it is junk.",
};

const spamScoreZh: typeof spamScoreEn = {
  srLabel: "要查询的域名",
  idle: "查垃圾分",
  signalsBefore: "",
  signalsAfter: " 的垃圾信号",
  metricBacklinkScore: "外链垃圾分",
  metricBacklinkScoreTip:
    "DataForSEO 对指向这个域名的外链有多像垃圾的 0-100 估计，依据是来源网站自身画像等信号。分数越高越糟。",
  metricDomainScore: "域名垃圾分",
  metricDomainScoreTip: "同一套 0-100 评分，打给域名本身，而不是指向它的外链。",
  metricReferringDomains: "引用域名",
  metricReferringDomainsTip: "至少链过一次这个域名的不同网站。",
  metricDomainRank: "域名权重",
  metricDomainRankTip: "DataForSEO 对这个域名外链画像强度的 0-100 评分。",
  worstHeading: "垃圾信号最强的来源外链",
  resultsTableLabel: "垃圾分检查结果",
  headerSpamScore: "垃圾分",
  headerLinkingPage: "来源页面",
  headerAnchor: "锚文本",
  headerType: "类型",
  follow: "Follow",
  nofollow: "Nofollow",
  empty: "索引里还没有这个域名的有效外链。",
  contextNote:
    "外链里有垃圾链接很正常。少数采集站不是问题；如果大部分引用域名的分数都高，才值得仔细看。",
  upsellCta: "审计整个外链画像",
  upsellBody:
    "免费检查列出垃圾信号最强的 10 个引用域名。OpenSEO 可以按垃圾分过滤整个外链画像，让你看清其中有多少垃圾。",
};

const trafficCheckerEn = {
  labelDomain: "Domain",
  labelCompare: "Compare with (optional)",
  labelCountry: "Country",
  idle: "Check traffic",
  compareHeading: "Compare domains",
  compareTableLabel: "Domain traffic comparison",
  headerMetric: "Metric",
  rowVisits: "Estimated visits / month",
  rowKeywords: "Organic keywords",
  rowTrafficValue: "Traffic value / month",
  rowPages: "Ranking pages",
  compareNote:
    "Traffic is estimated from rankings. Traffic value estimates the monthly cost of equivalent Google Ads clicks.",
  metricTraffic: "Organic traffic / month",
  metricTrafficTip:
    "DataForSEO's estimated monthly organic visits, derived from the keywords this domain ranks for and their search volume. An estimate, not analytics data.",
  metricKeywords: "Organic keywords",
  metricKeywordsTip:
    "How many keywords this domain ranks for in the selected country's top 100 organic results.",
  metricValue: "Traffic value",
  metricValueTip:
    "What this organic traffic would cost per month to buy through Google Ads at current CPCs.",
  metricPages: "Ranking pages",
  metricPagesTip:
    "How many pages on this domain rank for at least one keyword in the selected country.",
  topKeywordsLabel: (domain: string) => `Top keywords for ${domain}`,
  topPagesLabel: (domain: string) => `Top pages for ${domain}`,
  headerTopKeyword: "Top keyword",
  headerVolume: "Volume",
  headerPosition: "Position",
  headerTopPage: "Top page",
  headerTraffic: "Traffic",
  headerKeywords: "Keywords",
  keywordsEmpty: "No ranking keywords found for this country.",
  pagesEmpty: "No ranking pages found for this country.",
  upsellCta: "Explore more keywords and pages",
  upsellBody:
    "The free checker shows the top 5 keywords and pages per domain. OpenSEO lets you browse more keywords and pages, filter the results, and save keywords for rank tracking.",
};

const trafficCheckerZh: typeof trafficCheckerEn = {
  labelDomain: "域名",
  labelCompare: "对比域名（可选）",
  labelCountry: "国家",
  idle: "查流量",
  compareHeading: "域名对比",
  compareTableLabel: "域名流量对比",
  headerMetric: "指标",
  rowVisits: "预估月访问量",
  rowKeywords: "自然关键词数",
  rowTrafficValue: "月流量价值",
  rowPages: "排名页面数",
  compareNote: "流量按排名估算。流量价值估算同等 Google Ads 点击的每月花费。",
  metricTraffic: "月自然流量",
  metricTrafficTip:
    "DataForSEO 的预估月自然访问量，由这个域名有排名的关键词及其搜索量推算。是估算值，不是分析数据。",
  metricKeywords: "自然关键词数",
  metricKeywordsTip: "这个域名在所选国家自然搜索前 100 里有排名的关键词数量。",
  metricValue: "流量价值",
  metricValueTip:
    "按当前 CPC，用 Google Ads 买到同样的自然流量每月要花多少钱。",
  metricPages: "排名页面数",
  metricPagesTip: "这个域名在所选国家至少对一个关键词有排名的页面数量。",
  topKeywordsLabel: (domain: string) => `${domain} 的头部关键词`,
  topPagesLabel: (domain: string) => `${domain} 的头部页面`,
  headerTopKeyword: "头部关键词",
  headerVolume: "搜索量",
  headerPosition: "排名位置",
  headerTopPage: "头部页面",
  headerTraffic: "流量",
  headerKeywords: "关键词数",
  keywordsEmpty: "这个国家没有找到排名关键词。",
  pagesEmpty: "这个国家没有找到排名页面。",
  upsellCta: "探索更多关键词和页面",
  upsellBody:
    "免费检查展示每个域名的前 5 个关键词和页面。OpenSEO 里可以浏览更多关键词和页面、筛选结果，并把关键词保存进排名跟踪。",
};

const daPaCheckerEn = {
  srLabel: "Public domain or page URL",
  placeholder: "Domain or public page URL",
  idle: "Check both ranks",
  domainRank: "Domain Rank",
  pageRank: "Page Rank",
  noData: "No data",
};

const daPaCheckerZh: typeof daPaCheckerEn = {
  srLabel: "公开域名或页面 URL",
  placeholder: "域名或公开页面 URL",
  idle: "查询两个分数",
  domainRank: "域名权重",
  pageRank: "页面权重",
  noData: "暂无数据",
};

const toolComponentEn = {
  daPaChecker: daPaCheckerEn,
  keywordDiscovery: keywordDiscoveryEn,
  backlinkChecker: backlinkCheckerEn,
  competitorAnalysis: competitorAnalysisEn,
  domainAge: domainAgeEn,
  seoReport: seoReportEn,
  serpSimulator: serpSimulatorEn,
  spamScore: spamScoreEn,
  trafficChecker: trafficCheckerEn,
};

const toolComponentZh = {
  daPaChecker: daPaCheckerZh,
  keywordDiscovery: keywordDiscoveryZh,
  backlinkChecker: backlinkCheckerZh,
  competitorAnalysis: competitorAnalysisZh,
  domainAge: domainAgeZh,
  seoReport: seoReportZh,
  serpSimulator: serpSimulatorZh,
  spamScore: spamScoreZh,
  trafficChecker: trafficCheckerZh,
};

export const toolComponentCopy: Record<SiteLocale, typeof toolComponentEn> = {
  en: toolComponentEn,
  "zh-cn": toolComponentZh,
};
