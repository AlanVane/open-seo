import { CalendarDotsIcon, PauseIcon } from "@phosphor-icons/react";
import type { AiTracker } from "@/shared/ai-visibility";
import { aiDate } from "./shared";
import { useT } from "@/client/i18n/I18nProvider";
import { scheduleText } from "./TrackingParts";

/** The schedule section of Tracking settings. Changes go through a cost review. */
export function TrackingScheduleSummary({
  tracker,
  canSchedule,
  pausePending,
  onSchedule,
  onPause,
}: {
  tracker: AiTracker;
  canSchedule: boolean;
  pausePending: boolean;
  onSchedule: () => void;
  onPause: () => void;
}) {
  const t = useT();
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold">{t("aiVis.schedule")}</h3>
      {tracker.enabled ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-(--o-r-ctl) bg-(--o-fill) px-3 py-2.5 shadow-[inset_0_0_0_1px_var(--o-line)]">
          <p className="text-sm">
            {scheduleText(tracker.scheduleInterval, t)}
            <span className="text-(--o-ink-2)">
              {" "}
              · {t("aiVis.nextRun", { date: aiDate(tracker.nextCheckAt) })}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="o-btn o-btn-quiet o-sm"
              disabled={pausePending}
              onClick={onPause}
            >
              <PauseIcon aria-hidden />
              {t("aiVis.pause")}
            </button>
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              disabled={!canSchedule}
              onClick={onSchedule}
            >
              <CalendarDotsIcon aria-hidden />
              {t("aiVis.changeSchedule")}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-(--o-r-ctl) bg-(--o-fill) px-3 py-2.5 shadow-[inset_0_0_0_1px_var(--o-line)]">
          <p className="text-sm text-(--o-ink-2)">
            {t("aiVis.notScheduledBody")}
          </p>
          <button
            type="button"
            className="o-btn o-btn-secondary o-sm"
            disabled={!canSchedule}
            onClick={onSchedule}
          >
            <CalendarDotsIcon aria-hidden />
            {t("aiVis.scheduleTrackingButton")}
          </button>
        </div>
      )}
    </section>
  );
}
