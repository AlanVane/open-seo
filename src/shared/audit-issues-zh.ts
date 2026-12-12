import { RENDERED_CRAWL_TIME_LIMIT_HOURS } from "./audit-limits";

export type AuditIssueZh = {
  title: string;
  explanation: string;
  howToFix: string;
};

/** Simplified Chinese copy for the site-audit issue registry. */
export const AUDIT_ISSUE_ZH: Record<string, AuditIssueZh> = {
  "blocked-page": {
    title: "爬虫被拦截",
    explanation:
      "网站返回了机器人验证或拒绝访问（例如 Cloudflare 验证或 403），而不是页面本身。我们如实报告，不会假装页面已损坏；但这也意味着此页面无法审计，搜索引擎等其他爬虫可能遇到类似阻力。",
    howToFix:
      '如果你拥有此网站，请在 WAF/机器人防护设置中把 "OpenSEO-Audit" 用户代理加入允许列表（Cloudflare：创建 WAF 自定义规则，当用户代理包含 "OpenSEO-Audit" 时跳过机器人防护；某些免费方案可能需要放宽机器人防护）。然后重新运行审计。Shopify 请改用爬虫访问设置（在线商店 → 偏好设置 → 爬虫访问），并把签名粘贴到 OpenSEO 的设置 → 爬虫访问中。了解如何允许和验证爬虫：https://seodeck.dev/docs/crawler',
  },
  "javascript-rendering-suspected": {
    title: "内容可能需要 JavaScript",
    explanation:
      "页面 HTML 中只有一个 JavaScript 应用容器，几乎没有可读内容，也没有标题、链接或图片。页面可能在浏览器中加载内容，或者在渲染时仍在加载。由于这份 HTML 可能不代表完整页面，内容检查已跳过。",
    howToFix:
      "如果本次审计没有渲染 JavaScript，请开启“渲染 JavaScript”重新运行审计，以检查加载后的内容。为了可靠抓取，请使用服务端渲染或预渲染，在初始 HTML 中提供重要内容和导航。此警告并不证明搜索引擎无法索引该页面。",
  },
  "rate-limited-page": {
    title: "请求被限流 (429)",
    explanation:
      "服务器返回 429 Too Many Requests，因此无法审计此页面。爬虫按服务器的 Retry-After 暂停，并再次尝试一次，然后继续。",
    howToFix:
      '提高爬虫的速率限制，或在限流规则中把 "OpenSEO-Audit" 用户代理加入允许列表（Cloudflare：添加匹配该用户代理的限流规则例外）。然后重新运行审计。如果限制较严格，减少页面数量也有帮助。Shopify 上如果本次审计没有渲染 JavaScript，请开启“渲染 JavaScript”后重新运行。了解如何允许和验证爬虫：https://seodeck.dev/docs/crawler',
  },
  "crawl-rate-limited": {
    title: "抓取提前停止：触发限流",
    explanation:
      "网站连续多个页面返回 429 Too Many Requests，或让爬虫等待过久，因此我们停止请求页面。此报告不完整；未抓取的 URL 不会被记录为失效或限流。",
    howToFix:
      "等网站限流重置后重新运行审计，或请网站所有者允许 OpenSEO-Audit 爬虫（https://seodeck.dev/docs/crawler）。Shopify 上如果本次审计没有渲染 JavaScript，请开启“渲染 JavaScript”后重新运行。",
  },
  "crawl-time-limit": {
    title: "抓取提前停止：时间上限",
    explanation: `渲染 JavaScript 的审计在 ${RENDERED_CRAWL_TIME_LIMIT_HOURS} 小时后停止抓取，本次审计达到了该上限。此报告不完整；未抓取的 URL 不会被记录为失效。`,
    howToFix:
      "减少页面数量后重新运行审计，或如果网站的内容和链接都在 HTML 中，则关闭“渲染 JavaScript”。只有实际渲染的页面才会计费。",
  },
  "crawl-credits-exhausted": {
    title: "抓取提前停止：达到费用上限",
    explanation:
      "此网站有很多页面需要使用高级渲染器，因此审计达到费用上限后停止。你只需为实际渲染的页面付费。",
    howToFix:
      "如果网站不依赖 JavaScript 展示内容，请关闭“渲染 JavaScript”后重新运行。",
  },
  "crawl-page-limit": {
    title: "抓取提前停止：页面数量上限",
    explanation:
      "审计在访问发现的全部 URL 之前达到了页面数量上限，因此此报告只覆盖网站的一部分。部分抓取不会检查孤岛页面。",
    howToFix:
      '增加页面数量上限后重新运行审计。如果已经是最大值，可为 "OpenSEO-Audit" 用户代理添加 robots.txt 规则，禁止不需要审计的部分（例如标签归档或筛选列表），让上限留给更重要的页面：https://seodeck.dev/docs/crawler',
  },
  "server-error": {
    title: "服务器错误 (5xx)",
    explanation:
      "页面返回 5xx 服务器错误。搜索引擎反复遇到服务器错误后会减少抓取，并可能将页面从索引中移除。",
    howToFix:
      "检查此 URL 的服务器日志并修复根本错误。如果页面已不存在，请返回 404/410，或重定向到相关页面，而不是继续报错。",
  },
  "broken-internal-link": {
    title: "内部链接失效",
    explanation:
      "此页面链接到一个返回错误状态（4xx/5xx）的内部 URL。失效链接浪费抓取预算、流失链接权重，也会让用户受挫，是最常见、最具破坏性的技术 SEO 问题之一。",
    howToFix:
      "把链接改为指向正确的有效 URL，或移除链接。如果目标页面已迁移，优先直接链接新 URL，而不是依赖重定向。",
  },
  "missing-title": {
    title: "缺少标题标签",
    explanation:
      "页面没有 <title>。标题是最强的页面相关性信号，也是搜索结果中显示的标题；缺少标题时，搜索引擎会自行生成，通常效果较差。",
    howToFix:
      "添加唯一且具描述性的 <title>，约 50–60 个字符，并包含页面的主要主题。",
  },
  "broken-page": {
    title: "页面返回错误 (4xx)",
    explanation:
      "此被抓取的 URL 返回客户端错误（例如 404）。如果它出现在站点地图或其他页面中，爬虫会持续浪费请求。",
    howToFix:
      "如果页面应该存在，请恢复它。如果页面已确定删除，请从站点地图和内部链接中移除，并考虑 301 重定向到最接近的有效页面。",
  },
  "duplicate-title": {
    title: "标题重复",
    explanation:
      "多个页面使用相同的标题标签。搜索引擎用标题区分页面；重复会让页面互相竞争，并降低点击率。",
    howToFix:
      "为每个页面编写描述其具体内容的唯一标题。模板页面请在模板中加入区分属性（名称、类别、地点）。",
  },
  "duplicate-meta-description": {
    title: "Meta 描述重复",
    explanation:
      "多个页面使用相同的 Meta 描述，搜索结果会显示相同摘要，用户无法区分页面。",
    howToFix:
      "为每个页面编写唯一的 Meta 描述；或者完全删除重复描述，让搜索引擎根据页面内容生成摘要，这比错误的重复描述更好。",
  },
  "duplicate-content": {
    title: "页面内容重复",
    explanation:
      "两个或更多 URL 提供字节级完全相同的可见文本。搜索引擎会选择一个版本索引并忽略其余版本，排名信号也会被分散。",
    howToFix:
      "合并重复内容：选择规范 URL，从其他页面添加 rel=canonical，并尽可能对重复 URL 做 301 重定向（常见原因：末尾斜杠变体、URL 参数、http/https 或 www 变体）。",
  },
  "missing-meta-description": {
    title: "缺少 Meta 描述",
    explanation:
      "页面没有 Meta 描述。搜索引擎会从页面文本中拼出摘要，通常吸引力较差，影响点击率。",
    howToFix: "添加约 70–160 个字符的 Meta 描述，概括页面内容并给出点击理由。",
  },
  "missing-h1": {
    title: "缺少 H1 标题",
    explanation:
      "页面没有 H1。H1 告诉用户和搜索引擎页面主题；缺少 H1 的页面主题清晰度通常较弱。",
    howToFix: "添加一个 H1，说明页面主要主题，并与标题标签保持一致。",
  },
  "multiple-h1": {
    title: "存在多个 H1 标题",
    explanation:
      "页面有多个 H1，会稀释主题信号，通常意味着模板错误（例如 Logo 和主标题都标记为 H1）。",
    howToFix:
      "为页面主标题保留一个 H1，把其他标题降为 H2/H3（Logo 等非标题元素则去掉标题标记）。",
  },
  "redirect-chain": {
    title: "重定向链",
    explanation:
      "到达最终页面需要两次或更多连续重定向。每一跳都会增加延迟、流失链接权重并消耗抓取预算；过长的重定向链可能根本不会被跟随。",
    howToFix:
      "让第一个 URL（以及所有内部链接）直接指向最终目标，最多只保留一次重定向。",
  },
  "redirect-loop": {
    title: "重定向循环",
    explanation:
      "此重定向最终指回自身，URL 永远无法解析。浏览器和爬虫会放弃并报错。",
    howToFix:
      "检查此 URL 的重定向规则并打破循环，让重定向链终止在真实的 200 页面上。",
  },
  "canonical-conflict": {
    title: "Canonical 信号冲突",
    explanation:
      "页面在 HTML <link rel=canonical> 和 HTTP Link 头中声明了不同的规范 URL。信号冲突时，搜索引擎会忽略两者并自行选择规范 URL。",
    howToFix:
      "选择一个规范 URL，并只在一个位置声明（最常见的是 HTML head）；移除或对齐另一处声明。",
  },
  "thin-content": {
    title: "内容单薄",
    explanation:
      "页面的可见文本非常少。内容单薄的页面很少获得排名，可能拉低整站质量评估；如果网站依赖客户端渲染，也可能说明纯 HTML 爬虫看不到内容。",
    howToFix:
      "用真正有用的内容扩充页面，或将其设为 noindex，或合并到更强的页面。如果内容存在但由 JavaScript 渲染，请确保使用服务端渲染或预渲染。",
  },
  "images-missing-alt": {
    title: "图片缺少替代文本",
    explanation:
      "页面上一张或多张图片缺少 alt 属性。替代文本是无障碍要求，也是搜索引擎理解图片的主要方式。",
    howToFix:
      '为有意义的图片添加描述性替代文本；纯装饰图片使用空 alt（alt=""）。',
  },
  "orphan-page": {
    title: "孤岛页面",
    explanation:
      "没有任何已抓取页面链接到此 URL，只能通过站点地图发现。没有内部链接的页面获得的抓取关注和内部链接权重都很少，用户也无法通过浏览找到它。",
    howToFix:
      "从相关页面链接到此页面（导航、相关内容、中心页），如果不应被索引，则从站点地图中移除。",
  },
  "no-outgoing-links": {
    title: "页面没有出站链接",
    explanation:
      "页面完全没有任何链接，是一个死胡同。流入的链接权重在这里停止，爬虫无路可走，用户只能按返回键。",
    howToFix:
      "添加指向相关页面、上级分类或首页的链接。如果页面导航由 JavaScript 渲染，请确保服务端渲染的 HTML 中也包含导航。",
  },
  "title-too-long": {
    title: "标题过长",
    explanation:
      "标题超过约 60 个字符，搜索结果会截断，结尾可能在短语中间被切掉。",
    howToFix: "将标题缩短到约 50–60 个字符，把最重要的词放在前面。",
  },
  "title-too-short": {
    title: "标题过短",
    explanation: "标题不足约 10 个字符，通常过于笼统，无法描述页面或吸引点击。",
    howToFix: "把标题扩展为描述性短语（约 30–60 个字符），说明页面提供的内容。",
  },
  "meta-description-too-long": {
    title: "Meta 描述过长",
    explanation: "Meta 描述超过约 160 个字符，搜索引擎会截断摘要。",
    howToFix: "将描述精简到约 70–160 个字符，同时保留核心信息和行动号召。",
  },
  "meta-description-too-short": {
    title: "Meta 描述过短",
    explanation:
      "Meta 描述不足约 70 个字符。过短的描述浪费搜索结果提供的摘要空间，搜索引擎也常忽略它，改用页面文本。",
    howToFix: "把描述扩展到约 70–160 个字符，概括页面内容并给出点击理由。",
  },
  "heading-order-skip": {
    title: "标题层级跳跃",
    explanation:
      "标题层级跳过级别（例如 H2 后直接出现 H4），会削弱无障碍工具和内容解析对文档结构的理解。",
    howToFix: "调整标题级别，使其逐级下降（H1 → H2 → H3），不要跳跃。",
  },
  "slow-response": {
    title: "服务器响应缓慢",
    explanation:
      "HTML 响应耗时超过 1.5 秒。缓慢的首字节时间会拖累所有下游性能指标，并降低大型网站的抓取频率。",
    howToFix:
      "检查此路由的服务器/数据库耗时和缓存；提供缓存或静态生成的 HTML 通常可以解决。",
  },
  "noindex-page": {
    title: "页面为 noindex",
    explanation:
      "页面要求搜索引擎不要索引它（通过 robots meta 标签或 X-Robots-Tag 头）。这通常是有意为之，此提示不是错误。",
    howToFix:
      "如果此页面应该获得排名，请移除 noindex 指令。如果是有意设置（后台、感谢页、筛选页），无需处理。",
  },
  "canonicalized-page": {
    title: "Canonical 指向其他 URL",
    explanation:
      "页面声明另一个 URL 为规范 URL，告诉搜索引擎改为索引那个 URL。有意为之（参数页、联合发布）时没问题；如果此页面本应获得排名，则是问题。",
    howToFix:
      "如果此页面应独立获得排名，请把 canonical 设为自身。否则无需处理。",
  },
  "deep-page": {
    title: "页面层级过深",
    explanation:
      "此页面距离首页有 5 次以上点击。层级较深的页面抓取频率更低，获得的链接权重也更少。",
    howToFix:
      "从更高层级的页面（中心页、分类页、导航）添加链接，缩短到达此页面的路径。",
  },
};
