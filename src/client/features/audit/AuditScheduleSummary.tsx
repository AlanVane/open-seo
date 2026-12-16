import { Link } from "@tanstack/react-router";
import { CalendarBlankIcon, WarningIcon } from "@phosphor-icons/react";
import { fmtInt } from "@/client/components/optic";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { useI18n } from "@/client/i18n/I18nProvider";
import {
  AuditSkipReason as Skip,
  AuditTrigger,
  estimateAuditReservation,
} from "@/shared/audit-schedule";
import { AuditStatus } from "@/shared/audit-status";
import { SUBSCRIBE_ROUTE } from "@/shared/billing";
import type { useLaunchController } from "./launch/useLaunchController";
import { ConfigureAuditSchedule } from "./AuditScheduleDialog";

const settingsFailures = {
  [Skip.RendererUnavailable]: "auditSchedule.skipRenderer",
  [Skip.ProviderUnavailable]: "auditSchedule.skipProvider",
  [Skip.InvalidSettings]: "auditSchedule.skipSettings",
  [Skip.StartFailed]: "auditSchedule.skipStart",
} as const;

export function AuditScheduleSummary({
  projectId,
  controller,
}: {
  projectId: string;
  controller: ReturnType<typeof useLaunchController>;
}) {
  const { t, locale } = useI18n();
  const { scheduleQuery, historyQuery } = controller;
  const data = scheduleQuery.data;
  if (!data)
    return (
      <div className="o-audit-schedule">
        {scheduleQuery.isError ? (
          t("auditSchedule.loadError")
        ) : (
          <span className="o-ghost" style={{ width: 200, height: 12 }} />
        )}
      </div>
    );
  const { schedule, capacity, tier, paused } = data;
  const enabled = !!schedule?.nextRunAt;
  const overdue =
    schedule?.nextRunAt && Date.parse(schedule.nextRunAt) <= Date.now();
  const running = historyQuery.data?.find(
    (row) => row.status === AuditStatus.Running,
  );
  const reason = enabled ? schedule.lastSkipReason : null;
  const remaining = capacity
    ? Math.max(0, capacity.limit - capacity.used)
    : null;
  let message;
  let action;
  if (running?.trigger === AuditTrigger.Scheduled || (overdue && running)) {
    message =
      running.trigger === AuditTrigger.Scheduled
        ? t("audit.launch.scheduledRunning")
        : t("auditSchedule.otherRunning");
    action = (
      <Link
        className="o-ws-link"
        to="/p/$projectId/audit"
        params={{ projectId }}
        search={{ auditId: running.id, tab: "issues" }}
      >
        {t("audit.launch.viewAudit")}
      </Link>
    );
  } else if (enabled && tier === "free") {
    message = t("auditSchedule.savedPaid");
    action = (
      <Link
        className="o-ws-link"
        to={SUBSCRIBE_ROUTE}
        search={{ upgrade: true }}
      >
        {t("rank.upgrade")}
      </Link>
    );
  } else if (enabled && paused) {
    message = t("auditSchedule.paused");
  } else if (
    enabled &&
    remaining !== null &&
    remaining < estimateAuditReservation(schedule).units
  ) {
    message = t("auditSchedule.noRoom");
    action = (
      <a className="o-ws-link" href="#audits-title">
        {t("auditSchedule.reviewAudits")}
      </a>
    );
  } else if (overdue) {
    message = t("auditSchedule.waiting");
  } else if (reason === Skip.InsufficientCredits) {
    message = t("auditSchedule.skippedCredits");
    action = <GetCreditsButton />;
  } else if (reason === Skip.CapacityReached) {
    message = t("auditSchedule.skippedCapacity");
  } else if (reason === Skip.PlanRequired) {
    message = t("auditSchedule.skippedFree");
  } else if (reason) {
    message = t(settingsFailures[reason]);
    if (reason !== Skip.StartFailed)
      action = <ConfigureAuditSchedule projectId={projectId} review />;
  }
  const next = schedule?.nextRunAt;
  return (
    <div className="o-audit-schedule">
      <div>
        <CalendarBlankIcon aria-hidden />
        {enabled ? (
          <>
            <b>
              {t(
                schedule.scheduleInterval === "weekly"
                  ? "rank.form.schedule.weekly"
                  : "rank.form.schedule.monthly",
              )}
            </b>
            {next && !overdue && !paused && tier !== "free" ? (
              <span>
                {t("auditSchedule.nextAudit", {
                  date: new Date(next).toLocaleString(
                    locale === "zh-CN" ? "zh-CN" : undefined,
                    {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                      timeZoneName: "short",
                    },
                  ),
                })}
              </span>
            ) : null}
          </>
        ) : (
          <span>{t("auditSchedule.manualOnly")}</span>
        )}
        {remaining !== null && capacity ? (
          <span className="o-audit-space">
            {t("auditSchedule.auditUnitsAvailable", {
              remaining: fmtInt(remaining),
              limit: fmtInt(capacity.limit),
            })}
          </span>
        ) : null}
      </div>
      {message ? (
        <div role="status">
          <WarningIcon aria-hidden />
          <span>{message}</span>
          {action}
        </div>
      ) : null}
    </div>
  );
}
