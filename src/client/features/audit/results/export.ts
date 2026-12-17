import { toast } from "sonner";
import type {
  AuditIssueRow,
  AuditLighthouseRow,
  AuditPageRow,
} from "@/client/features/audit/results/types";
import { getIssueDescriptor } from "@/shared/audit-issues";
import { getClientLocale, getClientT } from "@/client/i18n/getClientT";
import type { CsvValue } from "@/client/lib/csv";
import { exportRows } from "@/client/lib/exportRows";
import { getAuditIssues, getAuditPages } from "@/serverFunctions/audit";
import { AUDIT_ROWS_MAX_PAGE_SIZE } from "@/types/schemas/audit";

type AuditExportFormat = "csv" | "json" | "sheets";
type AuditRef = { projectId: string; auditId: string };

/**
 * Loads every row a page at a time. A large audit is too big for one Worker
 * request, but small enough to assemble in the browser for a download.
 */
async function fetchAllRows<T>(
  fetchPage: (page: number) => Promise<T[]>,
): Promise<T[]> {
  const rows: T[] = [];
  for (let page = 1; ; page += 1) {
    const batch = await fetchPage(page);
    rows.push(...batch);
    if (batch.length < AUDIT_ROWS_MAX_PAGE_SIZE) return rows;
  }
}

async function withExportToast(run: () => Promise<void>) {
  const toastId = toast.loading(getClientT()("ui.preparingExport"));
  try {
    await run();
  } catch {
    toast.error(getClientT()("ui.auditExportError"));
  } finally {
    toast.dismiss(toastId);
  }
}

function issuesHeaders() {
  const t = getClientT();
  return [
    t("audit.export.severity"),
    t("audit.export.issue"),
    t("audit.export.url"),
    t("audit.export.details"),
    t("audit.export.howToFix"),
  ];
}

function issuesRows(issues: AuditIssueRow[]): CsvValue[][] {
  const locale = getClientLocale();
  return issues.map((issue) => {
    const descriptor = getIssueDescriptor(issue.issueType, locale);
    return [
      issue.severity,
      descriptor?.title ?? issue.issueType,
      issue.pageUrl,
      issue.detailsJson ?? "",
      descriptor?.howToFix ?? "",
    ];
  });
}

export function exportIssues(ref: AuditRef, format: AuditExportFormat) {
  const locale = getClientLocale();
  void withExportToast(async () => {
    const issues = await fetchAllRows((page) =>
      getAuditIssues({
        data: { ...ref, page, pageSize: AUDIT_ROWS_MAX_PAGE_SIZE },
      }),
    );
    await exportRows({
      format,
      feature: "audit_issues",
      headers: issuesHeaders(),
      rows: issuesRows(issues),
      filename: "audit-issues",
      records:
        format === "json"
          ? issues.map((issue) => {
              const descriptor = getIssueDescriptor(issue.issueType, locale);
              return {
                severity: issue.severity,
                issueType: issue.issueType,
                issue: descriptor?.title ?? issue.issueType,
                url: issue.pageUrl,
                details: issue.detailsJson
                  ? (JSON.parse(issue.detailsJson) as unknown)
                  : null,
                howToFix: descriptor?.howToFix ?? null,
              };
            })
          : undefined,
    });
  });
}

function pagesHeaders() {
  const t = getClientT();
  return [
    t("audit.export.url"),
    t("audit.pages.colStatus"),
    t("audit.pages.colTitle"),
    t("audit.pages.colH1"),
    t("audit.pages.colWords"),
    t("audit.pages.colImages"),
    t("audit.pages.missingAlt"),
    t("audit.export.responseTimeMs"),
  ];
}

function pagesRows(pages: AuditPageRow[]): CsvValue[][] {
  return pages.map((page) => [
    page.url,
    page.statusCode,
    page.title ?? "",
    page.h1Count,
    page.wordCount,
    page.imagesTotal,
    page.imagesMissingAlt,
    page.responseTimeMs,
  ]);
}

export function exportPages(ref: AuditRef, format: AuditExportFormat) {
  void withExportToast(async () => {
    const pages = await fetchAllRows(async (page) => {
      const result = await getAuditPages({
        data: { ...ref, page, pageSize: AUDIT_ROWS_MAX_PAGE_SIZE },
      });
      return result.rows;
    });
    await exportRows({
      format,
      feature: "audit_pages",
      headers: pagesHeaders(),
      rows: pagesRows(pages),
      filename: "audit-pages",
      records: pages.map((page) => ({
        url: page.url,
        statusCode: page.statusCode,
        title: page.title ?? "",
        h1Count: page.h1Count,
        wordCount: page.wordCount,
        imagesTotal: page.imagesTotal,
        imagesMissingAlt: page.imagesMissingAlt,
        responseTimeMs: page.responseTimeMs,
      })),
    });
  });
}

function performanceHeaders() {
  const t = getClientT();
  return [
    t("audit.export.url"),
    t("audit.lighthouse.colDevice"),
    t("audit.lighthouse.colPerformance"),
    t("audit.lighthouse.colAccessibility"),
    t("audit.lighthouse.colSeo"),
    t("audit.export.lcpMs"),
    t("audit.export.cls"),
    t("audit.export.inpMs"),
    t("audit.export.ttfbMs"),
  ];
}

export function exportPerformance(
  lighthouse: AuditLighthouseRow[],
  format: AuditExportFormat,
) {
  void exportRows({
    format,
    feature: "audit_performance",
    headers: performanceHeaders(),
    rows: lighthouse.map((result) => [
      result.pageUrl ?? "",
      result.strategy,
      result.performanceScore,
      result.accessibilityScore,
      result.seoScore,
      result.lcpMs,
      result.cls,
      result.inpMs,
      result.ttfbMs,
    ]),
    filename: "audit-performance",
    records: lighthouse.map((result) => ({
      url: result.pageUrl ?? "",
      strategy: result.strategy,
      performance: result.performanceScore,
      accessibility: result.accessibilityScore,
      seo: result.seoScore,
      lcpMs: result.lcpMs,
      cls: result.cls,
      inpMs: result.inpMs,
      ttfbMs: result.ttfbMs,
    })),
  });
}
