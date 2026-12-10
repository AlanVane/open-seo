export const en = {
  "everyApp.title": "Every App",
  "everyApp.moveTitle": "Move to Every App",
  "everyApp.moveDescription":
    "Get team sign-in and all your apps in one place. Every project, history and chat moves over intact.",
  "everyApp.about": "About Every App",
  "everyApp.moveSettings": "Move to Every App",
  "everyApp.moveDialogDescription":
    "Copies your projects and their history to OpenSEO on your Gateway. Nothing is removed here.",
  "everyApp.gatewayQuestion": "Do you already have an Every App Gateway?",
  "everyApp.gateway": "Gateway",
  "everyApp.setUpGateway": "Set up my Gateway",
  "everyApp.haveGateway": "I have a Gateway",
  "everyApp.done": "Done",
  "everyApp.stop": "Stop",
  "everyApp.getEveryApp": "Get Every App",
  "everyApp.createGateway": "Create your Gateway",
  "everyApp.needsPaid":
    "Needs Cloudflare Workers Paid and a domain on Cloudflare DNS.",
  "everyApp.comeBack": "Come back here",
  "everyApp.gatewayReady": "My Gateway is ready",
  "everyApp.installOnGateway": "Install OpenSEO on your Gateway",
  "everyApp.makeCode": "Make a transfer code",
  "everyApp.makeCodeBody":
    "In OpenSEO on your Gateway, open Settings and click Import from self-hosted OpenSEO.",
  "everyApp.pasteCode": "Paste the code here",
  "everyApp.moveMyData": "Move my data",
  "everyApp.phase.data": "Moving projects and history",
  "everyApp.phase.chats": "Moving SAM chats",
  "everyApp.phase.files": "Moving audit and export files",
  "everyApp.filesCount": "{count} files",
  "everyApp.keepOpen": "Keep this page open until it finishes.",
  "everyApp.success": "Your data is on Every App.",
  "everyApp.reconnectGoogle":
    "Everyone connects Google again there for Search Console and Analytics.",
  "everyApp.oldInstall":
    "This install still runs scheduled checks. Turn it off once you're happy with the move, or they'll run twice.",
  "everyApp.openGateway": "Open OpenSEO on your Gateway",
  "everyApp.importLabel": "Import from self-hosted OpenSEO",
  "everyApp.importDescription":
    "Bring over the projects, history and chats from an OpenSEO you host yourself.",
  "everyApp.import": "Import",
  "everyApp.importDialogDescription":
    "Copies its projects and their history here.",
  "everyApp.updateSelfHosted": "Update your self-hosted OpenSEO to v{version}",
  "everyApp.createCode": "Create a transfer code",
  "everyApp.transferCodeCopied": "Transfer code copied",
  "everyApp.copyTransferCode": "Copy transfer code",
  "everyApp.worksOnce": "Works once, for 24 hours.",
  "everyApp.createCodeButton": "Create code",
  "everyApp.moveRunning":
    "A move is already running. Try again once it finishes.",
  "everyApp.pasteInSelfHosted": "Paste it in your self-hosted OpenSEO",
  "everyApp.settingsPath": "Settings → Move to Every App → I have a Gateway",
  "everyApp.error.invalidCode":
    "That isn't a transfer code. Copy it again from OpenSEO on your Gateway.",
  "everyApp.error.codeRejected":
    "This code expired, was used or was replaced. Make a new one and try again.",
  "everyApp.error.versionMismatch":
    "This install and your Gateway run different OpenSEO versions. Update both to the latest release, then try again.",
  "everyApp.error.runningWork":
    "An audit or check is still running here. Try again once it finishes.",
  "everyApp.error.multipleOrganizations":
    "This install has more than one organization, and a move can only take one.",
  "everyApp.error.unreachable":
    "Couldn't reach OpenSEO on your Gateway. Check it's installed and up to date, then try again.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "everyApp.title": "Every App",
  "everyApp.moveTitle": "迁移到 Every App",
  "everyApp.moveDescription":
    "统一团队登录，并把所有应用放在一处。每个项目、历史记录和聊天都会完整迁移。",
  "everyApp.about": "关于 Every App",
  "everyApp.moveSettings": "迁移到 Every App",
  "everyApp.moveDialogDescription":
    "将项目和其历史记录复制到 Gateway 上的 OpenSEO，此处不会删除任何内容。",
  "everyApp.gatewayQuestion": "你已经有 Every App Gateway 吗？",
  "everyApp.gateway": "Gateway",
  "everyApp.setUpGateway": "设置我的 Gateway",
  "everyApp.haveGateway": "我有 Gateway",
  "everyApp.done": "完成",
  "everyApp.stop": "停止",
  "everyApp.getEveryApp": "获取 Every App",
  "everyApp.createGateway": "创建你的 Gateway",
  "everyApp.needsPaid":
    "需要 Cloudflare Workers 付费版，以及托管在 Cloudflare DNS 上的域名。",
  "everyApp.comeBack": "回到这里",
  "everyApp.gatewayReady": "我的 Gateway 已就绪",
  "everyApp.installOnGateway": "在 Gateway 上安装 OpenSEO",
  "everyApp.makeCode": "生成迁移码",
  "everyApp.makeCodeBody":
    "在 Gateway 上的 OpenSEO 中打开设置，点击“从自托管 OpenSEO 导入”。",
  "everyApp.pasteCode": "在此粘贴迁移码",
  "everyApp.moveMyData": "迁移我的数据",
  "everyApp.phase.data": "正在迁移项目和历史记录",
  "everyApp.phase.chats": "正在迁移 SAM 聊天",
  "everyApp.phase.files": "正在迁移审计和导出文件",
  "everyApp.filesCount": "{count} 个文件",
  "everyApp.keepOpen": "请保持此页面打开，直到完成。",
  "everyApp.success": "你的数据已在 Every App 上。",
  "everyApp.reconnectGoogle":
    "每个人都需要在那里重新连接 Google，以使用 Search Console 和 Analytics。",
  "everyApp.oldInstall":
    "此安装仍在运行计划检查。迁移完成后请关闭它，否则检查会运行两次。",
  "everyApp.openGateway": "在 Gateway 上打开 OpenSEO",
  "everyApp.importLabel": "从自托管 OpenSEO 导入",
  "everyApp.importDescription":
    "从你自行托管的 OpenSEO 带来项目、历史记录和聊天。",
  "everyApp.import": "导入",
  "everyApp.importDialogDescription": "将其项目和历史记录复制到这里。",
  "everyApp.updateSelfHosted": "将自托管 OpenSEO 更新到 v{version}",
  "everyApp.createCode": "生成迁移码",
  "everyApp.transferCodeCopied": "迁移码已复制",
  "everyApp.copyTransferCode": "复制迁移码",
  "everyApp.worksOnce": "仅可使用一次，24 小时内有效。",
  "everyApp.createCodeButton": "生成迁移码",
  "everyApp.moveRunning": "已有迁移正在运行。请完成后再试。",
  "everyApp.pasteInSelfHosted": "粘贴到你的自托管 OpenSEO 中",
  "everyApp.settingsPath": "设置 → 迁移到 Every App → 我有 Gateway",
  "everyApp.error.invalidCode":
    "这不是迁移码。请从 Gateway 上的 OpenSEO 重新复制。",
  "everyApp.error.codeRejected":
    "此迁移码已过期、已使用或已被替换。请生成新的迁移码后重试。",
  "everyApp.error.versionMismatch":
    "此安装与 Gateway 运行的 OpenSEO 版本不同。请将两者更新到最新版本后重试。",
  "everyApp.error.runningWork": "此处仍有审计或检查在运行。请完成后再试。",
  "everyApp.error.multipleOrganizations":
    "此安装有多个组织，一次迁移只能迁移一个。",
  "everyApp.error.unreachable":
    "无法访问 Gateway 上的 OpenSEO。请检查是否已安装并更新到最新版本，然后重试。",
};
