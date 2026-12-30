import { useId, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { LockIcon, WarningIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { GlassDialog, Seg, Spinner } from "@/client/components/optic";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";
import { useHostedPlanGate } from "@/client/features/billing/HostedPlanGate";
import {
  browserTimeZoneLabel,
  describeSchedule,
  localScheduleTimeFrom,
  randomScheduleDate,
  WEEKDAYS,
  withBrowserTimeZone,
  type LocalScheduleTime,
} from "@/client/features/rank-tracking/scheduleTime";
import { parseDbTimestamp } from "@/client/lib/db-timestamp";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import { isHostedClientAuthMode } from "@/lib/auth-mode";
import {
  type getLocalTracker,
  updateLocalSettings,
} from "@/serverFunctions/local-seo";
import { SUBSCRIBE_ROUTE } from "@/shared/billing";
import {
  estimateLocalScheduledCheckCost,
  localGridLocation,
  type LocalScheduleInterval,
} from "@/shared/local-seo";
import { scheduledChecksPerMonth } from "@/shared/rank-tracking";
import { FieldBlock, GridNameField } from "./LocalFields";
import { formatLocalCost } from "./LocalParts";

const SCHEDULES: { value: LocalScheduleInterval; labelKey: MessageKey }[] = [
  { value: "daily", labelKey: "rank.form.schedule.daily" },
  { value: "weekly", labelKey: "rank.form.schedule.weekly" },
  { value: "monthly", labelKey: "rank.form.schedule.monthly" },
  { value: "manual", labelKey: "rank.schedule.manual" },
];

export function LocalScheduleField({
  schedule,
  onSchedule,
  time,
  onTime,
  showTime,
  onShowTime,
}: {
  schedule: LocalScheduleInterval;
  onSchedule: (schedule: LocalScheduleInterval) => void;
  time: LocalScheduleTime;
  onTime: (time: LocalScheduleTime) => void;
  showTime: boolean;
  onShowTime: () => void;
}) {
  const id = useId();
  const { t, locale } = useI18n();
  const weekdayItems = WEEKDAYS.map((_, index) => ({
    value: index,
    label: new Date(2024, 0, 7 + index).toLocaleDateString(
      locale === "zh-CN" ? "zh-CN" : "en-US",
      { weekday: "long" },
    ),
  }));
  return (
    <FieldBlock label={t("rank.form.schedule")}>
      <Seg
        block
        label={t("rank.form.schedule")}
        value={schedule}
        onChange={onSchedule}
        options={SCHEDULES.map(({ value, labelKey }) => ({
          value,
          label: t(labelKey),
        }))}
      />
      {schedule === "manual" ? (
        <p className="o-ls-hint">{t("lsSchedule.manualHint")}</p>
      ) : (
        <>
          <p className="o-ls-hint">
            {describeSchedule(schedule, time, t, locale)}
            {showTime ? null : (
              <>
                {" · "}
                <button
                  type="button"
                  className="o-ls-link"
                  onClick={onShowTime}
                >
                  {t("rank.form.changeTime")}
                </button>
              </>
            )}
          </p>
          {showTime ? (
            <div className="o-ls-time">
              {schedule === "weekly" ? (
                <Select
                  items={weekdayItems}
                  value={time.weekday}
                  onValueChange={(weekday) => {
                    if (weekday !== null) onTime({ ...time, weekday });
                  }}
                >
                  <SelectTrigger
                    aria-label={t("rank.form.dayOfWeek")}
                    className="o-ls-select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {weekdayItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : null}
              <span className="o-field o-ls-time-field">
                <input
                  id={`${id}-time`}
                  type="time"
                  aria-label={t("rank.form.timeOfDay")}
                  value={`${String(time.hour).padStart(2, "0")}:${String(time.minute).padStart(2, "0")}`}
                  onChange={(event) => {
                    const [hour, minute] = event.target.value
                      .split(":")
                      .map(Number);
                    // Clearing the field yields "", which has no time to keep.
                    if (Number.isNaN(hour) || Number.isNaN(minute)) return;
                    onTime({ ...time, hour, minute });
                  }}
                />
              </span>
              <span className="o-ls-time-zone">{browserTimeZoneLabel()}</span>
            </div>
          ) : null}
        </>
      )}
    </FieldBlock>
  );
}

const estimateKeys = {
  daily: "lsSchedule.estimate.daily",
  weekly: "lsSchedule.estimate.weekly",
  monthly: "lsSchedule.estimate.monthly",
} as const;

/** Per-check and monthly estimate text for dialog footers when scheduled. */
export function scheduledEstimateNote(
  schedule: Exclude<LocalScheduleInterval, "manual">,
  searches: number,
  t: (key: MessageKey, params?: Record<string, string | number>) => string,
) {
  const estimate = estimateLocalScheduledCheckCost(searches);
  const perCheckUsd = isHostedClientAuthMode()
    ? estimate.costUsd
    : estimate.rawUsd;
  const checksPerMonth = scheduledChecksPerMonth(schedule);
  const searchesText = t(
    searches === 1 ? "lsSchedule.searchOne" : "lsSchedule.searchMany",
    { count: searches.toLocaleString() },
  );
  return t(estimateKeys[schedule], {
    searches: searchesText,
    perCheck: formatLocalCost(perCheckUsd),
    monthly: formatLocalCost(perCheckUsd * checksPerMonth),
  });
}

export function LocalConfigureDialog({
  projectId,
  tracker,
  keywordCount,
  points,
  onClose,
}: {
  projectId: string;
  tracker: Awaited<ReturnType<typeof getLocalTracker>>["tracker"];
  keywordCount: number;
  points: number;
  onClose: () => void;
}) {
  const t = useT();
  const planStatus = useHostedPlanGate();
  const queryClient = useQueryClient();
  const [gridName, setGridName] = useState(tracker.gridName ?? "");
  const nameChanged = gridName.trim() !== (tracker.gridName ?? "");
  const [schedule, setSchedule] = useState<LocalScheduleInterval>(
    tracker.scheduleInterval,
  );
  const [time, setTime] = useState<LocalScheduleTime>(() =>
    localScheduleTimeFrom(
      tracker.nextCheckAt
        ? parseDbTimestamp(tracker.nextCheckAt)
        : randomScheduleDate(),
    ),
  );
  const [timeEdited, setTimeEdited] = useState(false);
  const [showTime, setShowTime] = useState(false);

  const scheduleChanged =
    schedule !== tracker.scheduleInterval ||
    (schedule !== "manual" && timeEdited);

  const save = useMutation({
    mutationFn: () =>
      updateLocalSettings({
        data: {
          projectId,
          trackerId: tracker.id,
          gridName: nameChanged ? gridName : undefined,
          schedule: scheduleChanged
            ? {
                interval: schedule,
                time:
                  schedule === "manual" ? undefined : withBrowserTimeZone(time),
              }
            : undefined,
        },
      }),
    meta: { errorToast: false },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["localSeo", projectId],
      });
      onClose();
      toast.success(t("lsSchedule.changesSaved"));
    },
  });

  const searches = keywordCount * points;
  const estimate = estimateLocalScheduledCheckCost(searches);
  const perCheckUsd = isHostedClientAuthMode()
    ? estimate.costUsd
    : estimate.rawUsd;
  const checksPerMonth =
    schedule === "manual" ? 0 : scheduledChecksPerMonth(schedule);

  return (
    <GlassDialog
      className="o-area-local-seo"
      title={t("rank.form.settingsTitle")}
      description={`${tracker.title} · ${localGridLocation(tracker)}${tracker.gridCity ? " · Google Maps" : ""}`}
      onClose={onClose}
      busy={save.isPending}
      actions={
        <>
          <button
            type="button"
            className="o-btn o-btn-quiet"
            disabled={save.isPending}
            onClick={onClose}
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            className="o-btn o-btn-primary"
            disabled={(!nameChanged && !scheduleChanged) || save.isPending}
            onClick={() => save.mutate()}
          >
            {save.isPending ? <Spinner size="xs" /> : null}
            {t("rank.form.saveChanges")}
          </button>
        </>
      }
    >
      <div className="o-ls-form">
        <GridNameField value={gridName} onChange={setGridName} />
        <LocalScheduleField
          schedule={schedule}
          onSchedule={setSchedule}
          time={time}
          onTime={(next) => {
            setTime(next);
            setTimeEdited(true);
          }}
          showTime={showTime}
          onShowTime={() => setShowTime(true)}
        />
        {schedule !== "manual" && searches > 0 ? (
          <dl className="o-ls-sum">
            <div>
              <dt>{t("ls.searches")}</dt>
              <dd className="o-tnum">
                {keywordCount}{" "}
                {t(
                  keywordCount === 1
                    ? "lsSchedule.keywordOne"
                    : "lsSchedule.keywordMany",
                )}{" "}
                × {t("ls.points", { points })} ={" "}
                <b>{searches.toLocaleString()}</b>
              </dd>
            </div>
            <div>
              <dt>{t("lsSchedule.perCheck")}</dt>
              <dd className="o-tnum">
                {t("lsSchedule.upTo")} <b>{formatLocalCost(perCheckUsd)}</b>
              </dd>
            </div>
            <div>
              <dt>{t("lsSchedule.estMonthly")}</dt>
              <dd className="o-tnum">
                {t("lsSchedule.upTo")}{" "}
                <b>{formatLocalCost(perCheckUsd * checksPerMonth)}</b> (
                {t(
                  checksPerMonth === 1
                    ? "lsSchedule.checkOne"
                    : "lsSchedule.checkMany",
                  { count: checksPerMonth.toLocaleString() },
                )}
                )
              </dd>
            </div>
          </dl>
        ) : schedule !== "manual" ? (
          <p className="o-ls-hint">{t("lsSchedule.noKeywords")}</p>
        ) : null}
        {schedule !== "manual" && planStatus === "free" ? (
          <p className="o-notice o-ls-strip">
            <LockIcon aria-hidden />
            <span>
              {t("rank.planSkipBody")}{" "}
              <Link
                className="o-ls-link"
                to={SUBSCRIBE_ROUTE}
                search={{ upgrade: true }}
              >
                {t("rank.upgrade")}
              </Link>
            </span>
          </p>
        ) : null}
      </div>
      {save.isError ? (
        <p className="o-error-strip o-ls-strip" role="alert">
          <WarningIcon aria-hidden />
          <span>
            {getStandardErrorMessage(save.error, t("lsSchedule.saveError"))}
          </span>
        </p>
      ) : null}
    </GlassDialog>
  );
}
