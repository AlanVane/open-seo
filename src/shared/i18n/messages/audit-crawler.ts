export const en = {
  "crawler.setupEveryApp": "An admin sets",
  "crawler.setupEveryAppAfter": "with",
  "crawler.setupSelfHost":
    "An admin sets CRAWLER_ACCESS_SECRET to at least 32 random characters in the deployment's environment, then redeploys.",
  "crawler.domainRequired": "Enter a domain.",
  "crawler.signatureInputRequired": "Enter Signature-Input.",
  "crawler.signatureExpired":
    "This signature has already expired. Create a new one in Shopify admin.",
  "crawler.signatureRequired": "Enter Signature.",
  "crawler.saved": "Crawler access saved for {host}",
  "crawler.wrongDomain":
    "This signature was created for {signedHost}, not {host}. In Shopify admin, create a signature for {host}.",
  "crawler.rejected":
    "Shopify won't accept this signature for {host}. Check that you created it for {host} and copied both values in full.",
  "crawler.notSetup": "Crawler access isn't set up yet.",
  "crawler.domain": "Domain",
  "crawler.domainPlaceholder": "store.example.com",
  "crawler.signatureInput": "Signature-Input",
  "crawler.signatureInputPlaceholder": "sig1=(...);expires=...",
  "crawler.signature": "Signature",
  "crawler.signaturePlaceholder": "sig1=:...:",
  "crawler.signatureHint":
    "Shopify also shows a Signature-Agent value. You don't need to paste it: OpenSEO sends it with every request.",
  "crawler.save": "Save signature",
  "shopify.limitedDespite": "Shopify limited this crawl despite your signature",
  "shopify.checkHostBefore": "To check that it was created for",
  "shopify.checkHostPaste": ", paste it again in",
  "shopify.checkHostAfter":
    ". If it was, Shopify is still throttling this store: run the audit again later or with fewer pages.",
  "shopify.savedFor": "Crawler access is saved for {host}",
  "shopify.runWithIt": "Run the audit again to crawl with it.",
  "shopify.setupFirst":
    "A signature can't be saved here until crawler access is set up.",
  "shopify.expiredTitle": "Your Shopify signature for this store has expired",
  "shopify.limitedTitle": "Shopify limited this crawl",
  "shopify.guide": "Shopify's crawler access guide",
  "shopify.expiredBody":
    "It ran out on {date}, so requests after that went out unsigned and Shopify limited them.",
  "shopify.expiredRenew":
    "Signatures can't be renewed: create a fresh one in Shopify admin and paste it below to replace the stored values.",
  "shopify.limitedBody":
    "Shopify rate-limits crawlers it hasn't authorized, so parts of this report are missing.",
  "shopify.ownerHint":
    "If you own this store, authorizing OpenSEO takes about a minute.",
  "shopify.step1":
    "In Shopify admin, go to Online Store → Preferences → Crawler access and click Create signature.",
  "shopify.step2": "Pick the domain {host} and an expiry (up to 3 months).",
  "shopify.step3": "Paste the two values below.",
  "shopify.refusedAll":
    "Shopify refused our crawler, so this audit couldn't reach any pages",
  "shopify.refusedCount": "Shopify refused our crawler on {count} {noun}",
  "shopify.runWithRender": "Run again with Render JavaScript",
  "shopify.runAgain": "Run again",
  "shopify.renderHelps":
    "Shopify lets a browser through where it limits a crawler, so rendering the pages usually gets them.",
  "shopify.projectSettings": "Project settings",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "crawler.setupEveryApp": "管理员可使用以下命令设置",
  "crawler.setupEveryAppAfter": "：",
  "crawler.setupSelfHost":
    "管理员需在部署环境中把 CRAWLER_ACCESS_SECRET 设置为至少 32 个随机字符，然后重新部署。",
  "crawler.domainRequired": "请输入域名。",
  "crawler.signatureInputRequired": "请输入 Signature-Input。",
  "crawler.signatureExpired": "此签名已过期，请在 Shopify 后台创建新签名。",
  "crawler.signatureRequired": "请输入 Signature。",
  "crawler.saved": "已保存 {host} 的爬虫访问权限",
  "crawler.wrongDomain":
    "此签名是为 {signedHost} 创建的，而不是 {host}。请在 Shopify 后台为 {host} 创建签名。",
  "crawler.rejected":
    "Shopify 不接受 {host} 的此签名。请确认它是为 {host} 创建的，并且两个值都完整复制。",
  "crawler.notSetup": "尚未设置爬虫访问权限。",
  "crawler.domain": "域名",
  "crawler.domainPlaceholder": "store.example.com",
  "crawler.signatureInput": "Signature-Input",
  "crawler.signatureInputPlaceholder": "sig1=(...);expires=...",
  "crawler.signature": "Signature",
  "crawler.signaturePlaceholder": "sig1=:...:",
  "crawler.signatureHint":
    "Shopify 还会显示 Signature-Agent 值。你不需要粘贴它：OpenSEO 会在每次请求时自动发送。",
  "crawler.save": "保存签名",
  "shopify.limitedDespite": "尽管提供了签名，Shopify 仍限制了本次抓取",
  "shopify.checkHostBefore": "请确认它是为以下域名创建的：",
  "shopify.checkHostPaste": "，并在项目设置中重新粘贴",
  "shopify.checkHostAfter":
    "。如果确认无误，说明 Shopify 仍在限制此商店：请稍后重试，或减少页面数量。",
  "shopify.savedFor": "已保存 {host} 的爬虫访问权限",
  "shopify.runWithIt": "重新运行审计即可使用该权限。",
  "shopify.setupFirst": "在设置爬虫访问权限之前，无法在此保存签名。",
  "shopify.expiredTitle": "此商店的 Shopify 签名已过期",
  "shopify.limitedTitle": "Shopify 限制了本次抓取",
  "shopify.guide": "Shopify 爬虫访问指南",
  "shopify.expiredBody":
    "签名于 {date} 过期，因此之后的请求未签名，Shopify 对其进行了限制。",
  "shopify.expiredRenew":
    "签名无法续期：请在 Shopify 后台创建新签名，并粘贴到下方替换已保存的值。",
  "shopify.limitedBody":
    "Shopify 会对未授权的爬虫限流，因此此报告缺少部分内容。",
  "shopify.ownerHint": "如果你拥有此商店，授权 OpenSEO 大约只需一分钟。",
  "shopify.step1":
    "在 Shopify 后台进入“在线商店 → 偏好设置 → 爬虫访问”，点击“创建签名”。",
  "shopify.step2": "选择域名 {host} 和有效期（最多 3 个月）。",
  "shopify.step3": "粘贴下方的两个值。",
  "shopify.refusedAll":
    "Shopify 拒绝了我们的爬虫，因此本次审计无法访问任何页面",
  "shopify.refusedCount": "Shopify 在 {count} {noun}上拒绝了我们的爬虫",
  "shopify.runWithRender": "开启 JavaScript 渲染后重新运行",
  "shopify.runAgain": "重新运行",
  "shopify.renderHelps":
    "Shopify 会放行浏览器而限制爬虫，因此渲染页面通常可以获取内容。",
  "shopify.projectSettings": "项目设置",
};
