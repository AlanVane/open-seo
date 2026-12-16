export const en = {
  "auditSchedule.configure": "Configure schedule",
  "auditSchedule.reviewSettings": "Review settings",
  "auditSchedule.retrySchedule": "Retry schedule",
  "auditSchedule.reloadSchedule": "Reload schedule",
  "auditSchedule.manualStops":
    "Switching to manual stops future audits. Audits in progress will finish.",
  "auditSchedule.manualOnly": "Audits run only when you start one.",
  "auditSchedule.freeLowerLimit":
    "To save on the free plan, lower the limit to {max} pages.",
  "auditSchedule.automaticPaid": "Automatic audits start on a paid plan.",
  "auditSchedule.largeSlow": "Large audits can slow down your site.",
  "auditSchedule.unitsPerAudit": "{count} units per audit",
  "auditSchedule.onlyAvailable": "Only {count} available",
  "auditSchedule.available": "{count} available",
  "auditSchedule.perAuditCost": "{cost} per audit",
  "auditSchedule.perAuditCostUpTo": "Up to {cost} per audit",
  "auditSchedule.pagesPerAudit": "Up to {pages} pages per audit.",
  "auditSchedule.pagesPerAuditWithProviders":
    "Up to {pages} pages per audit. Your providers bill you directly for optional checks.",
  "auditSchedule.staleError":
    "The schedule changed while you were editing. Reload it to review the latest settings.",
  "auditSchedule.saveError": "Couldn't save the schedule.",
  "auditSchedule.loadError": "Couldn't load the schedule.",
  "auditSchedule.otherRunning":
    "Another audit is running. We'll try again when it finishes.",
  "auditSchedule.savedPaid":
    "Your schedule is saved. Automatic audits start on a paid plan.",
  "auditSchedule.paused":
    "Scheduled audits are paused. We'll catch up when scheduling resumes.",
  "auditSchedule.noRoom":
    "There's no room for the next audit. Lower the page limit or ask an admin to delete old audits.",
  "auditSchedule.reviewAudits": "Review audits",
  "auditSchedule.waiting":
    "This audit is waiting to start. We'll try again automatically.",
  "auditSchedule.skippedCredits":
    "We skipped the last scheduled audit because there weren't enough credits.",
  "auditSchedule.skippedCapacity":
    "We skipped the last scheduled audit because your workspace was full.",
  "auditSchedule.skippedFree":
    "We skipped the last scheduled audit because the workspace was on the free plan.",
  "auditSchedule.skipRenderer":
    "The last audit couldn't start because JavaScript rendering is unavailable.",
  "auditSchedule.skipProvider":
    "The last audit couldn't start because Lighthouse needs a DataForSEO connection.",
  "auditSchedule.skipSettings":
    "We skipped the last audit. Check the URL and crawl settings.",
  "auditSchedule.skipStart":
    "We couldn't start the last scheduled audit. Use Start audit to run one now.",
  "auditSchedule.nextAudit": "Next audit {date}",
  "auditSchedule.auditUnitsAvailable":
    "{remaining} of {limit} audit units available",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "auditSchedule.configure": "配置计划",
  "auditSchedule.reviewSettings": "查看设置",
  "auditSchedule.retrySchedule": "重试计划",
  "auditSchedule.reloadSchedule": "重新加载计划",
  "auditSchedule.manualStops":
    "切换到手动会停止以后的审计。正在进行的审计会完成。",
  "auditSchedule.manualOnly": "只有你启动审计时才会运行。",
  "auditSchedule.freeLowerLimit":
    "要在免费方案中保存此计划，请将页面上限降低到 {max} 个页面。",
  "auditSchedule.automaticPaid": "自动审计需要付费方案才能运行。",
  "auditSchedule.largeSlow": "大型审计可能会拖慢你的网站。",
  "auditSchedule.unitsPerAudit": "每次审计 {count} 个审计单位",
  "auditSchedule.onlyAvailable": "仅剩 {count} 个可用",
  "auditSchedule.available": "可用 {count} 个",
  "auditSchedule.perAuditCost": "每次审计 {cost}",
  "auditSchedule.perAuditCostUpTo": "每次审计最高 {cost}",
  "auditSchedule.pagesPerAudit": "每次审计最多 {pages} 个页面。",
  "auditSchedule.pagesPerAuditWithProviders":
    "每次审计最多 {pages} 个页面。可选检查由你的服务商直接向你收费。",
  "auditSchedule.staleError":
    "你编辑期间计划已发生变化。请重新加载以查看最新设置。",
  "auditSchedule.saveError": "无法保存计划。",
  "auditSchedule.loadError": "无法加载计划。",
  "auditSchedule.otherRunning": "另一个审计正在运行。它完成后我们会重试。",
  "auditSchedule.savedPaid": "你的计划已保存。自动审计需要付费方案才能运行。",
  "auditSchedule.paused": "计划审计已暂停。恢复计划后我们会补上。",
  "auditSchedule.noRoom":
    "没有空间进行下次审计。请降低页面上限或请管理员删除旧审计。",
  "auditSchedule.reviewAudits": "查看审计",
  "auditSchedule.waiting": "此审计正在等待开始。我们会自动重试。",
  "auditSchedule.skippedCredits": "由于额度不足，我们跳过了上次计划审计。",
  "auditSchedule.skippedCapacity":
    "由于你的工作区已满，我们跳过了上次计划审计。",
  "auditSchedule.skippedFree":
    "由于工作区使用的是免费方案，我们跳过了上次计划审计。",
  "auditSchedule.skipRenderer":
    "上次审计无法开始，因为 JavaScript 渲染不可用。",
  "auditSchedule.skipProvider":
    "上次审计无法开始，因为 Lighthouse 需要连接 DataForSEO。",
  "auditSchedule.skipSettings": "我们跳过了上次审计。请检查 URL 和抓取设置。",
  "auditSchedule.skipStart":
    "无法开始上次计划审计。请使用“开始审计”立即运行一次。",
  "auditSchedule.nextAudit": "下次审计 {date}",
  "auditSchedule.auditUnitsAvailable":
    "{limit} 个审计单位中有 {remaining} 个可用",
};
