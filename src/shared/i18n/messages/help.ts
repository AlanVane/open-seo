export const en = {
  "help.commandCopied": "Command copied",
  "help.copyCommand": "Copy command",
  "help.getKey": "Get the key",
  "help.notOwner": "Not an owner or admin? Send this page to one.",
  "help.addToCloudflare": "Add it to Cloudflare Workers",
  "help.cfGoTo": "In Cloudflare, go to",
  "help.cfCompute": "Compute",
  "help.cfWorkers": "Workers & Pages",
  "help.cfOpenWorker": "and open your OpenSEO Worker.",
  "help.cfOpen": "Open",
  "help.cfSettings": "Settings",
  "help.cfVariablesBefore": "Go to",
  "help.cfVariables": "Variables & Secrets",
  "help.cfVariablesAfter": "and add a new secret named",
  "help.orTerminal": "Or set the same secret from your terminal:",
  "help.openrouter.title": "Set up your OpenRouter API key",
  "help.openrouter.introBefore": "OpenSEO needs the",
  "help.openrouter.introAfter":
    "secret before AI features like SAM, the in-app SEO agent, can run. It is optional — everything else in OpenSEO works without it.",
  "help.openrouter.everyAppIntro":
    "SAM, prompt suggestions and website research run on OpenRouter. On Every App the gateway holds the key once, for every app.",
  "help.openrouter.accountBefore": "Create an account at",
  "help.openrouter.accountAfter":
    "and add credits (pay-as-you-go, like DataForSEO).",
  "help.openrouter.keyBefore": "Go to",
  "help.openrouter.keyLink": "OpenRouter API Keys",
  "help.openrouter.keyAfter": 'and click "Create API Key".',
  "help.openrouter.saveBefore": "Save the key as the",
  "help.openrouter.saveAfter": "secret in your environment:",
  "help.openrouter.docker": "Docker self-hosting:",
  "help.openrouter.cloudflare":
    "Cloudflare: set it in the Workers UI (see below)",
  "help.openrouter.local": "Local development:",
  "help.openrouter.restart": "Restart OpenSEO.",
  "help.openrouter.ownerRuns":
    "An owner or admin runs this from the Every App checkout and pastes the key:",
  "help.openrouter.reload": "Reload OpenSEO.",
  "help.openrouter.dashboardPaste": "Paste your OpenRouter API key and save.",
  "help.openrouter.terminalPrompt":
    "Paste your OpenRouter API key when prompted.",
  "help.dataforseo.title": "Set up your DataForSEO API key",
  "help.dataforseo.introBefore": "OpenSEO needs the",
  "help.dataforseo.introAfter":
    "secret before keyword, domain, and SEO data workflows can run.",
  "help.dataforseo.everyAppIntro":
    "OpenSEO's keyword, domain, backlink and rank data comes from DataForSEO. On Every App the gateway holds the key once, for every app.",
  "help.dataforseo.requestBefore": "Go to",
  "help.dataforseo.requestLink": "DataForSEO API Access",
  "help.dataforseo.requestAfter": "and request API credentials by email.",
  "help.dataforseo.encode":
    "Base64 encode your DataForSEO login and API password in this format:",
  "help.dataforseo.saveBefore": "Save the output as the",
  "help.dataforseo.saveAfter": "secret in your environment.",
  "help.dataforseo.ownerRuns":
    "An owner or admin runs this from the Every App checkout and pastes the value:",
  "help.dataforseo.reload":
    "Reload OpenSEO: it uses the key on its next request.",
  "help.dataforseo.noAccountBefore": "No DataForSEO account? Create a team at",
  "help.dataforseo.noAccountLink": "treg",
  "help.dataforseo.noAccountAfter":
    ", which sells DataForSEO calls from a prepaid balance, and set its API token instead:",
  "help.dataforseo.dashboardPaste":
    "Paste the base64 value from the terminal command above and save.",
  "help.dataforseo.terminalBefore": "Use the base64 value of",
  "help.dataforseo.terminalAfter": "when prompted.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "help.commandCopied": "命令已复制",
  "help.copyCommand": "复制命令",
  "help.getKey": "获取密钥",
  "help.notOwner": "不是所有者或管理员？请将此页面发送给他们。",
  "help.addToCloudflare": "添加到 Cloudflare Workers",
  "help.cfGoTo": "在 Cloudflare 中，进入",
  "help.cfCompute": "Compute",
  "help.cfWorkers": "Workers & Pages",
  "help.cfOpenWorker": "并打开你的 OpenSEO Worker。",
  "help.cfOpen": "打开",
  "help.cfSettings": "设置",
  "help.cfVariablesBefore": "进入",
  "help.cfVariables": "变量和密钥",
  "help.cfVariablesAfter": "，添加一个新的密钥，名称为",
  "help.orTerminal": "或在终端中设置同一个密钥：",
  "help.openrouter.title": "设置 OpenRouter API 密钥",
  "help.openrouter.introBefore": "OpenSEO 需要",
  "help.openrouter.introAfter":
    "密钥才能运行 SAM 等 AI 功能。它是可选的——OpenSEO 的其他功能无需它也能正常工作。",
  "help.openrouter.everyAppIntro":
    "SAM、提示词建议和网站研究会使用 OpenRouter。在 Every App 上，网关会为所有应用保存一次密钥。",
  "help.openrouter.accountBefore": "在",
  "help.openrouter.accountAfter":
    "创建账号并充值（按量付费，和 DataForSEO 一样）。",
  "help.openrouter.keyBefore": "进入",
  "help.openrouter.keyLink": "OpenRouter API 密钥",
  "help.openrouter.keyAfter": "，点击“创建 API 密钥”。",
  "help.openrouter.saveBefore": "将密钥保存为环境中的",
  "help.openrouter.saveAfter": "密钥：",
  "help.openrouter.docker": "Docker 自托管：",
  "help.openrouter.cloudflare": "Cloudflare：在 Workers 界面中设置（见下文）",
  "help.openrouter.local": "本地开发：",
  "help.openrouter.restart": "重启 OpenSEO。",
  "help.openrouter.ownerRuns":
    "由所有者或管理员在 Every App 检出目录中运行以下命令，并粘贴密钥：",
  "help.openrouter.reload": "重新加载 OpenSEO。",
  "help.openrouter.dashboardPaste": "粘贴 OpenRouter API 密钥并保存。",
  "help.openrouter.terminalPrompt": "提示时粘贴 OpenRouter API 密钥。",
  "help.dataforseo.title": "设置 DataForSEO API 密钥",
  "help.dataforseo.introBefore": "OpenSEO 需要",
  "help.dataforseo.introAfter": "密钥才能运行关键词、域名和 SEO 数据工作流。",
  "help.dataforseo.everyAppIntro":
    "OpenSEO 的关键词、域名、外链和排名数据来自 DataForSEO。在 Every App 上，网关会为所有应用保存一次密钥。",
  "help.dataforseo.requestBefore": "进入",
  "help.dataforseo.requestLink": "DataForSEO API Access",
  "help.dataforseo.requestAfter": "，通过电子邮件申请 API 凭据。",
  "help.dataforseo.encode":
    "按以下格式对 DataForSEO 登录名和 API 密码进行 Base64 编码：",
  "help.dataforseo.saveBefore": "将输出保存为环境中的",
  "help.dataforseo.saveAfter": "密钥。",
  "help.dataforseo.ownerRuns":
    "由所有者或管理员在 Every App 检出目录中运行以下命令，并粘贴该值：",
  "help.dataforseo.reload": "重新加载 OpenSEO：它会在下一次请求时使用该密钥。",
  "help.dataforseo.noAccountBefore": "没有 DataForSEO 账号？可以在",
  "help.dataforseo.noAccountLink": "treg",
  "help.dataforseo.noAccountAfter":
    "创建一个团队，它从预付费余额中代售 DataForSEO 调用；改为设置它的 API 令牌：",
  "help.dataforseo.dashboardPaste": "粘贴上方终端命令输出的 Base64 值并保存。",
  "help.dataforseo.terminalBefore": "提示时使用",
  "help.dataforseo.terminalAfter": "的 Base64 值。",
};
