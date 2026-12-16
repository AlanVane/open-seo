export const en = {
  "lsSchedule.manualHint":
    "Rankings are only checked when you press Check rankings.",
  "lsSchedule.estimate.daily":
    "Each daily check: {searches} (up to {perCheck} · ~{monthly}/mo).",
  "lsSchedule.estimate.weekly":
    "Each weekly check: {searches} (up to {perCheck} · ~{monthly}/mo).",
  "lsSchedule.estimate.monthly":
    "Each monthly check: {searches} (up to {perCheck} · ~{monthly}/mo).",
  "lsSchedule.searchOne": "{count} search",
  "lsSchedule.searchMany": "{count} searches",
  "lsSchedule.searchesFormula": "{keywords} keywords × {points} points =",
  "lsSchedule.changesSaved": "Changes saved",
  "lsSchedule.perCheck": "Per check",
  "lsSchedule.estMonthly": "Est. monthly",
  "lsSchedule.keywordOne": "keyword",
  "lsSchedule.keywordMany": "keywords",
  "lsSchedule.upTo": "up to",
  "lsSchedule.checkOne": "{count} check",
  "lsSchedule.checkMany": "{count} checks",
  "lsSchedule.noKeywords": "Scheduled checks start once you add keywords.",
  "lsSchedule.saveError": "Could not save these settings.",
  "lsSchedule.citiesInCountry": "Cities in {country}, this project's country.",
  "lsSchedule.change": "Change",
  "lsSchedule.notice.pausedBody":
    "while our maps data provider recovers from an outage. They catch up on their own once it's back.",
  "lsSchedule.skip.title": "The last scheduled check was skipped.",
  "lsSchedule.skip.creditsBodyOne": "There weren't enough credits for it.",
  "lsSchedule.skip.creditsBodyMany": "There weren't enough credits for them.",
  "lsSchedule.skip.noKeywordsBody": "Add keywords to start checking rankings.",
  "lsSchedule.listSkip.titleOne": "{count} scheduled check was skipped.",
  "lsSchedule.listSkip.titleMany": "{count} scheduled checks were skipped.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "lsSchedule.manualHint": "只有点击“检查排名”时才会检查排名。",
  "lsSchedule.estimate.daily":
    "每日检查：{searches}（最多 {perCheck} · 约 {monthly}/月）。",
  "lsSchedule.estimate.weekly":
    "每周检查：{searches}（最多 {perCheck} · 约 {monthly}/月）。",
  "lsSchedule.estimate.monthly":
    "每月检查：{searches}（最多 {perCheck} · 约 {monthly}/月）。",
  "lsSchedule.searchOne": "{count} 次搜索",
  "lsSchedule.searchMany": "{count} 次搜索",
  "lsSchedule.searchesFormula": "{keywords} 个关键词 × {points} 个点 =",
  "lsSchedule.changesSaved": "更改已保存",
  "lsSchedule.perCheck": "每次检查",
  "lsSchedule.estMonthly": "预计每月",
  "lsSchedule.keywordOne": "个关键词",
  "lsSchedule.keywordMany": "个关键词",
  "lsSchedule.upTo": "最多",
  "lsSchedule.checkOne": "{count} 次检查",
  "lsSchedule.checkMany": "{count} 次检查",
  "lsSchedule.noKeywords": "添加关键词后才会开始计划检查。",
  "lsSchedule.saveError": "无法保存这些设置。",
  "lsSchedule.citiesInCountry": "{country}（此项目所在国家/地区）的城市。",
  "lsSchedule.change": "更改",
  "lsSchedule.notice.pausedBody":
    "地图数据提供方正在从中断中恢复。恢复后会自动补上检查。",
  "lsSchedule.skip.title": "上次计划检查被跳过。",
  "lsSchedule.skip.creditsBodyOne": "额度不足。",
  "lsSchedule.skip.creditsBodyMany": "额度不足。",
  "lsSchedule.skip.noKeywordsBody": "添加关键词以开始检查排名。",
  "lsSchedule.listSkip.titleOne": "{count} 个计划检查被跳过。",
  "lsSchedule.listSkip.titleMany": "{count} 个计划检查被跳过。",
};
