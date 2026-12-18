import type { CsvValue } from "@/client/lib/csv";
import type { CategoryTab, LighthouseIssue } from "./types";
import { getClientT } from "@/client/i18n/getClientT";

function issueHeaders() {
  const t = getClientT();
  return [
    t("lighthouse.categoryAria"),
    t("lighthouse.export.severity"),
    t("lighthouse.export.score"),
    t("lighthouse.export.title"),
    t("lighthouse.export.displayValue"),
    t("lighthouse.export.description"),
    t("lighthouse.export.impactMs"),
    t("lighthouse.export.impactBytes"),
    t("lighthouse.export.affectedItems"),
  ];
}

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
  return { headers: issueHeaders(), rows: issuesToRows(issues) };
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
