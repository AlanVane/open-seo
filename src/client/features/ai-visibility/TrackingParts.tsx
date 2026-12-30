import { useReadOnly } from "@/client/features/team/readOnly";
import { Tool } from "@/client/navigation/items";
import { ToolPageHead } from "@/client/navigation/ToolPageHead";
import { isHostedClientAuthMode } from "@/lib/auth-mode";
import {
  WarningIcon,
  PlayIcon,
  ChatCenteredTextIcon,
  PlusIcon,
} from "@phosphor-icons/react";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import {
  JobMeter,
  Notice,
  PageFrame,
  Panel,
  SectionMessage,
} from "@/client/components/optic";
import {
  AI_ENGINE_LABELS,
  aiCheckDuration,
  type AiRun,
  type AiScheduleInterval,
  type AiTrackerState,
} from "@/shared/ai-visibility";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientT } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";
import { AiQueryError, aiDate, isRunPending } from "./shared";

export const DESCRIPTION_KEY: MessageKey = "aiVis.description";

const SCHEDULE_KEYS: Record<AiScheduleInterval, MessageKey> = {
  daily: "aiVis.schedule.daily",
  weekly: "aiVis.schedule.weekly",
  monthly: "aiVis.schedule.monthly",
};

export function scheduleText(
  interval: AiScheduleInterval,
  t: ReturnType<typeof useT>,
) {
  return t(SCHEDULE_KEYS[interval]);
}

/** "ChatGPT and Gemini", "ChatGPT, Gemini and Perplexity". */
export function engineList(state: AiTrackerState) {
  const t = getClientT();
  const names = state.engines.map((engine) => AI_ENGINE_LABELS[engine]);
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")}${t("aiVis.enginesAnd")}${names.at(-1)}`
    : (names[0] ?? t("aiVis.aiModels"));
}

/**
 * "Run now", or while a run collects, its progress in the button's place: the
 * run's one progress sign.
 */
export function RunNowAction({
  run,
  disabled,
  onRun,
}: {
  run: AiRun | null;
  disabled: boolean;
  onRun: () => void;
}) {
  const t = useT();
  if (run && isRunPending(run))
    return (
      <JobMeter
        label={t("aiVis.collecting")}
        done={run.completed + run.failed}
        total={run.expected}
        unit={t("aiVis.answersUnit")}
      />
    );
  return (
    <button
      type="button"
      className="o-btn o-btn-primary"
      disabled={disabled}
      onClick={onRun}
    >
      <PlayIcon aria-hidden />
      {t("aiVis.runNow")}
    </button>
  );
}

/** Under the title: the schedule and the last update, or a run's progress. */
export function StatusLine({
  run,
  tracker,
}: {
  run: AiRun | null;
  tracker: AiTrackerState["tracker"];
}) {
  const t = useT();
  // While a run collects, the head's meter shows its progress; this line
  // only says when the answers should be in.
  if (run && isRunPending(run)) {
    return (
      <span className="av-status" role="status">
        <span>{t("aiVis.collecting")}</span>
        {run.trigger !== "scheduled" && isHostedClientAuthMode() ? (
          <span className="av-status-dim av-then">
            usually takes {aiCheckDuration(run.expected)}
          </span>
        ) : null}
      </span>
    );
  }
  // A schedule whose time has passed is about to run; don't word it as future.
  const runDue =
    tracker?.nextCheckAt != null &&
    Date.parse(tracker.nextCheckAt) < Date.now();
  return (
    <span className="av-status">
      <span
        className="av-sched"
        data-on={tracker?.enabled ? "" : undefined}
        aria-hidden
      />
      <span>
        {tracker?.enabled
          ? t("aiVis.scheduleTracking", {
              schedule: scheduleText(tracker.scheduleInterval, t),
            })
          : t("aiVis.notScheduled")}
      </span>
      {tracker?.enabled ? (
        <span className="av-status-dim av-then">
          {runDue
            ? t("aiVis.runDue")
            : t("aiVis.nextRun", { date: aiDate(tracker.nextCheckAt) })}
        </span>
      ) : null}
      {run ? (
        <span className="av-status-dim av-then">
          {run.status === "failed"
            ? t("aiVis.lastCheck", {
                date: aiDate(run.completedAt ?? run.createdAt),
              })
            : t("aiVis.updated", {
                date: aiDate(run.completedAt ?? run.createdAt),
              })}
        </span>
      ) : null}
    </span>
  );
}

export function TrackingSkeleton() {
  const t = useT();
  return (
    <PageFrame
      head={
        <ToolPageHead
          tool={Tool.AiVisibility}
          description={t(DESCRIPTION_KEY)}
        />
      }
    >
      <section
        className="o-panel o-thick o-cast o-overview av-overview"
        aria-busy
      >
        <div className="o-ov-main">
          <div className="o-ov-top">
            <div className="o-ov-head">
              <span className="o-ghost" style={{ width: 160, height: 14 }} />
            </div>
            <div className="o-metrics">
              {[64, 56, 72, 60].map((width, index) => (
                <div key={index} className="o-metric">
                  <span className="o-ghost" style={{ width: 84, height: 6 }} />
                  <span
                    className="o-ghost"
                    style={{ width, height: 14, marginTop: 14 }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="o-trend-wrap">
            <div className="o-sub-head">
              <span className="o-ghost" style={{ width: 140 }} />
            </div>
            <div className="av-chart av-chart-wait">
              <span className="o-ghost" />
            </div>
          </div>
        </div>
        <div className="av-models" />
      </section>
      <section className="o-panel o-thick o-cast" aria-hidden>
        <header className="o-res-head">
          <span className="o-ghost" style={{ width: 260, height: 14 }} />
        </header>
        <div className="o-tbl o-skeleton">
          {[62, 48, 70, 40, 56, 66].map((width, index) => (
            <div key={index} className="o-row">
              <span className="o-cell">
                <span className="o-ghost" style={{ width: `${width}%` }} />
              </span>
            </div>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export function TrackingStart({ onAdd }: { onAdd: () => void }) {
  const t = useT();
  const readOnly = useReadOnly();
  return (
    <Panel>
      <SectionMessage
        icon={ChatCenteredTextIcon}
        title={readOnly ? "No tracked prompts yet" : t("aiVis.addQuestions")}
        actions={
          !readOnly && (
            <button
              type="button"
              className="o-btn o-btn-primary"
              onClick={onAdd}
            >
              <PlusIcon aria-hidden />
              {t("aiVis.addPrompts")}
            </button>
          )
        }
      >
        {!readOnly && t("aiVis.weRunSchedule")}
      </SectionMessage>
    </Panel>
  );
}

export function NoAnswers({
  state,
  count,
}: {
  state: AiTrackerState;
  count: number;
}) {
  const t = useT();
  const readOnly = useReadOnly();
  return (
    <Panel>
      <SectionMessage
        icon={ChatCenteredTextIcon}
        title={t("aiVis.noAnswersTitle")}
      >
        {readOnly
          ? "Answers will appear here after the first check."
          : t("aiVis.noAnswersBody", {
              engines: engineList(state),
              count,
              prompts: t("aiVis.tab.prompts"),
            })}
      </SectionMessage>
    </Panel>
  );
}

export function RunFailureNotice({ run }: { run: AiRun }) {
  const notice = run.failureNotice;
  if (!notice) return null;
  return (
    <Notice icon={WarningIcon} tone="warn" title={notice.title}>
      {notice.detail}
    </Notice>
  );
}

export function RunNotices({
  run,
  error,
  skipReason,
}: {
  run: AiRun | null;
  error: unknown;
  /** Why the last scheduled run was skipped; stale while a run collects. */
  skipReason: string | null;
}) {
  const t = useT();
  const readOnly = useReadOnly();
  return (
    <>
      {error ? (
        <div className="av-gap-top">
          <AiQueryError error={error} />
        </div>
      ) : null}
      {run && <RunFailureNotice run={run} />}
      {skipReason ? (
        <Notice
          icon={WarningIcon}
          tone="warn"
          title={
            skipReason === "INSUFFICIENT_CREDITS"
              ? t("aiVis.skipTitleCredits")
              : t("aiVis.skipTitleOther")
          }
          action={
            !readOnly && skipReason === "INSUFFICIENT_CREDITS" ? (
              <GetCreditsButton />
            ) : null
          }
        >
          {skipReason === "INSUFFICIENT_CREDITS"
            ? t("aiVis.skipBodyCredits")
            : skipReason}
        </Notice>
      ) : null}
    </>
  );
}
