import type { CsvValue } from "@/client/lib/csv";
import type { CategoryTab, LighthouseIssue } from "./types";
import { getClientT } from "@/client/i18n/getClientT";

const ISSUE_HEADERS = [
  "Category",
  "Severity",
  "Score",
  "Title",
  "Display Value",
  "Description",
  "Impact (ms)",
  "Impact (bytes)",
  "Affected Items",
];

function issuesToRows(issues: LighthouseIssue[]): CsvValue[][] {
  return issues.map((issue) => [
    issue.category,
    issue.severity,
    issue.score ?? "",
    issue.title,
    issue.displayValue ?? "",
    issue.description ?? "",
    issue.impactMs ?? "",
    issue.impactBytes ?? "",
    issue.items.length,
  ]);
}

export function issuesToTable(issues: LighthouseIssue[]) {
  return { headers: ISSUE_HEADERS, rows: issuesToRows(issues) };
}

export function categoryLabel(category: CategoryTab) {
  const t = getClientT();
  if (category === "best-practices") {
    return t("lighthouse.category.bestPractices");
  }
  if (category === "all") return t("lighthouse.category.all");
  if (category === "seo") return t("lighthouse.category.seo");
  if (category === "performance") return t("lighthouse.category.performance");
  return t("lighthouse.category.accessibility");
}
