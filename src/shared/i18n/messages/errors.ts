export const en = {
  "error.unauthenticated": "Please sign in and try again.",
  "error.authConfigMissing":
    "OpenSEO auth is not configured. Follow the README setup steps for Cloudflare Access.",
  "error.authConfigMissingEveryApp":
    "OpenSEO can't reach your Every App gateway for this right now. An owner or admin can check its setup with pnpm everyapp status.",
  "error.paymentRequired":
    "An active hosted subscription is required before you can use OpenSEO.",
  "error.paymentMethodRequired":
    "We couldn't charge a card on file. Add or update your card in the billing portal, then try again.",
  "error.paymentActionRequired":
    "Your bank needs more time or a confirmation for this charge. Check your balance in a minute; if nothing arrived, buy your first top-up with the Buy credits button, then turn on auto-reload.",
  "error.insufficientCredits":
    "You don't have enough credits for this. Upgrade your plan or buy more credits to keep going.",
  "error.forbidden": "You do not have access to this resource.",
  "error.notFound": "The requested resource was not found.",
  "error.auditCapacityReached":
    "You've reached audit capacity for your account. Delete old audits from your projects to start a new one.",
  "error.auditPageLimitExceeded":
    "Free plan audits are limited to {pages} pages. Upgrade to run larger audits.",
  "error.auditAlreadyRunning":
    "You've reached the limit of audits running at once. Wait for one to finish or delete it before starting another.",
  "error.auditRenderingUnavailable":
    "JavaScript rendering is not configured on this deployment. Ask your administrator to enable a renderer.",
  "error.auditRenderingUnavailableEveryApp":
    "JavaScript rendering isn't set up on your Every App gateway yet. An owner or admin sets it with pnpm everyapp secret set CONTEXT_API_KEY.",
  "error.validation": "Please check your input and try again.",
  "error.unknownLocation":
    "We couldn't find that city, county, or region. Pick a location from the list, or clear the field to search the whole country.",
  "error.crawlTargetBlocked":
    "This crawl target is blocked by security policy.",
  "error.backlinksBillingIssue":
    "The connected DataForSEO account has a billing or balance issue.",
  "error.aiSearchBillingIssue":
    "The connected DataForSEO account has a billing or balance issue.",
  "error.aiVisibility":
    "The AI visibility request could not be completed. Review the tracking settings and try again.",
  "error.dataforseoAuthFailed":
    "DataForSEO rejected the credentials. Check that DATAFORSEO_API_KEY is the base64 of your DataForSEO login:password, and that the DataForSEO account is verified and has API access. If you use TREG_API_TOKEN instead, check the token and its balance at treg.to.",
  "error.dataforseoAuthFailedEveryApp":
    "DataForSEO isn't set up on your Every App gateway yet, or rejected the key it holds. An owner or admin sets it with pnpm everyapp secret set DATAFORSEO_API_KEY, or TREG_API_TOKEN to use treg instead.",
  "error.rateLimited": "Too many requests. Please wait and try again.",
  "error.upstreamUnavailable":
    "The data provider is temporarily unavailable. Please retry in a moment.",
  "error.subrequestLimit":
    "Cloudflare stopped this at its limit on requests per run. On Workers Paid, redeploy OpenSEO to raise it.",
  "error.conflict": "This request conflicts with existing data.",
  "error.internalHosted":
    "Something went wrong on our end. Please try again, and contact support if it keeps happening.",
  "error.internalSelfHost":
    "Something went wrong. Please try again, or check the server logs for details.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "error.unauthenticated": "请登录后重试。",
  "error.authConfigMissing":
    "OpenSEO 尚未配置身份验证。请按照 README 中的 Cloudflare Access 设置步骤操作。",
  "error.authConfigMissingEveryApp":
    "OpenSEO 目前无法连接你的 Every App Gateway。所有者或管理员可以运行 pnpm everyapp status 检查其设置。",
  "error.paymentRequired": "需要有效的托管订阅才能使用 OpenSEO。",
  "error.paymentMethodRequired":
    "无法从已保存的银行卡扣款。请在账单门户中添加或更新银行卡，然后重试。",
  "error.paymentActionRequired":
    "银行需要更多时间或确认本次扣款。请稍后查看余额；如果仍未到账，请使用“购买额度”按钮购买首次充值，然后开启自动充值。",
  "error.insufficientCredits": "额度不足。升级方案或购买更多额度以继续。",
  "error.forbidden": "你无权访问此资源。",
  "error.notFound": "未找到请求的资源。",
  "error.auditCapacityReached":
    "你的账户已达到审计容量上限。请从项目中删除旧审计后再开始新的审计。",
  "error.auditPageLimitExceeded":
    "免费方案审计最多 {pages} 个页面。升级后可运行更大的审计。",
  "error.auditAlreadyRunning":
    "同时运行的审计数量已达上限。请等待一个审计完成或删除后再开始新的审计。",
  "error.auditRenderingUnavailable":
    "此部署未配置 JavaScript 渲染。请让管理员启用渲染器。",
  "error.auditRenderingUnavailableEveryApp":
    "你的 Every App Gateway 尚未设置 JavaScript 渲染。所有者或管理员可以运行 pnpm everyapp secret set CONTEXT_API_KEY 进行设置。",
  "error.validation": "请检查输入后重试。",
  "error.unknownLocation":
    "找不到该城市、县或地区。请从列表中选择位置，或清空字段以搜索整个国家。",
  "error.crawlTargetBlocked": "此抓取目标被安全策略阻止。",
  "error.backlinksBillingIssue": "已连接的 DataForSEO 账户存在账单或余额问题。",
  "error.aiSearchBillingIssue": "已连接的 DataForSEO 账户存在账单或余额问题。",
  "error.aiVisibility": "无法完成 AI 可见性请求。请检查跟踪设置后重试。",
  "error.dataforseoAuthFailed":
    "DataForSEO 拒绝了凭据。请确认 DATAFORSEO_API_KEY 是 DataForSEO 登录名:密码的 base64，并且 DataForSEO 账户已验证且具有 API 访问权限。如果你使用 TREG_API_TOKEN，请检查该令牌及其在 treg.to 的余额。",
  "error.dataforseoAuthFailedEveryApp":
    "你的 Every App Gateway 尚未设置 DataForSEO，或它持有的密钥被拒绝。所有者或管理员可以运行 pnpm everyapp secret set DATAFORSEO_API_KEY 进行设置，或使用 TREG_API_TOKEN 改用 treg。",
  "error.rateLimited": "请求过多。请稍后重试。",
  "error.upstreamUnavailable": "数据提供商暂时不可用。请稍后重试。",
  "error.subrequestLimit":
    "Cloudflare 在单次运行的请求上限处停止了此操作。使用 Workers Paid 时，请重新部署 OpenSEO 以提高上限。",
  "error.conflict": "此请求与现有数据冲突。",
  "error.internalHosted":
    "我们这边出了点问题。请重试；如果持续发生，请联系支持。",
  "error.internalSelfHost": "出了点问题。请重试，或查看服务器日志了解详情。",
};
