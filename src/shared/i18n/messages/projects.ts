export const en = {
  "projects.switch": "Switch project",
  "projects.select": "Select project",
  "projects.settings": "Project settings",
  "projects.find": "Find project…",
  "projects.filter": "Filter projects",
  "projects.noMatch": "No projects match.",
  "projects.new": "New project",
  "projects.manage": "Manage projects",
  "projects.created": "Project created",
  "projects.nameRequired": "Project name is required",
  "projects.invalidDomain": "Enter a valid domain, like acme.com.",
  "projects.conflictDefault":
    'A project named "Default" with no domain already exists. Pick a different name or add a domain.',
  "projects.name": "Name",
  "projects.namePlaceholder": "Acme Inc.",
  "projects.website": "Website",
  "projects.optional": "optional",
  "projects.websiteHelpEveryApp":
    "Adding your website starts a 50-page site audit.",
  "projects.websiteHelpHosted":
    "Adding your website starts a 50-page scan with JavaScript rendering. Rendering uses your credits.",
  "projects.marketHint":
    "Keyword, SERP, and domain data uses this country and language unless a call asks for a different one. Change it later in project settings.",
  "projects.create": "Create project",
  "projects.noneTitle": "No projects yet",
  "projects.noneDescription":
    "You don't have access to any projects in this organization. Ask an admin to add you to one.",
  "projects.redirectingBilling":
    "Redirecting you to billing so you can start a hosted subscription.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "projects.switch": "切换项目",
  "projects.select": "选择项目",
  "projects.settings": "项目设置",
  "projects.find": "查找项目…",
  "projects.filter": "筛选项目",
  "projects.noMatch": "没有匹配的项目。",
  "projects.new": "新建项目",
  "projects.manage": "管理项目",
  "projects.created": "项目已创建",
  "projects.nameRequired": "请输入项目名称",
  "projects.invalidDomain": "请输入有效域名，例如 acme.com。",
  "projects.conflictDefault":
    "已经存在一个名为“Default”且没有域名的项目。请换一个名称或添加域名。",
  "projects.name": "名称",
  "projects.namePlaceholder": "Acme Inc.",
  "projects.website": "网站",
  "projects.optional": "可选",
  "projects.websiteHelpEveryApp": "添加网站后会启动一次 50 页的站点审计。",
  "projects.websiteHelpHosted":
    "添加网站后会启动一次 50 页的 JavaScript 渲染扫描。渲染会消耗你的额度。",
  "projects.marketHint":
    "除非某次调用另行指定，关键词、SERP 和域名数据默认使用这个国家和语言。之后可以在项目设置中修改。",
  "projects.create": "创建项目",
  "projects.noneTitle": "还没有项目",
  "projects.noneDescription":
    "你在当前组织中没有可访问的项目。请联系管理员将你加入项目。",
  "projects.redirectingBilling": "正在跳转到账单页面，以便你开始托管订阅。",
};
