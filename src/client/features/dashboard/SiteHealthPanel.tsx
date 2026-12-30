import { useReadOnly } from "@/client/features/team/readOnly";
import { Link } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  WarningIcon,
  CheckCircleIcon,
  GlobeIcon,
  ScanIcon,
} from "@phosphor-icons/react";
import { AuditStatus } from "@/shared/audit-status";
import { AUDIT_ISSUE_TYPES } from "@/shared/audit-issues";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { cssVars, fmtInt, Spinner } from "@/client/components/optic";
import { startAudit } from "@/serverFunctions/audit";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import type { DashboardAuditSummary } from "@/server/features/dashboard/services/DashboardService";
import {
  DashPanel,
  formatDay,
  MetaParts,
  PanelError,
  PanelLink,
} from "./parts";

// Plain string-keyed view of the registry: issue types from the DB are not
// statically guaranteed to be registry keys.
const issueTitles: Record<string, string | undefined> = Object.fromEntries(
  Object.entries(AUDIT_ISSUE_TYPES).map(([key, value]) => [key, value.title]),
);

const SEVERITY: Record<
  "critical" | "warning" | "info",
  { labelKey: MessageKey; color: string }
> = {
  critical: { labelKey: "dashboard.health.critical", color: "var(--o-bad)" },
  warning: { labelKey: "dashboard.health.warning", color: "var(--o-warn)" },
  info: { labelKey: "dashboard.health.info", color: "var(--o-info)" },
};

const icon = <GlobeIcon className="o-dash-src-ic" aria-hidden />;

/**
 * The latest site audit: its worst issues and how many pages each touches,
 * live progress while a scan runs, or the button that starts the first one.
 */
export function SiteHealthPanel({
  projectId,
  domain,
  audit,
  error,
  retrying,
  onRetry,
}: {
  projectId: string;
  domain: string | null;
  audit: DashboardAuditSummary | null;
  /** The overview failed to load; shown in place of the audit. */
  error: unknown;
  retrying: boolean;
  onRetry: () => void;
}) {
  const t = useT();
  const readOnly = useReadOnly();
  const queryClient = useQueryClient();
  const scan = useMutation({
    mutationFn: () =>
      startAudit({
        data: {
          projectId,
          startUrl: `https://${domain}`,
          maxPages: 50,
          renderJavaScript: true,
        },
      }),
    onSuccess: () =>
      void queryClient.invalidateQueries({
        queryKey: ["dashboardOverview", projectId],
      }),
    meta: { errorToast: false },
  });

  if (error && !audit)
    return (
      <DashPanel id="health" title={t("dashboard.health.title")} icon={icon}>
        <PanelError
          title={t("dashboard.health.error")}
          error={error}
          icon={WarningIcon}
          retrying={retrying}
          onRetry={onRetry}
        />
      </DashPanel>
    );

  if (!audit && readOnly)
    return (
      <DashPanel id="health" title={t("dashboard.health.title")} icon={icon}>
        <div className="o-msg o-dash-fill">
          <h3>No site audits yet</h3>
        </div>
      </DashPanel>
    );

  if (!audit)
    return (
      <DashPanel id="health" title={t("dashboard.health.title")} icon={icon}>
        <div className="o-msg o-dash-fill">
          <span className="o-ic">
            <ScanIcon aria-hidden />
          </span>
          <h3>{t("dashboard.health.emptyTitle")}</h3>
          <p>{t("dashboard.health.emptyBody")}</p>
          {scan.isError ? (
            <p className="o-dash-error" role="alert">
              {getStandardErrorMessage(
                scan.error,
                t("dashboard.health.scanError"),
              )}
            </p>
          ) : null}
          <div className="o-actions">
            {domain ? (
              <button
                type="button"
                className="o-btn o-btn-secondary o-sm"
                disabled={scan.isPending}
                onClick={() => scan.mutate()}
              >
                {scan.isPending ? <Spinner size="xs" /> : null}
                {scan.isPending
                  ? t("dashboard.health.starting")
                  : t("dashboard.health.scan")}
              </button>
            ) : (
              <Link
                to="/p/$projectId/settings"
                params={{ projectId }}
                className="o-btn o-btn-secondary o-sm"
              >
                {t("dashboard.noWebsiteAction")}
              </Link>
            )}
          </div>
        </div>
      </DashPanel>
    );

  if (audit.status === AuditStatus.Running) {
    const isLighthouse = audit.currentPhase === "lighthouse";
    const isFinalizing = audit.currentPhase === "finalizing";
    const checked = isLighthouse
      ? audit.lighthouseCompleted + audit.lighthouseFailed
      : audit.pagesCrawled;
    const total = isLighthouse ? audit.lighthouseTotal : audit.pagesTotal;
    // A running crawl has at most a partial issue list, and an empty one is
    // not the same as a healthy site, so show progress instead.
    return (
      <DashPanel
        id="health"
        title={t("dashboard.health.title")}
        icon={icon}
        meta={t("dashboard.health.started", {
          date: formatDay(audit.startedAt),
        })}
        action={
          <PanelLink
            to="/p/$projectId/audit"
            params={{ projectId }}
            search={{ auditId: audit.id }}
          >
            {t("dashboard.health.viewProgress")}
          </PanelLink>
        }
      >
        <div className="o-dash-body o-dash-progress" role="status">
          <div className="o-dash-progress-head">
            <Spinner />
            <b>
              {isLighthouse
                ? t("dashboard.health.lighthouse")
                : isFinalizing
                  ? t("dashboard.health.preparing")
                  : audit.currentPhase === "discovery"
                    ? t("dashboard.health.discovery")
                    : t("dashboard.health.scanning")}
            </b>
          </div>
          {!isFinalizing ? (
            <div
              className="o-dash-bar"
              role="progressbar"
              aria-label={
                isLighthouse
                  ? t("dashboard.health.lighthouseAria")
                  : t("dashboard.health.pagesAria")
              }
              aria-valuemin={0}
              aria-valuemax={total || 1}
              aria-valuenow={checked}
            >
              <i
                style={{
                  width: `${Math.min(100, (checked / (total || 1)) * 100)}%`,
                }}
              />
            </div>
          ) : null}
          <p className="o-dash-quiet o-tnum">
            {isLighthouse
              ? `${t("dashboard.health.checksProgress", {
                  checked: fmtInt(checked),
                  total: fmtInt(total),
                })}${
                  audit.lighthouseFailed > 0
                    ? t("dashboard.health.checksFailed", {
                        count: fmtInt(audit.lighthouseFailed),
                      })
                    : ""
                }`
              : isFinalizing
                ? t("dashboard.health.pagesFinishing", {
                    count: fmtInt(audit.pagesCrawled),
                  })
                : t("dashboard.health.pagesProgress", {
                    checked: fmtInt(checked),
                    total: fmtInt(total),
                  })}
          </p>
        </div>
      </DashPanel>
    );
  }

  const failed = audit.status === AuditStatus.Failed;
  const refused = audit.status === AuditStatus.Refused;
  const completed = audit.status === AuditStatus.Completed;
  return (
    <DashPanel
      id="health"
      title={t("dashboard.health.title")}
      icon={icon}
      meta={
        <MetaParts
          parts={[
            `${fmtInt(audit.pagesCrawled)} ${
              audit.pagesCrawled === 1
                ? t("dashboard.health.page")
                : t("dashboard.health.pages")
            }`,
            t("dashboard.health.scanned", {
              date: formatDay(audit.startedAt),
            }),
          ]}
        />
      }
      action={
        <PanelLink
          to="/p/$projectId/audit"
          params={{ projectId }}
          search={{ auditId: audit.id, tab: "issues" }}
        >
          {t("dashboard.health.review")}
        </PanelLink>
      }
    >
      <div className="o-dash-body">
        {failed || refused ? (
          <p className="o-error-strip o-dash-inline-strip" role="status">
            <WarningIcon aria-hidden />
            <span>
              {refused
                ? t("dashboard.health.refused")
                : t("dashboard.health.failed")}
            </span>
          </p>
        ) : null}
        {audit.topIssues.length === 0 ? (
          completed ? (
            <p className="o-dash-healthy">
              <CheckCircleIcon aria-hidden />
              {t("dashboard.health.healthy")}
            </p>
          ) : (
            <p className="o-dash-quiet">{t("dashboard.health.rerun")}</p>
          )
        ) : (
          <>
            <div className="o-dash-chart-head">
              <h3 className="o-sub-title">{t("dashboard.health.topIssues")}</h3>
              <span className="o-hint">
                {t("dashboard.health.pagesAffected")}
              </span>
            </div>
            <ul className="o-dash-list o-dash-issues">
              {audit.topIssues.map((issue) => (
                <li key={issue.issueType}>
                  <span
                    className="o-dash-sev"
                    title={t(SEVERITY[issue.severity].labelKey)}
                  >
                    <i
                      className="o-dot"
                      style={cssVars({ "--c": SEVERITY[issue.severity].color })}
                    />
                    <span className="o-sr">
                      {t(SEVERITY[issue.severity].labelKey)}:{" "}
                    </span>
                  </span>
                  <span className="o-dash-kw">
                    {issueTitles[issue.issueType] ?? issue.issueType}
                  </span>
                  <span className="o-tnum o-dash-n">{fmtInt(issue.count)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </DashPanel>
  );
}
