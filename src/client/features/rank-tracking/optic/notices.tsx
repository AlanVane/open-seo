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
} from "@/shared/rank-tracking";
import type { useRankRunPolling } from "../useRankRunPolling";
import { ExternalTextLink, Notice, WHAT_CHANGED_URL } from "./cells";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * Shown while ops has paused scheduled checks during a provider outage. Free
 * plans never run scheduled checks, so they get the upgrade notice instead.
 */
export function ScheduledChecksPausedNotice({
  hasScheduledCheck,
}: {
  hasScheduledCheck: boolean;
}) {
  const t = useT();
  const affected = useHostedPlanGate() === "paid" && hasScheduledCheck;
  const { data: paused } = useQuery({
    queryKey: ["scheduledRankChecksPaused"],
    queryFn: () => getScheduledRankChecksPaused(),
    enabled: affected,
  });
  if (!affected || !paused) return null;
  return (
    <Notice tone="warn" icon={WarningIcon} title={t("rank.notice.pausedTitle")}>
      {t("rank.notice.pausedBody")}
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
