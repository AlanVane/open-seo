import type { ReportListItem } from "@/serverFunctions/reports";
import { getClientLocale, getClientT } from "@/client/i18n/getClientT";
import type { Locale } from "@/shared/i18n";
import type { MessageKey } from "@/shared/i18n/messages";

const ACRONYMS: Record<string, string> = {
  ai: "AI",
  ga4: "GA4",
  gsc: "GSC",
  seo: "SEO",
  serp: "SERP",
};

const SKILL_LABEL_KEYS: Record<string, MessageKey> = {
  "seo-audit": "reports.skill.seoAudit",
  "keyword-research": "reports.skill.keywordResearch",
  "competitor-analysis": "reports.skill.competitorAnalysis",
  "ai-visibility-audit": "reports.skill.aiVisibility",
  "rank-tracking": "reports.skill.rankTracking",
  "local-seo": "reports.skill.localSeo",
  "competitive-landscape": "reports.skill.competitiveLandscape",
  "keyword-clustering": "reports.skill.keywordClustering",
  "link-prospecting": "reports.skill.linkProspecting",
  "ai-prompt-research": "reports.skill.aiPromptResearch",
};

/** "seo-audit" reads as "SEO audit", "ai-visibility-audit" as "AI visibility audit". */
function skillLabel(skill: string): string {
  const key = SKILL_LABEL_KEYS[skill];
  if (key) return getClientT()(key);
  const words = skill
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => ACRONYMS[word.toLowerCase()] ?? word.toLowerCase());
  const sentence = words.join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1);
}

/**
 * What kind of report it is: the template it followed, else the skill that
 * produced it, else nothing. A reader tells two reports on one site apart by it.
 */
export function reportKind(
  report: Pick<ReportListItem, "templateName" | "skill">,
): { label: string; template: boolean } | null {
  if (report.templateName)
    return { label: report.templateName, template: true };
  if (report.skill) return { label: skillLabel(report.skill), template: false };
  return null;
}

/** "Nov 28, 2026, 3:04 PM", for a tooltip beside a relative time. */
export function fullDate(iso: string, locale?: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(
    (locale ?? getClientLocale()) === "zh-CN" ? "zh-CN" : "en-US",
    { dateStyle: "medium", timeStyle: "short" },
  ).format(date);
}
