import {
  CRAWL_STOP_ISSUE_TYPES,
  type IssueSeverity,
} from "@/shared/audit-issues";
import { getClientLocale } from "@/client/i18n/getClientT";
import type { Locale } from "@/shared/i18n";
import {
  describeIssue,
  type IssueGroup,
} from "@/client/features/audit/results/issueData";
import type { AuditIssueRow } from "@/client/features/audit/results/types";

/*
 * Prompts that hand audit issues to an AI coding agent. Plain text that needs
 * no knowledge of OpenSEO: the site, the issue, what it means, how to fix it,
 * where it is, and what to do.
 */

/** Pages listed per issue type in the whole-audit prompt. */
export const AUDIT_PROMPT_PAGES = 25;
/** Pages listed in a one-issue prompt; more would bury the instructions. */
export const ISSUE_PROMPT_PAGES = 1_000;

type PromptAudit = {
  projectId: string;
  auditId: string;
  /** The site, as the host most crawled pages were on. */
  canonicalHost: string;
  pageCount: number;
};
type PromptRow = Pick<AuditIssueRow, "pageUrl" | "issueType" | "detailsJson">;
type PromptIssue = { group: IssueGroup; rows: PromptRow[] };

const SEVERITY_NAME: Record<IssueSeverity, string> = {
  critical: "Critical",
  warning: "Warning",
  info: "Notice",
};

const SEVERITY_NAME_ZH: Record<IssueSeverity, string> = {
  critical: "严重",
  warning: "警告",
  info: "提示",
};

const CRAWL_STOPS: readonly string[] = CRAWL_STOP_ISSUE_TYPES;

/** The crawl stopped early: context for the report, nothing to fix on the site. */
export const isCrawlStop = (issueType: string) =>
  CRAWL_STOPS.includes(issueType);

const PROMPT_COPY = {
  en: {
    severity: SEVERITY_NAME,
    count: (n: number, one: string, many = `${one}s`) =>
      `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`,
    severityLine: (label: string, total: number, types: number) =>
      `- ${label}: ${
        types === 0
          ? "none"
          : `${total.toLocaleString("en-US")} ${total === 1 ? "issue" : "issues"} of ${types} ${types === 1 ? "type" : "types"}`
      }`,
    crawlNote: (reason: string, detail: string | null) =>
      `The crawl stopped early (${reason}${detail ? `: ${detail}` : ""}), so this covers part of the site.`,
    morePages: (n: number) =>
      `- and ${n.toLocaleString("en-US")} ${n === 1 ? "more page" : "more pages"}`,
    fullList: (audit: PromptAudit) =>
      `If you have the OpenSEO MCP connected, get_audit_issues with projectId "${audit.projectId}" and auditId "${audit.auditId}" returns every affected page (it calls notices "info").`,
    issuePrompt: (audit: PromptAudit, group: IssueGroup) => [
      `Fix an SEO issue that a site audit found on ${audit.canonicalHost}.`,
      "",
      `Issue: ${group.title}`,
      `Severity: ${SEVERITY_NAME[group.severity].toLowerCase()} (the audit rates issues critical, warning or notice)`,
      `Affected: ${group.count.toLocaleString("en-US")} of the ${PROMPT_COPY.en.count(audit.pageCount, "page")} crawled`,
      "",
      "What it means:",
      group.explanation,
      "",
      "How to fix:",
      group.howToFix,
      "",
      "Affected pages:",
    ],
    whatToDo: [
      "What to do:",
      "1. Find where these pages' content or templates live: in this codebase, or in the CMS if the site uses one.",
      "2. Fix the cause at the source. If the pages share a template, layout or pattern, change it once instead of editing each page.",
      "3. Afterwards, check each page's rendered HTML (run the site locally if you can) and confirm the issue is gone.",
      "4. Tell me what you changed, and anything you couldn't fix from here.",
    ],
    auditPromptHead: (audit: PromptAudit) => [
      `Help me fix the SEO issues a site audit found on ${audit.canonicalHost}.`,
      "",
      "Before you change anything, ask me which severity levels to work on:",
      "- Critical issues are almost always worth fixing.",
      "- Warnings usually are.",
      "- Notices are lower severity and not always worth fixing. Whether each one matters depends on the site, so check each against this website before spending effort on it.",
      "Recommend a starting set based on the counts below, then wait for my answer.",
      "",
      `What the audit found on the ${PROMPT_COPY.en.count(audit.pageCount, "page")} it crawled:`,
    ],
    severityLabels: {
      critical: "Critical",
      warning: "Warnings",
      info: "Notices",
    },
    stopped:
      "The audit stopped before it finished, so this covers the pages it reached.",
    auditSteps: [
      "Then, for each issue type I pick:",
      "1. Find where the affected pages' content or templates live: in this codebase, or in the CMS if the site uses one.",
      "2. Fix the cause at the source. A change to a shared template or layout beats editing pages one by one.",
      "3. Afterwards, check the affected pages' rendered HTML (run the site locally if you can) and confirm the issue is gone.",
      "When you're done, tell me what you changed, and anything you skipped or couldn't fix.",
      "",
    ],
    maxPages: (pages: number) => `Each list below shows up to ${pages} pages.`,
    groupHeading: (severity: IssueSeverity, title: string, count: string) =>
      `## ${SEVERITY_NAME[severity]}: ${title} (${count})`,
    whatItMeans: "What it means:",
    howToFix: "How to fix:",
    pages: "Pages:",
  },
  "zh-CN": {
    severity: SEVERITY_NAME_ZH,
    count: (n: number, one: string, many = "") =>
      `${n.toLocaleString("en-US")} ${many || one}`,
    severityLine: (label: string, total: number, types: number) =>
      `- ${label}：${
        types === 0
          ? "无"
          : `${total.toLocaleString("en-US")} 个问题，共 ${types} 种类型`
      }`,
    crawlNote: (reason: string, detail: string | null) =>
      `抓取提前停止（${reason}${detail ? `：${detail}` : ""}），因此本报告只覆盖了网站的一部分。`,
    morePages: (n: number) => `- 还有 ${n.toLocaleString("en-US")} 个页面`,
    fullList: (audit: PromptAudit) =>
      `如果你连接了 OpenSEO MCP，使用 projectId "${audit.projectId}" 和 auditId "${audit.auditId}" 调用 get_audit_issues 会返回每一个受影响的页面（它把提示称为 "info"）。`,
    issuePrompt: (audit: PromptAudit, group: IssueGroup) => [
      `修复站点审计在 ${audit.canonicalHost} 上发现的一个 SEO 问题。`,
      "",
      `问题：${group.title}`,
      `严重程度：${SEVERITY_NAME_ZH[group.severity]}（审计把问题分为严重、警告或提示）`,
      `受影响：已抓取的 ${PROMPT_COPY["zh-CN"].count(audit.pageCount, "页面", "个页面")} 中有 ${group.count.toLocaleString("en-US")} 个`,
      "",
      "含义：",
      group.explanation,
      "",
      "修复方法：",
      group.howToFix,
      "",
      "受影响的页面：",
    ],
    whatToDo: [
      "要做什么：",
      "1. 找到这些页面的内容或模板在哪里：在这个代码库里，或者如果网站用了 CMS，就在 CMS 里。",
      "2. 从源头修复原因。如果这些页面共享同一个模板、布局或模式，改一次即可，不要逐页修改。",
      "3. 之后检查每个页面的渲染后 HTML（如果可以，在本地运行网站），确认问题已经消失。",
      "4. 告诉我你改了什么，以及有哪些无法在这里修复。",
    ],
    auditPromptHead: (audit: PromptAudit) => [
      `帮我修复站点审计在 ${audit.canonicalHost} 上发现的 SEO 问题。`,
      "",
      "动手修改之前，先问我先从哪些严重程度开始：",
      "- 严重问题几乎总是值得修复。",
      "- 警告通常值得修复。",
      "- 提示的严重程度较低，不一定值得修复。每一条是否重要取决于网站，所以在花时间之前先对照这个网站逐条检查。",
      "根据下面的数量推荐一个起始范围，然后等我的回答。",
      "",
      `这次审计抓取的 ${PROMPT_COPY["zh-CN"].count(audit.pageCount, "页面", "个页面")} 上发现了：`,
    ],
    severityLabels: { critical: "严重", warning: "警告", info: "提示" },
    stopped: "审计在完成前就停止了，因此这里只覆盖它抓到的页面。",
    auditSteps: [
      "然后，对我选中的每个问题类型：",
      "1. 找到受影响的页面内容或模板在哪里：在这个代码库里，或者如果网站用了 CMS，就在 CMS 里。",
      "2. 从源头修复原因。修改共享模板或布局，比逐页编辑更有效。",
      "3. 之后检查受影响页面的渲染后 HTML（如果可以，在本地运行网站），确认问题已经消失。",
      "完成后告诉我你改了什么，以及哪些跳过了或没能修复。",
      "",
    ],
    maxPages: (pages: number) => `下面的每个列表最多展示 ${pages} 个页面。`,
    groupHeading: (severity: IssueSeverity, title: string, count: string) =>
      `## ${SEVERITY_NAME_ZH[severity]}：${title}（${count}）`,
    whatItMeans: "含义：",
    howToFix: "修复方法：",
    pages: "页面：",
  },
} as const;

function pageLines(
  rows: PromptRow[],
  total: number,
  audit: PromptAudit,
  locale: Locale,
) {
  const copy = PROMPT_COPY[locale];
  const lines = rows.flatMap((row) => {
    const detail = describeIssue(
      row.issueType,
      row.detailsJson,
      audit.canonicalHost,
      locale,
    );
    return detail
      ? [`- ${row.pageUrl}`, `  ${detail.replaceAll(" ", " ")}`]
      : [`- ${row.pageUrl}`];
  });
  const more = total - rows.length;
  if (more > 0) lines.push(copy.morePages(more));
  return lines;
}

/** One issue type, for an agent to fix at its source. */
export function issuePrompt(
  audit: PromptAudit,
  group: IssueGroup,
  rows: PromptRow[],
  locale: Locale = getClientLocale(),
) {
  const shown = rows.slice(0, ISSUE_PROMPT_PAGES);
  const copy = PROMPT_COPY[locale];
  return [
    ...copy.issuePrompt(audit, group),
    ...pageLines(shown, group.count, audit, locale),
    ...(group.count > shown.length ? [copy.fullList(audit)] : []),
    "",
    ...copy.whatToDo,
  ].join("\n");
}

/** Every issue type in the audit; the agent asks which severities to fix first. */
export function auditPrompt(
  audit: PromptAudit,
  issues: PromptIssue[],
  stoppedEarly: boolean,
  locale: Locale = getClientLocale(),
) {
  const copy = PROMPT_COPY[locale];
  const toFix = issues.filter((issue) => !isCrawlStop(issue.group.issueType));
  const severityLine = (severity: IssueSeverity, label: string) => {
    const types = toFix.filter((issue) => issue.group.severity === severity);
    const total = types.reduce((sum, issue) => sum + issue.group.count, 0);
    return copy.severityLine(label, total, types.length);
  };
  // The crawl's own limits, as one sentence each: "page limit: 10 pages
  // crawled, 118 found but not crawled".
  const crawlNotes = issues
    .filter((issue) => isCrawlStop(issue.group.issueType))
    .map((issue) => {
      const reason = issue.group.title.replace(
        locale === "zh-CN" ? /^抓取提前停止：/ : /^Crawl stopped early: /,
        "",
      );
      const row = issue.rows[0];
      const detail = row
        ? describeIssue(
            row.issueType,
            row.detailsJson,
            audit.canonicalHost,
            locale,
          )
        : null;
      return copy.crawlNote(reason, detail);
    });

  return [
    ...copy.auditPromptHead(audit),
    severityLine("critical", copy.severityLabels.critical),
    severityLine("warning", copy.severityLabels.warning),
    severityLine("info", copy.severityLabels.info),
    ...crawlNotes,
    ...(stoppedEarly ? [copy.stopped] : []),
    "",
    ...copy.auditSteps,
    `${copy.maxPages(AUDIT_PROMPT_PAGES)} ${copy.fullList(audit)}`,
    ...toFix.flatMap(({ group, rows }) => [
      "",
      copy.groupHeading(
        group.severity,
        group.title,
        locale === "zh-CN"
          ? PROMPT_COPY["zh-CN"].count(group.count, "页面", "个页面")
          : PROMPT_COPY.en.count(group.count, "page", "pages"),
      ),
      `${copy.whatItMeans} ${group.explanation}`,
      `${copy.howToFix} ${group.howToFix}`,
      copy.pages,
      ...pageLines(
        rows.slice(0, AUDIT_PROMPT_PAGES),
        group.count,
        audit,
        locale,
      ),
    ]),
  ].join("\n");
}
