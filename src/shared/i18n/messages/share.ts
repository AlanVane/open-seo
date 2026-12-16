export const en = {
  "share.unavailableTitle": "Report unavailable",
  "share.missingTitle": "This report isn't shared.",
  "share.missingBody":
    "The link may have been turned off, or the report may have been deleted.",
  "share.archivedTitle": "This project has been archived.",
  "share.archivedBody": "Its reports are hidden until the owner restores it.",
  "share.madeWith": "Made with OpenSEO · Updated {when}",
  "share.share": "Share",
  "share.linkCopied": "Link copied",
  "share.copyFailed": "Copy failed",
  "share.try": "Try OpenSEO",
  "share.memberNotFound":
    "This report does not exist or you do not have access to it.",
  "share.signIn": "Sign in to read this report.",
  "share.memberArchived":
    "This project is archived, so its reports are hidden. Restore {name} to read them.",
  "share.invalidReportGrid":
    "This report has invalid rank grid data. Ask the author to correct it and save again.",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "share.unavailableTitle": "报告不可用",
  "share.missingTitle": "这份报告未分享。",
  "share.missingBody": "链接可能已关闭，或报告已被删除。",
  "share.archivedTitle": "此项目已归档。",
  "share.archivedBody": "在所有者恢复之前，其报告不会显示。",
  "share.madeWith": "由 OpenSEO 生成 · 更新于 {when}",
  "share.share": "分享",
  "share.linkCopied": "链接已复制",
  "share.copyFailed": "复制失败",
  "share.try": "试用 OpenSEO",
  "share.memberNotFound": "此报告不存在，或你没有访问权限。",
  "share.signIn": "请登录后阅读此报告。",
  "share.memberArchived":
    "此项目已归档，因此报告被隐藏。恢复 {name} 后即可阅读。",
  "share.invalidReportGrid": "此报告的排名网格数据无效。请作者修正后重新保存。",
};
