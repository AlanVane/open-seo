import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  WarningIcon,
  ClockIcon,
  CreditCardIcon,
  LockIcon,
} from "@phosphor-icons/react";
import { useHostedPlanGate } from "@/client/features/billing/HostedPlanGate";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { getScheduledRankChecksPaused } from "@/serverFunctions/rank-tracking";
import { SUBSCRIBE_ROUTE } from "@/shared/billing";
import {
  isOutOfCreditsRunError,
  isUnsupportedLocationRunError,
  RANK_CHECK_DELAYED_ERROR,
  RANK_CHECK_PROVIDER_ERROR,
} from "@/shared/rank-tracking";
import type { useRankRunPolling } from "../useRankRunPolling";
import { Notice } from "@/client/components/optic";
import { ExternalTextLink, WHAT_CHANGED_URL } from "./cells";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * Why scheduled checks haven't started: paused by ops during a provider
 * outage, or queued because the scheduler is running behind. Free plans never
 * run scheduled checks, so they get the upgrade notice instead.
 */
export function ScheduledChecksNotice({
  hasScheduledCheck,
  queued,
}: {
  hasScheduledCheck: boolean;
  /** Scheduled checks past their time that haven't started. */
  queued: number;
}) {
  const t = useT();
  const affected = useHostedPlanGate() === "paid" && hasScheduledCheck;
  const { data: paused } = useQuery({
    queryKey: ["scheduledRankChecksPaused"],
    queryFn: () => getScheduledRankChecksPaused(),
    enabled: affected,
  });
  if (!affected) return null;
  if (paused) {
    return (
      <Notice
        tone="warn"
        icon={WarningIcon}
        title={t("rank.notice.pausedTitle")}
      >
        {t("rank.notice.pausedBody")}
      </Notice>
    );
  }
  if (queued === 0) return null;
  return queued === 1 ? (
    <Notice icon={ClockIcon} title={t("rank.notice.queuedOneTitle")}>
      {t("rank.notice.queuedOneBody")}
    </Notice>
  ) : (
    <Notice
      icon={ClockIcon}
      title={t("rank.notice.queuedManyTitle", { count: queued })}
    >
      {t("rank.notice.queuedManyBody")}
    </Notice>
  );
}

export function FreePlanNotice() {
  const t = useT();
  return (
    <Notice
      tone="warn"
      icon={LockIcon}
      title={t("rank.notice.freeTitle")}
      action={
        <Link
          className="o-btn o-btn-secondary o-sm"
          to={SUBSCRIBE_ROUTE}
          search={{ upgrade: true }}
        >
          {t("rank.upgrade")}
        </Link>
      }
    />
  );
}

/** What the latest check needs you to know: running, delayed, stale, failed or incomplete. */
export function RunNotice({
  run,
}: {
  run: ReturnType<typeof useRankRunPolling>;
}) {
  const t = useT();
  if (!run) return null;

  if (run.maybeStale) {
    return (
      <Notice
        tone="warn"
        icon={WarningIcon}
        title={t("rank.notice.staleTitle")}
      >
        {t("rank.notice.staleBody")}
      </Notice>
    );
  }
  if (run.isDelayed) {
    return (
      <Notice
        tone="warn"
        icon={ClockIcon}
        title={t("rank.notice.delayedTitle")}
      >
        {t("rank.notice.delayedBody")}
      </Notice>
    );
  }
  if (run.status === "pending" || run.status === "running") {
    return (
      <Notice icon={ClockIcon} title={t("rank.notice.slowTitle")}>
        {t("rank.notice.slowBody")}{" "}
        <ExternalTextLink href={WHAT_CHANGED_URL}>
          {t("rank.notice.readWhatChanged")}
        </ExternalTextLink>
      </Notice>
    );
  }
  if (run.status === "failed" && isOutOfCreditsRunError(run.errorMessage)) {
    return (
      <Notice
        tone="bad"
        icon={CreditCardIcon}
        title={t("rank.notice.failedCreditsTitle")}
        action={<GetCreditsButton />}
      >
        {t("rank.notice.failedCreditsBody")}
      </Notice>
    );
  }
  if (
    run.status === "failed" &&
    isUnsupportedLocationRunError(run.errorMessage)
  ) {
    return (
      <Notice
        tone="bad"
        icon={WarningIcon}
        title={t("rank.notice.failedTitle")}
      >
        {t("rank.notice.unsupportedLocationBody")}
      </Notice>
    );
  }
  if (
    run.status === "failed" &&
    run.errorMessage === RANK_CHECK_DELAYED_ERROR
  ) {
    return (
      <Notice
        tone="warn"
        icon={WarningIcon}
        title={t("rank.notice.delayedFailedTitle")}
      >
        {t("rank.notice.delayedFailedBody")}
      </Notice>
    );
  }
  if (run.errorMessage?.startsWith(RANK_CHECK_PROVIDER_ERROR)) {
    return run.status === "failed" ? (
      <Notice
        tone="warn"
        icon={WarningIcon}
        title={t("rank.notice.providerFailedTitle")}
      >
        {t("rank.notice.providerFailedBody")}
      </Notice>
    ) : (
      <Notice
        tone="warn"
        icon={WarningIcon}
        title={t("rank.notice.providerPartialTitle")}
      >
        {t("rank.notice.providerPartialBody")}
      </Notice>
    );
  }
  if (run.status === "failed") {
    return (
      <Notice
        tone="warn"
        icon={WarningIcon}
        title={t("rank.notice.delayedFailedTitle")}
      >
        {t("rank.notice.unreliableBody")}{" "}
        <ExternalTextLink href={WHAT_CHANGED_URL}>
          {t("rank.notice.readWhatChanged")}
        </ExternalTextLink>
      </Notice>
    );
  }
  // A completed run only has an error message when some checks have no result.
  if (run.status === "completed" && run.errorMessage) {
    return (
      <Notice
        tone="warn"
        icon={WarningIcon}
        title={t("rank.notice.incompleteTitle")}
      >
        {t("rank.notice.incompleteBody")}{" "}
        <ExternalTextLink href={WHAT_CHANGED_URL}>
          {t("rank.notice.readWhatChanged")}
        </ExternalTextLink>
      </Notice>
    );
  }
  return null;
}
