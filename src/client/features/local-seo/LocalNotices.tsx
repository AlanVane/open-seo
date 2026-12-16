import type { ComponentType, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { CreditCardIcon, LockIcon, WarningIcon } from "@phosphor-icons/react";
import { useHostedPlanGate } from "@/client/features/billing/HostedPlanGate";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { useT } from "@/client/i18n/I18nProvider";
import { getScheduledLocalChecksPaused } from "@/serverFunctions/local-seo";
import { SUBSCRIBE_ROUTE } from "@/shared/billing";

function LocalNotice({
  tone = "warn",
  icon: Icon,
  title,
  children,
  action,
}: {
  tone?: "warn" | "bad";
  icon: ComponentType<{ "aria-hidden"?: boolean }>;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      className="o-ls-notice o-panel o-thick o-cast"
      data-tone={tone}
      role={tone === "bad" ? "alert" : "status"}
    >
      <span className="o-ls-notice-ic">
        <Icon aria-hidden />
      </span>
      <p>
        <b>{title}</b>
        {children ? <> {children}</> : null}
      </p>
      {action ? <div className="o-ls-notice-act">{action}</div> : null}
    </div>
  );
}

/** Shown while ops has paused scheduled local checks during a provider outage. */
export function ScheduledLocalChecksPausedNotice({
  hasScheduledCheck,
}: {
  hasScheduledCheck: boolean;
}) {
  const t = useT();
  const affected = useHostedPlanGate() === "paid" && hasScheduledCheck;
  const { data: paused } = useQuery({
    queryKey: ["scheduledLocalChecksPaused"],
    queryFn: () => getScheduledLocalChecksPaused(),
    enabled: affected,
  });
  if (!affected || !paused) return null;
  return (
    <LocalNotice
      tone="warn"
      icon={WarningIcon}
      title={t("rank.notice.pausedTitle")}
    >
      {t("lsSchedule.notice.pausedBody")}
    </LocalNotice>
  );
}

export function LocalTrackerSkipNotice({
  reason,
  onManageKeywords,
}: {
  reason: string | null;
  onManageKeywords: (() => void) | null;
}) {
  const t = useT();
  if (reason === "insufficient_credits") {
    return (
      <LocalNotice
        tone="bad"
        icon={CreditCardIcon}
        title={t("lsSchedule.skip.title")}
        action={<GetCreditsButton />}
      >
        {t("lsSchedule.skip.creditsBodyOne")}
      </LocalNotice>
    );
  }
  if (reason === "plan_required") {
    return (
      <LocalNotice
        tone="warn"
        icon={LockIcon}
        title={t("lsSchedule.skip.title")}
        action={
          <Link
            className="o-btn o-btn-secondary o-sm"
            to={SUBSCRIBE_ROUTE}
            search={{ upgrade: true }}
          >
            {t("rank.upgrade")}
          </Link>
        }
      >
        {t("rank.planSkipBody")}
      </LocalNotice>
    );
  }
  if (reason === "no_keywords") {
    return (
      <LocalNotice
        tone="warn"
        icon={WarningIcon}
        title={t("lsSchedule.skip.title")}
        action={
          onManageKeywords ? (
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              onClick={onManageKeywords}
            >
              {t("ls.keywords.addTitle")}
            </button>
          ) : null
        }
      >
        {t("lsSchedule.skip.noKeywordsBody")}
      </LocalNotice>
    );
  }
  return null;
}

export function LocalListSkipNotices({
  creditSkips,
  planSkips,
}: {
  creditSkips: number;
  planSkips: number;
}) {
  const t = useT();
  return (
    <>
      {creditSkips > 0 ? (
        <LocalNotice
          tone="bad"
          icon={CreditCardIcon}
          title={t(
            creditSkips === 1
              ? "lsSchedule.listSkip.titleOne"
              : "lsSchedule.listSkip.titleMany",
            { count: creditSkips.toLocaleString() },
          )}
          action={<GetCreditsButton />}
        >
          {t(
            creditSkips === 1
              ? "lsSchedule.skip.creditsBodyOne"
              : "lsSchedule.skip.creditsBodyMany",
          )}
        </LocalNotice>
      ) : null}
      {planSkips > 0 ? (
        <LocalNotice
          tone="warn"
          icon={LockIcon}
          title={t(
            planSkips === 1
              ? "lsSchedule.listSkip.titleOne"
              : "lsSchedule.listSkip.titleMany",
            { count: planSkips.toLocaleString() },
          )}
          action={
            <Link
              className="o-btn o-btn-secondary o-sm"
              to={SUBSCRIBE_ROUTE}
              search={{ upgrade: true }}
            >
              {t("rank.upgrade")}
            </Link>
          }
        >
          {t("rank.planSkipBody")}
        </LocalNotice>
      ) : null}
    </>
  );
}
