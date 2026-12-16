export const en = {
  "audit.launch.scopeAria": "Crawl scope: {label}",
  "audit.launch.title": "Site Audit",
  "audit.launch.description":
    "Crawl a site for broken pages, weak titles and pages search engines can't index, then fix the worst first.",
  "audit.launch.renderUpTo": "Render up to {count} pages?",
  "audit.launch.crawlUpTo": "Crawl up to {count} pages?",
  "audit.launch.start": "Start audit",
  "audit.launch.renderNote":
    "Rendered audits can take longer than regular audits.",
  "audit.launch.largeNote":
    "A large audit can take a while. It keeps running if you leave this page.",
  "audit.launch.formAria": "Start an audit",
  "audit.launch.siteUrl": "Site URL",
  "audit.launch.urlPlaceholder": "Website to audit, like example.com",
  "audit.launch.starting": "Starting",
  "audit.launch.excludePrefix": "Exclude paths: {error}",
  "audit.launch.pagesAria": "Pages to crawl: {count}",
  "audit.launch.pages": "pages",
  "audit.launch.pagesTitle": "Pages to crawl",
  "audit.launch.pagesRange": "{min} to {max}",
  "audit.launch.maxPages": "Max pages",
  "audit.launch.commonSizes": "Common sizes",
  "audit.launch.upgradeBefore": "Upgrade",
  "audit.launch.upgradeAfter": "to crawl up to {count}.",
  "audit.launch.optionsOn": "Audit options, {count} on",
  "audit.launch.options": "Options",
  "audit.launch.optionsTitle": "Audit options",
  "audit.launch.lighthouse": "Lighthouse checks",
  "audit.launch.lighthouseHelp":
    "Speed, accessibility and SEO scores for up to 10 pages on mobile and desktop.",
  "audit.launch.lighthouseConnect":
    "Connect DataForSEO to run Lighthouse checks.",
  "audit.launch.render": "Render JavaScript",
  "audit.launch.renderHelp":
    "Loads each page in a browser before checking it, for sites that build their pages with JavaScript. Slower.",
  "audit.launch.everyAppKey":
    "Not set up on your Every App gateway yet. An owner or admin sets it with",
  "audit.launch.selfHostKey":
    "This deployment has no browser, so rendering needs a Context.dev API key. Set",
  "audit.launch.selfHostAfter": ", restart OpenSEO, then reload.",
  "audit.launch.setupGuide": "Setup guide",
  "audit.launch.skipPaths": "Skip these paths",
  "audit.launch.skipHint":
    "One per line. /blog/ skips everything under /blog/, and * matches anything. Skipped pages don't count toward the page limit.",
  "audit.launch.loadError": "Couldn't load your audits",
  "audit.launch.tryAgain": "Something went wrong. Try again in a moment.",
  "audit.launch.colSite": "Site",
  "audit.launch.colStatus": "Status",
  "audit.launch.colPages": "Pages",
  "audit.launch.colLighthouse": "Lighthouse",
  "audit.launch.lighthouseColHelp": "Whether the audit ran Lighthouse checks",
  "audit.launch.colRender": "Render JavaScript",
  "audit.launch.renderColHelp":
    "Whether the audit loaded pages in a browser to run their JavaScript",
  "audit.launch.colStarted": "Started",
  "audit.launch.audits": "Audits",
  "audit.launch.deleteAria": "Delete the audit of {host}",
  "audit.launch.deleteTitle": "Delete audit",
  "audit.launch.deleteConfirmTitle": "Delete this audit?",
  "audit.launch.deleteConfirm": "Delete audit",
  "audit.launch.deleteRunning":
    "The audit of {host} stops, and what it has found so far is deleted.",
  "audit.launch.deleteBody":
    "The report for {host} from {date} is deleted for good.",
  "audit.launch.firstTitle": "What an audit checks",
  "audit.launch.checkBroken": "Broken pages and links",
  "audit.launch.checkBrokenBody":
    "Error pages, broken internal links, and redirect chains and loops.",
  "audit.launch.checkTitles": "Titles and descriptions",
  "audit.launch.checkTitlesBody":
    "Missing, duplicate, too long or too short, page by page.",
  "audit.launch.checkIndexing": "Indexing",
  "audit.launch.checkIndexingBody":
    "Noindex pages, canonical conflicts, orphan pages and pages buried deep.",
  "audit.launch.checkContent": "Content",
  "audit.launch.checkContentBody":
    "Thin and duplicate pages, heading order, images without alt text.",
  "audit.launch.checkSpeed": "Speed",
  "audit.launch.checkSpeedBody":
    "Slow responses, and Lighthouse scores when you turn them on.",
  "audit.launch.yes": "Yes",
  "audit.launch.no": "No",
  "audit.launch.loadingAria": "Loading audits",
  "audit.launch.urlRequired": "Please enter a URL.",
  "audit.launch.excludeStarts":
    '"{path}" excludes the URL the audit starts from.',
  "audit.launch.started": "Audit started!",
  "audit.launch.startFailed": "Failed to start audit",
  "audit.launch.deleted": "Audit deleted",
  "audit.launch.scheduledRunning": "A scheduled audit is running.",
  "audit.launch.viewAudit": "View audit",
  "audit.render.cost": "Costs up to {cost}.",
  "audit.render.note":
    "Sites that block our browser need an advanced renderer. If the cost is higher than expected, it will stop.",
  "audit.render.creditsNeeded":
    "Rendering up to {pages} pages needs {cost} of credits available. Lower the page limit or add credits.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "audit.launch.scopeAria": "抓取范围：{label}",
  "audit.launch.title": "站点审计",
  "audit.launch.description":
    "抓取网站，找出失效页面、薄弱的标题和搜索引擎无法索引的页面，然后优先修复最严重的问题。",
  "audit.launch.renderUpTo": "渲染最多 {count} 个页面？",
  "audit.launch.crawlUpTo": "抓取最多 {count} 个页面？",
  "audit.launch.start": "开始审计",
  "audit.launch.renderNote": "渲染审计可能比普通审计耗时更长。",
  "audit.launch.largeNote":
    "大型审计可能需要一段时间。离开此页面后仍会继续运行。",
  "audit.launch.formAria": "开始审计",
  "audit.launch.siteUrl": "网站 URL",
  "audit.launch.urlPlaceholder": "要审计的网站，例如 example.com",
  "audit.launch.starting": "正在开始",
  "audit.launch.excludePrefix": "排除路径：{error}",
  "audit.launch.pagesAria": "要抓取的页面数：{count}",
  "audit.launch.pages": "页",
  "audit.launch.pagesTitle": "要抓取的页面",
  "audit.launch.pagesRange": "{min} 到 {max}",
  "audit.launch.maxPages": "最大页面数",
  "audit.launch.commonSizes": "常用数量",
  "audit.launch.upgradeBefore": "升级",
  "audit.launch.upgradeAfter": "后最多可抓取 {count} 个页面。",
  "audit.launch.optionsOn": "审计选项，已开启 {count} 项",
  "audit.launch.options": "选项",
  "audit.launch.optionsTitle": "审计选项",
  "audit.launch.lighthouse": "Lighthouse 检查",
  "audit.launch.lighthouseHelp":
    "为最多 10 个页面在移动端和桌面端检查速度、无障碍和 SEO 评分。",
  "audit.launch.lighthouseConnect": "连接 DataForSEO 以运行 Lighthouse 检查。",
  "audit.launch.render": "渲染 JavaScript",
  "audit.launch.renderHelp":
    "检查前在浏览器中加载每个页面，适用于用 JavaScript 构建页面的网站。速度较慢。",
  "audit.launch.everyAppKey":
    "你的 Every App 网关尚未设置。所有者或管理员可通过以下命令设置：",
  "audit.launch.selfHostKey":
    "此部署没有浏览器，渲染需要 Context.dev API 密钥。请设置",
  "audit.launch.selfHostAfter": "，重启 OpenSEO 后重新加载。",
  "audit.launch.setupGuide": "设置指南",
  "audit.launch.skipPaths": "跳过这些路径",
  "audit.launch.skipHint":
    "每行一个。/blog/ 会跳过 /blog/ 下的所有内容，* 匹配任意内容。跳过的页面不计入页面上限。",
  "audit.launch.loadError": "无法加载审计记录",
  "audit.launch.tryAgain": "出了点问题，请稍后重试。",
  "audit.launch.colSite": "网站",
  "audit.launch.colStatus": "状态",
  "audit.launch.colPages": "页面",
  "audit.launch.colLighthouse": "Lighthouse",
  "audit.launch.lighthouseColHelp": "审计是否运行了 Lighthouse 检查",
  "audit.launch.colRender": "渲染 JavaScript",
  "audit.launch.renderColHelp": "审计是否在浏览器中加载页面以运行其 JavaScript",
  "audit.launch.colStarted": "开始时间",
  "audit.launch.audits": "审计",
  "audit.launch.deleteAria": "删除 {host} 的审计",
  "audit.launch.deleteTitle": "删除审计",
  "audit.launch.deleteConfirmTitle": "删除此审计？",
  "audit.launch.deleteConfirm": "删除审计",
  "audit.launch.deleteRunning":
    "{host} 的审计将停止，目前已发现的内容会被删除。",
  "audit.launch.deleteBody": "{host} 于 {date} 的报告将被永久删除。",
  "audit.launch.firstTitle": "审计会检查什么",
  "audit.launch.checkBroken": "失效页面和链接",
  "audit.launch.checkBrokenBody":
    "错误页面、失效的内部链接，以及重定向链和循环。",
  "audit.launch.checkTitles": "标题和描述",
  "audit.launch.checkTitlesBody": "逐页检查缺失、重复、过长或过短。",
  "audit.launch.checkIndexing": "索引",
  "audit.launch.checkIndexingBody":
    "Noindex 页面、Canonical 冲突、孤岛页面和层级过深的页面。",
  "audit.launch.checkContent": "内容",
  "audit.launch.checkContentBody":
    "内容单薄和重复页面、标题层级、缺少替代文本的图片。",
  "audit.launch.checkSpeed": "速度",
  "audit.launch.checkSpeedBody": "响应缓慢，以及开启后的 Lighthouse 评分。",
  "audit.launch.yes": "是",
  "audit.launch.no": "否",
  "audit.launch.loadingAria": "正在加载审计",
  "audit.launch.urlRequired": "请输入 URL。",
  "audit.launch.excludeStarts": "“{path}”排除了审计的起始 URL。",
  "audit.launch.started": "审计已开始！",
  "audit.launch.startFailed": "无法开始审计",
  "audit.launch.deleted": "审计已删除",
  "audit.launch.scheduledRunning": "计划审计正在运行。",
  "audit.launch.viewAudit": "查看审计",
  "audit.render.cost": "最多消耗 {cost}。",
  "audit.render.note":
    "拦截我们浏览器的网站需要高级渲染器。如果费用高于预期，审计会停止。",
  "audit.render.creditsNeeded":
    "渲染最多 {pages} 个页面需要可用额度 {cost}。请降低页面上限或添加额度。",
};
