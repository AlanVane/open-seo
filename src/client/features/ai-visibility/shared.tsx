import { useEffect, useRef } from "react";
import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { WarningIcon, ArrowClockwiseIcon } from "@phosphor-icons/react";
import {
  Spinner as OpticSpinner,
  SkeletonRows,
} from "@/client/components/optic";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { PaidSearchActions } from "@/client/features/billing/PaidSearchActions";
import {
  getErrorCode,
  getStandardErrorMessage,
} from "@/client/lib/error-messages";
import {
  getAiResearchSetup,
  getAiVisibilityRun,
  getAiVisibilityTracker,
  getAiVisibilityTrend,
  getAiVisibilityResults,
  listAiResearchKeywords,
} from "@/serverFunctions/ai-visibility";
import { isHostedClientAuthMode } from "@/lib/auth-mode";
import {
  aiCheckDuration,
  type AiCostEstimate,
  type AiRun,
  type AiTrackerState,
  type AiTrend,
} from "@/shared/ai-visibility";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientLocale } from "@/client/i18n/getClientT";

export const aiVisibilityKey = (projectId: string) => [
  "aiVisibility",
  projectId,
];

export const isRunPending = (run: AiRun | null | undefined) =>
  run?.status === "running" || run?.status === "queued";

export const aiTrackerQueryOptions = (projectId: string) =>
  queryOptions({
    queryKey: [...aiVisibilityKey(projectId), "tracker"],
    queryFn: async ({ client, queryKey }) => {
      const before = client.getQueryData<AiTrackerState>(queryKey);
      const state = await getAiVisibilityTracker({ data: { projectId } });
      // Answers, trend and sources read while a run was collecting are
      // incomplete, wherever they were read (a hover preload, another tab), so
      // refresh them at completion and when late answers arrive.
      const finished = state.recentRuns.some(
        (run) =>
          !isRunPending(run) &&
          before?.recentRuns.some(
            (prior) =>
              prior.id === run.id &&
              (isRunPending(prior) || prior.completed !== run.completed),
          ),
      );
      if (finished) {
        void client.invalidateQueries({
          queryKey: [...aiVisibilityKey(projectId), "results"],
        });
        void client.invalidateQueries({
          queryKey: [...aiVisibilityKey(projectId), "sources"],
        });
      }
      return state;
    },
    // Fresh enough that a page mounting right after its loader read it, or
    // after a hover preload, does not read it again.
    staleTime: 10_000,
  });

export const aiResearchSetupQueryOptions = (projectId: string) =>
  queryOptions({
    queryKey: [...aiVisibilityKey(projectId), "researchSetup"],
    queryFn: () => getAiResearchSetup({ data: { projectId } }),
    refetchInterval: (query) =>
      query.state.data?.status === "running" ? 3000 : false,
  });

export const aiResearchKeywordsQueryOptions = (projectId: string) =>
  queryOptions({
    queryKey: [...aiVisibilityKey(projectId), "researchKeywords"],
    queryFn: () => listAiResearchKeywords({ data: { projectId } }),
  });

/** Long enough to show a trend on a weekly schedule. */
export { DEFAULT_AI_TREND_DAYS } from "./TrackingOverview";

export const aiTrendQueryOptions = (projectId: string, days: AiTrend["days"]) =>
  queryOptions({
    queryKey: [...aiVisibilityKey(projectId), "results", "trend", days],
    queryFn: () => getAiVisibilityTrend({ data: { projectId, days } }),
  });

/** Every answer in a run, so each prompt can show its per-engine result. */
export const aiRunResultsQueryOptions = (
  projectId: string,
  runId: string | undefined,
) =>
  queryOptions({
    queryKey: [...aiVisibilityKey(projectId), "results", "all", runId],
    queryFn: async () => {
      const result = await getAiVisibilityResults({
        data: { projectId, runId, branded: "all" },
      });
      return result.rows;
    },
    enabled: Boolean(runId),
  });

export const aiPromptHistoryQueryOptions = (
  projectId: string,
  promptId: string,
) =>
  queryOptions({
    queryKey: [...aiVisibilityKey(projectId), "results", "history", promptId],
    // Read every answer of the latest 50 runs so engine ordering cannot hide
    // a newer execution from the selector.
    queryFn: () =>
      getAiVisibilityResults({
        data: { projectId, promptId, includeHistory: true, branded: "all" },
      }),
  });

export function useAiVisibilityTracker(projectId: string) {
  return useQuery(aiTrackerQueryOptions(projectId));
}

export function useAiRunProgress(projectId: string, initialRun: AiRun | null) {
  const queryClient = useQueryClient();
  const runId = initialRun?.id;
  const query = useQuery({
    queryKey: [...aiVisibilityKey(projectId), "run", runId],
    queryFn: () => getAiVisibilityRun({ data: { projectId, runId: runId! } }),
    enabled: Boolean(runId),
    initialData: initialRun ?? undefined,
    // Late answers can change a partial or failed run after the tracker refreshes.
    staleTime: (current) => (isRunPending(current.state.data) ? 0 : Infinity),
    refetchInterval: (current) => {
      const run = current.state.data;
      return run && isRunPending(run)
        ? Math.max(4, run.pollAfterSeconds) * 1000
        : false;
    },
  });
  const run =
    initialRun && !isRunPending(initialRun)
      ? initialRun
      : (query.data ?? initialRun);
  const previous = useRef(run);
  // Refresh what an unfinished run writes as its answers arrive. Once it
  // finishes, re-read the tracker, which sees the finish and refreshes the
  // answers itself. Polls that bring nothing new keep the same run object, and
  // a run that was already finished when the page opened changes nothing, so
  // neither reads anything again.
  useEffect(() => {
    const before = previous.current;
    previous.current = run;
    if (run === before || run?.id !== before?.id || !isRunPending(before))
      return;
    if (!isRunPending(run)) {
      void queryClient.invalidateQueries({
        queryKey: [...aiVisibilityKey(projectId), "tracker"],
      });
      return;
    }
    void queryClient.invalidateQueries({
      queryKey: [...aiVisibilityKey(projectId), "results"],
    });
    void queryClient.invalidateQueries({
      queryKey: [...aiVisibilityKey(projectId), "sources"],
    });
  }, [projectId, queryClient, run]);
  return { run, error: query.error };
}

/**
 * A failed load or save, as a strip with a retry. Out of credits, a retry
 * can't succeed, so it offers credits instead.
 */
export function AiQueryError({
  error,
  retry,
  retrying = false,
}: {
  error: unknown;
  retry?: () => void;
  retrying?: boolean;
}) {
  const t = useT();
  const outOfCredits = getErrorCode(error) === "INSUFFICIENT_CREDITS";
  return (
    <div className="o-error-strip av-error" role="alert">
      <WarningIcon aria-hidden />
      <span>
        {outOfCredits
          ? t("aiVis.outOfCreditsPeriod")
          : getStandardErrorMessage(error, t("aiVis.loadError"))}
      </span>
      {outOfCredits ? (
        <GetCreditsButton />
      ) : retry ? (
        <button
          type="button"
          className="o-btn o-btn-secondary o-sm"
          disabled={retrying}
          onClick={retry}
        >
          {retrying ? (
            <OpticSpinner size="xs" />
          ) : (
            <ArrowClockwiseIcon aria-hidden />
          )}
          {t("common.retry")}
        </button>
      ) : null}
    </div>
  );
}

/** A page or panel that couldn't load at all: icon, title, reason, retry. */
export function AiLoadFailed({
  title,
  error,
  retry,
  retryAfterTopUp,
  retrying = false,
}: {
  title: string;
  error: unknown;
  retry: () => void;
  retryAfterTopUp?: boolean;
  retrying?: boolean;
}) {
  const t = useT();
  if (getErrorCode(error) === "INSUFFICIENT_CREDITS")
    return (
      <div className="o-msg" role="alert">
        <span className="o-ic o-warn">
          <WarningIcon aria-hidden />
        </span>
        <h3>{t("aiVis.outOfCredits")}</h3>
        <div className="o-actions">
          <PaidSearchActions
            outOfCredits
            onRetry={retryAfterTopUp ? retry : undefined}
            retrying={retrying}
          />
        </div>
      </div>
    );
  return (
    <div className="o-msg" role="alert">
      <span className="o-ic o-bad">
        <WarningIcon aria-hidden />
      </span>
      <h3>{title}</h3>
      <p>{getStandardErrorMessage(error, t("aiVis.loadError"))}</p>
      <div className="o-actions">
        <button
          type="button"
          className="o-btn o-btn-secondary o-sm"
          disabled={retrying}
          onClick={retry}
        >
          {retrying ? (
            <OpticSpinner size="xs" />
          ) : (
            <ArrowClockwiseIcon aria-hidden />
          )}
          {t("common.retry")}
        </button>
      </div>
    </div>
  );
}

export function AiLoading({ label }: { label?: string }) {
  const t = useT();
  return <SkeletonRows label={label ?? t("aiVis.loading")} rows={3} />;
}

export { aiDate, aiDay } from "./dates";

function appLocale() {
  return getClientLocale() === "zh-CN" ? "zh-CN" : "en-US";
}

export function aiMoney(value: number) {
  return new Intl.NumberFormat(appLocale(), {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: value > 0 && value < 1 ? 4 : 2,
  }).format(value);
}

const SCHEDULE_KEYS = {
  daily: "aiVis.schedule.daily",
  weekly: "aiVis.schedule.weekly",
  monthly: "aiVis.schedule.monthly",
} as const;

export function ScheduledCheckCost({
  estimate,
  startWeekly,
}: {
  estimate: AiCostEstimate;
  startWeekly?: boolean;
}) {
  const t = useT();
  return (
    <div className="av-review-box space-y-1">
      <p>
        {t("aiVis.scheduledCostEach", {
          answers: t("aiVis.answerCountOnly", {
            count: estimate.observations,
          }),
          cost: aiMoney(estimate.costUsd),
        })}
      </p>
      <p>
        {t("aiVis.scheduledCostMonthly", {
          cost: aiMoney(estimate.monthlyCostUsd),
          count: estimate.checksPerMonth,
          schedule: t(SCHEDULE_KEYS[estimate.scheduleInterval]),
          checks: t(
            estimate.checksPerMonth === 1
              ? "aiVis.checkOne"
              : "aiVis.checkMany",
          ),
        })}
      </p>
      {startWeekly && estimate.baselineCostUsd != null && (
        <p>
          Starting weekly tracking also runs a first check now for{" "}
          <strong>{aiMoney(estimate.baselineCostUsd)}</strong>
          {isHostedClientAuthMode() &&
            `, usually ready in ${aiCheckDuration(estimate.observations)}`}
          .
        </p>
      )}
    </div>
  );
}
