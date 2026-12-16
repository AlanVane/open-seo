import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WarningIcon, PlayIcon } from "@phosphor-icons/react";
import {
  getErrorCode,
  getStandardErrorMessage,
} from "@/client/lib/error-messages";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { GlassDialog, JobMeter, Spinner } from "@/client/components/optic";
import {
  startLocalCheck,
  type getLocalTracker,
} from "@/serverFunctions/local-seo";
import { LocalCheckTrigger } from "@/shared/local-seo";
import { useT } from "@/client/i18n/I18nProvider";
import { formatLocalCost, plural } from "./LocalParts";

type TrackerData = Awaited<ReturnType<typeof getLocalTracker>>;

// The workflow runs a keyword's points in waves of six live searches, each
// wave ~3-5 s, so a check takes about five seconds per wave.
function checkDurationLabel(
  keywords: number,
  points: number,
  t: ReturnType<typeof useT>,
) {
  const seconds = keywords * Math.ceil(points / 6) * 5;
  if (seconds < 60) return t("ls.durationUnder");
  const minutes = Math.ceil(seconds / 60);
  return minutes === 1
    ? t("ls.durationAboutOne")
    : t("ls.durationAbout", { count: minutes });
}

/** A check in progress, where "Check rankings" was. */
export function CheckMeter({
  data,
  checkId,
}: {
  data: TrackerData;
  checkId: string;
}) {
  const t = useT();
  const { checks, estimate, scans } = data;
  const scheduled =
    checks.find((check) => check.id === checkId)?.trigger ===
    LocalCheckTrigger.Scheduled;
  const done = scans
    .filter((scan) => scan.checkId === checkId)
    .reduce((total, scan) => total + (scan.summary?.completed ?? 0), 0);
  const duration = scheduled
    ? t("ls.durationFewMinutes")
    : checkDurationLabel(estimate.keywords, estimate.points, t);
  return (
    <JobMeter
      label={t("ls.checking")}
      done={done}
      total={estimate.searches}
      unit={t("ls.searchesUnit")}
      title={t("ls.checkingTitle", {
        keywords: plural(estimate.keywords, "keyword"),
        points: plural(estimate.points, "point"),
        duration,
      })}
    />
  );
}

/** Asks before a check: what runs, how long it takes, what it costs. */
export function CheckDialog({
  projectId,
  data,
  onClose,
  onStarted,
}: {
  projectId: string;
  data: TrackerData;
  onClose: () => void;
  onStarted: () => void;
}) {
  const t = useT();
  const { tracker, estimate } = data;
  const queryClient = useQueryClient();
  // One id per dialog, so a double click can't start two checks.
  const [requestId] = useState(() => uuidv4());
  const start = useMutation({
    mutationFn: () =>
      startLocalCheck({
        data: {
          projectId,
          trackerId: tracker.id,
          requestId,
          maxCostCredits: estimate.costCredits,
        },
      }),
    // The error shows inside the dialog.
    meta: { errorToast: false },
    onSuccess: async () => {
      onStarted();
      await queryClient.invalidateQueries({
        queryKey: ["localSeo", projectId],
      });
    },
  });
  const outOfCredits = getErrorCode(start.error) === "INSUFFICIENT_CREDITS";
  const cost = formatLocalCost(estimate.costUsd);
  return (
    <GlassDialog
      className="o-area-local-seo"
      title={t("ls.checkTitle", {
        keywords: plural(estimate.keywords, "keyword"),
      })}
      description={t(
        tracker.scheduleInterval !== "manual"
          ? "ls.checkDescriptionScheduled"
          : "ls.checkDescription",
        { name: tracker.title },
      )}
      onClose={onClose}
      busy={start.isPending}
      actions={
        <>
          <button
            type="button"
            className="o-btn o-btn-quiet"
            disabled={start.isPending}
            onClick={onClose}
          >
            {t("common.cancel")}
          </button>
          {outOfCredits ? (
            <GetCreditsButton />
          ) : (
            <button
              type="button"
              className="o-btn o-btn-primary"
              disabled={start.isPending}
              onClick={() => start.mutate()}
            >
              {start.isPending ? (
                <Spinner size="xs" />
              ) : (
                <PlayIcon aria-hidden />
              )}
              {t("ls.runCheck")}
            </button>
          )}
        </>
      }
    >
      <dl className="o-ls-sum">
        <div>
          <dt>{t("ls.searches")}</dt>
          <dd className="o-tnum">
            {t("lsSchedule.searchesFormula", {
              keywords: estimate.keywords,
              points: estimate.points,
            })}{" "}
            <b>{estimate.searches.toLocaleString()}</b>
          </dd>
        </div>
        <div>
          <dt>{t("ls.takes")}</dt>
          <dd>{checkDurationLabel(estimate.keywords, estimate.points, t)}</dd>
        </div>
        <div>
          <dt>{t("ls.costsUpTo")}</dt>
          <dd>
            <b className="o-tnum">{cost}</b>
          </dd>
        </div>
      </dl>
      {start.isError ? (
        <p className="o-error-strip o-ls-strip" role="alert">
          <WarningIcon aria-hidden />
          <span>
            {getStandardErrorMessage(start.error, t("ls.checkStartError"))}
          </span>
        </p>
      ) : null}
    </GlassDialog>
  );
}
