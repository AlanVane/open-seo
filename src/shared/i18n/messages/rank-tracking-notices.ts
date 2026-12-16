export const en = {
  "rank.notice.pausedTitle": "Scheduled checks are paused",
  "rank.notice.pausedBody":
    "while our rankings data provider recovers from an outage. They catch up on their own once it's back.",
  "rank.notice.queuedOneTitle": "A scheduled check is queued.",
  "rank.notice.queuedOneBody":
    "It will start on its own when we have capacity.",
  "rank.notice.queuedManyTitle": "{count} scheduled checks are queued.",
  "rank.notice.queuedManyBody":
    "They will start on their own when we have capacity.",
  "rank.notice.freeTitle": "Positions aren't checked on the free plan.",
  "rank.notice.staleTitle": "This check stopped responding.",
  "rank.notice.staleBody": "You can start a new one to replace it.",
  "rank.notice.delayedTitle": "This check is delayed",
  "rank.notice.delayedBody":
    "because our search data provider is slow. We keep waiting for up to 6 hours, and you can leave this page.",
  "rank.notice.slowTitle": "This check takes about an hour",
  "rank.notice.slowBody":
    "because Google's results have been unreliable lately. You can leave this page while it runs.",
  "rank.notice.failedCreditsTitle": "Your last rank check didn't run.",
  "rank.notice.failedCreditsBody": "There weren't enough credits for it.",
  "rank.notice.failedTitle": "Your last rank check didn't run.",
  "rank.notice.unsupportedLocationBody":
    "Google doesn't return rankings for this tracker's country. Edit the tracker and choose another country.",
  "rank.notice.delayedFailedTitle": "We couldn't finish your last check.",
  "rank.notice.delayedFailedBody":
    "Our search data provider didn't return Google's results within 6 hours. Please try again later.",
  "rank.notice.unreliableBody":
    "Google's results have been unreliable for all rank trackers lately. Please try again later.",
  "rank.notice.incompleteTitle": "Some keywords couldn't be checked.",
  "rank.notice.incompleteBody":
    "Google's results have been unreliable for all rank trackers lately, so these show their last known position.",
  "rank.notice.readWhatChanged": "Read what changed",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "rank.notice.pausedTitle": "计划检查已暂停",
  "rank.notice.pausedBody":
    "排名数据提供方正在从中断中恢复。恢复后会自动补上检查。",
  "rank.notice.queuedOneTitle": "有一个计划检查正在排队。",
  "rank.notice.queuedOneBody": "有容量时会自动开始。",
  "rank.notice.queuedManyTitle": "有 {count} 个计划检查正在排队。",
  "rank.notice.queuedManyBody": "有容量时会自动开始。",
  "rank.notice.freeTitle": "免费方案不检查排名。",
  "rank.notice.staleTitle": "这次检查停止响应了。",
  "rank.notice.staleBody": "你可以开始新的检查来替换它。",
  "rank.notice.delayedTitle": "这次检查延迟了",
  "rank.notice.delayedBody":
    "因为搜索数据提供方响应缓慢。我们会继续等待最多 6 小时，你可以离开此页面。",
  "rank.notice.slowTitle": "这次检查大约需要一小时",
  "rank.notice.slowBody":
    "因为 Google 的结果最近不稳定。检查运行期间你可以离开此页面。",
  "rank.notice.failedCreditsTitle": "上次排名检查没有运行。",
  "rank.notice.failedCreditsBody": "额度不足。",
  "rank.notice.failedTitle": "上次排名检查没有运行。",
  "rank.notice.unsupportedLocationBody":
    "Google 不返回此跟踪器所在国家/地区的排名。请编辑跟踪器并选择其他国家/地区。",
  "rank.notice.delayedFailedTitle": "无法完成上次检查。",
  "rank.notice.delayedFailedBody":
    "搜索数据提供方在 6 小时内没有返回 Google 结果。请稍后重试。",
  "rank.notice.unreliableBody":
    "最近所有排名跟踪器都遇到 Google 结果不稳定的问题。请稍后重试。",
  "rank.notice.incompleteTitle": "部分关键词无法检查。",
  "rank.notice.incompleteBody":
    "最近所有排名跟踪器都遇到 Google 结果不稳定的问题，因此这些关键词显示上次已知排名。",
  "rank.notice.readWhatChanged": "查看发生了什么",
};
