export const en = {
  "dashboard.onboarding.checklistAria": "Onboarding checklist",
  "dashboard.onboarding.title": "Get started",
  "dashboard.onboarding.description":
    "Research competitors and keywords, audit your site, and connect your tools.",
  "dashboard.onboarding.progress": "{done} of {total} done",
  "dashboard.onboarding.savedForLater": "{count} saved for later",
  "dashboard.onboarding.completed": "{count} completed",
  "dashboard.onboarding.restore": "Restore",
  "dashboard.onboarding.restoreAria": "Restore {label}",
  "dashboard.step.competitor.label": "Explore a competitor",
  "dashboard.step.competitor.detail":
    "Find topics and links worth learning from.",
  "dashboard.step.competitor.skip": "Skip for now",
  "dashboard.step.keywords.label": "Get keyword ideas",
  "dashboard.step.keywords.detail":
    "Start from one keyword and see what people search for.",
  "dashboard.step.keywords.skip": "Skip for now",
  "dashboard.step.audit.label": "Audit your site",
  "dashboard.step.audit.detail":
    "Crawl for broken links, missing tags, and indexability problems.",
  "dashboard.step.audit.skip": "Skip for now",
  "dashboard.step.mcp.label": "Connect your AI agent",
  "dashboard.step.mcp.detail":
    "Use OpenSEO inside Claude or your favorite agent.",
  "dashboard.step.mcp.skip": "Skip for now",
  "dashboard.step.skills.label": "Try OpenSEO skills",
  "dashboard.step.skills.detail": "Give your agent repeatable SEO workflows.",
  "dashboard.step.skills.skip": "Dismiss",
  "dashboard.step.team.label": "Invite a teammate",
  "dashboard.step.team.detail": "Share the work, or keep things solo for now.",
  "dashboard.step.team.skip": "Skip",
  "dashboard.step.project.label": "Working on multiple websites?",
  "dashboard.step.project.detail":
    "Create another project, or let your AI agent set up a list of sites.",
  "dashboard.step.project.skip": "I only need one project",
  "dashboard.delta.noEarlierData": "No earlier data",
  "dashboard.delta.noChange": "No change",
  "dashboard.delta.improved": "Improved by",
  "dashboard.delta.worse": "Worse by",
  "dashboard.freshness.showingSaved": "Showing saved results",
  "dashboard.freshness.couldNotUpdate": "Could not update.",
  "dashboard.freshness.addCredits": "Add credits",
  "dashboard.agent.useTitle": "Use OpenSEO in ChatGPT or Claude",
  "dashboard.agent.useDescription":
    "Research keywords and audit your site from the chatbot you already use.",
  "dashboard.agent.askTitle": "Ask {name} about your site",
  "dashboard.agent.askTitleFallback": "Ask your agent about your site",
  "dashboard.agent.tryPrompt": "Try: \u201c{prompt}\u201d",
  "dashboard.agent.myWebsite": "my website",
  "dashboard.agent.prompt":
    "Use OpenSEO to audit {domain} and tell me the 3 most important next steps.",
  "dashboard.agent.openIn": "Open in {name}",
  "dashboard.agent.copyPrompt": "Copy prompt",
  "dashboard.agent.promptCopied": "Prompt copied",
  "dashboard.agent.dismiss": "Dismiss chatbot card",
  "dashboard.setup.competitor.description":
    "Explore a competitor's domain to discover the topics they rank for and the websites linking to them.",
  "dashboard.setup.competitor.label": "Competitor website",
  "dashboard.setup.competitor.placeholder": "competitor.com",
  "dashboard.setup.competitor.submit": "Explore competitor",
  "dashboard.setup.keywords.description":
    "Start from one keyword that describes what you offer. You'll get related searches with volume and difficulty.",
  "dashboard.setup.keywords.label": "Seed keyword",
  "dashboard.setup.keywords.placeholder": "e.g. running shoes",
  "dashboard.setup.keywords.submit": "Get keyword ideas",
  "dashboard.setup.keywords.required": "Enter a keyword to start from",
  "dashboard.setup.audit.description":
    "Crawl your site to find broken links, missing tags, and pages search engines can't index. You can adjust the crawl size before it starts.",
  "dashboard.setup.audit.label": "Site URL",
  "dashboard.setup.audit.placeholder": "https://example.com",
  "dashboard.setup.audit.submit": "Set up audit",
  "dashboard.setup.permissionsChecking": "Checking workspace permissions...",
  "dashboard.setup.permissionsHelp":
    "Ask an organization owner or admin to help with this step.",
  "dashboard.setup.project.body":
    "Keep each website's research, rankings, and connections in its own project. Use the project switcher in the sidebar -> New project anytime.",
  "dashboard.setup.project.create": "Create another project",
  "dashboard.setup.project.agentTitle":
    "Have a list of websites? Let your agent set them up.",
  "dashboard.setup.project.agentLink": "Connect your agent",
  "dashboard.setup.project.agentBody":
    ", then paste this prompt with your list of websites.",
  "dashboard.setup.project.prompt":
    "Use OpenSEO to set up a separate project for each website below. List my existing projects first and reuse matches so you don't create duplicates. Set the country and language for each site, and ask me about anything missing.\n\nReplace this list with my websites:\n- Project name - website - country - language",
  "dashboard.setup.project.copyPrompt": "Copy project prompt",
  "dashboard.setup.project.promptCopied": "Project prompt copied",
  "dashboard.setup.team.body":
    "Bring a teammate into your workspace to share projects, research, and results.",
  "dashboard.setup.team.invite": "Invite a teammate",
  "dashboard.setup.skills.description":
    "Skills guide your agent through complete SEO workflows and save results as reports.",
  "dashboard.setup.skills.withChats":
    "Open a chat to check your skills setup and pick one to try.",
  "dashboard.setup.skills.withoutChats":
    "Paste this prompt into your agent to check your skills setup and pick one to try.",
  "dashboard.setup.skills.prompt":
    "Check whether I have the OpenSEO skills set up in this agent. If not, walk me through installing them using https://seodeck.dev/docs/skills/setup. Then recommend the single most useful OpenSEO skill to try first{site} and show me how to run it.",
  "dashboard.setup.skills.siteSuffix": " for {domain}",
  "dashboard.setup.skills.browse": "Browse skills",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "dashboard.onboarding.checklistAria": "上手清单",
  "dashboard.onboarding.title": "开始使用",
  "dashboard.onboarding.description":
    "研究竞品和关键词，审计你的网站，并连接你的工具。",
  "dashboard.onboarding.progress": "已完成 {done}/{total}",
  "dashboard.onboarding.savedForLater": "已暂存 {count} 项",
  "dashboard.onboarding.completed": "已完成 {count} 项",
  "dashboard.onboarding.restore": "恢复",
  "dashboard.onboarding.restoreAria": "恢复 {label}",
  "dashboard.step.competitor.label": "研究一个竞品",
  "dashboard.step.competitor.detail": "找到值得学习的话题和外链。",
  "dashboard.step.competitor.skip": "暂时跳过",
  "dashboard.step.keywords.label": "获取关键词灵感",
  "dashboard.step.keywords.detail": "从一个关键词出发，看看人们在搜什么。",
  "dashboard.step.keywords.skip": "暂时跳过",
  "dashboard.step.audit.label": "审计你的网站",
  "dashboard.step.audit.detail": "抓取死链、缺失标签和可索引性问题。",
  "dashboard.step.audit.skip": "暂时跳过",
  "dashboard.step.mcp.label": "连接你的 AI Agent",
  "dashboard.step.mcp.detail": "在 Claude 或你常用的 Agent 里使用 OpenSEO。",
  "dashboard.step.mcp.skip": "暂时跳过",
  "dashboard.step.skills.label": "试试 OpenSEO 技能",
  "dashboard.step.skills.detail": "让你的 Agent 拥有可重复的 SEO 工作流。",
  "dashboard.step.skills.skip": "关闭",
  "dashboard.step.team.label": "邀请一位队友",
  "dashboard.step.team.detail": "一起协作，或者先自己用。",
  "dashboard.step.team.skip": "跳过",
  "dashboard.step.project.label": "有多个网站？",
  "dashboard.step.project.detail":
    "再创建一个项目，或者让你的 AI Agent 帮你建一组站点。",
  "dashboard.step.project.skip": "我只需要一个项目",
  "dashboard.delta.noEarlierData": "没有更早的数据",
  "dashboard.delta.noChange": "没有变化",
  "dashboard.delta.improved": "提升",
  "dashboard.delta.worse": "下降",
  "dashboard.freshness.showingSaved": "正在显示已保存的结果",
  "dashboard.freshness.couldNotUpdate": "无法更新。",
  "dashboard.freshness.addCredits": "添加额度",
  "dashboard.agent.useTitle": "在 ChatGPT 或 Claude 中使用 OpenSEO",
  "dashboard.agent.useDescription":
    "在你常用的聊天机器人里研究关键词、审计网站。",
  "dashboard.agent.askTitle": "向 {name} 询问你的网站",
  "dashboard.agent.askTitleFallback": "向你的 Agent 询问你的网站",
  "dashboard.agent.tryPrompt": "试试：\u201c{prompt}\u201d",
  "dashboard.agent.myWebsite": "我的网站",
  "dashboard.agent.prompt":
    "使用 OpenSEO 审计 {domain}，告诉我最重要的 3 个下一步。",
  "dashboard.agent.openIn": "在 {name} 中打开",
  "dashboard.agent.copyPrompt": "复制提示词",
  "dashboard.agent.promptCopied": "提示词已复制",
  "dashboard.agent.dismiss": "关闭聊天机器人卡片",
  "dashboard.setup.competitor.description":
    "查看竞品域名，了解它们排名的话题以及链接到它们的网站。",
  "dashboard.setup.competitor.label": "竞品网站",
  "dashboard.setup.competitor.placeholder": "competitor.com",
  "dashboard.setup.competitor.submit": "研究竞品",
  "dashboard.setup.keywords.description":
    "从一个能描述你业务的关键词开始，你会看到相关搜索量和难度。",
  "dashboard.setup.keywords.label": "种子关键词",
  "dashboard.setup.keywords.placeholder": "例如：跑鞋",
  "dashboard.setup.keywords.submit": "获取关键词灵感",
  "dashboard.setup.keywords.required": "请输入一个起始关键词",
  "dashboard.setup.audit.description":
    "抓取你的网站，查找死链、缺失标签和搜索引擎无法索引的页面。开始前可以调整抓取规模。",
  "dashboard.setup.audit.label": "网站 URL",
  "dashboard.setup.audit.placeholder": "https://example.com",
  "dashboard.setup.audit.submit": "设置审计",
  "dashboard.setup.permissionsChecking": "正在检查工作区权限...",
  "dashboard.setup.permissionsHelp": "请让组织所有者或管理员协助完成此步骤。",
  "dashboard.setup.project.body":
    "每个网站的研究、排名和连接都放在各自的项目里。随时可以使用侧边栏的项目切换器 → 新建项目。",
  "dashboard.setup.project.create": "再创建一个项目",
  "dashboard.setup.project.agentTitle": "有一组网站？让你的 Agent 帮你建好。",
  "dashboard.setup.project.agentLink": "连接你的 Agent",
  "dashboard.setup.project.agentBody":
    "，然后把这段提示词和网站列表一起粘贴进去。",
  "dashboard.setup.project.prompt":
    "使用 OpenSEO 为下面每个网站建立独立项目。先列出我已有的项目并复用匹配项，避免重复创建。为每个站点设置国家和语言，缺少信息时问我。\n\n把下面的列表替换成我的网站：\n- 项目名称 - 网站 - 国家 - 语言",
  "dashboard.setup.project.copyPrompt": "复制项目提示词",
  "dashboard.setup.project.promptCopied": "项目提示词已复制",
  "dashboard.setup.team.body": "邀请队友加入工作区，一起共享项目、研究和结果。",
  "dashboard.setup.team.invite": "邀请队友",
  "dashboard.setup.skills.description":
    "技能会引导你的 Agent 完成完整的 SEO 工作流，并把结果保存为报告。",
  "dashboard.setup.skills.withChats": "打开聊天，检查技能配置并选一个试试。",
  "dashboard.setup.skills.withoutChats":
    "把这段提示词粘贴给你的 Agent，检查技能配置并选一个试试。",
  "dashboard.setup.skills.prompt":
    "检查我是否已在这个 Agent 中配置 OpenSEO 技能。如果没有，请按 https://seodeck.dev/docs/skills/setup 引导我安装。然后推荐一个最值得先试的 OpenSEO 技能{site}，并演示如何运行。",
  "dashboard.setup.skills.siteSuffix": "（针对 {domain}）",
  "dashboard.setup.skills.browse": "浏览技能",
};
