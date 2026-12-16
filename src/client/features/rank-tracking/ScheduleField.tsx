import { useId, useState } from "react";
import { InfoIcon } from "@phosphor-icons/react";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/client/components/ui/field";
import { Input } from "@/client/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";
import type { RankTrackingConfig } from "@/types/schemas/rank-tracking";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import {
  WEEKDAYS,
  browserTimeZoneLabel,
  describeSchedule,
  type LocalScheduleTime,
} from "./scheduleTime";

type Schedule = RankTrackingConfig["scheduleInterval"];

const SCHEDULE_ITEMS: { value: Schedule; labelKey: MessageKey }[] = [
  { value: "daily", labelKey: "rank.form.schedule.daily" },
  { value: "weekly", labelKey: "rank.form.schedule.weekly" },
  { value: "monthly", labelKey: "rank.form.schedule.monthly" },
  { value: "manual", labelKey: "rank.form.schedule.manual" },
];

function weekdayItems(locale: "en" | "zh-CN") {
  return WEEKDAYS.map((_, index) => ({
    value: index,
    label: new Date(2024, 0, 7 + index).toLocaleDateString(
      locale === "zh-CN" ? "zh-CN" : "en-US",
      { weekday: "long" },
    ),
  }));
}

type Props = {
  schedule: Schedule;
  onScheduleChange: (schedule: Schedule) => void;
  scheduleTime: LocalScheduleTime;
  onScheduleTimeChange: (scheduleTime: LocalScheduleTime) => void;
  /** AI visibility pauses tracking instead of offering a manual schedule. */
  allowManual?: boolean;
  allowedIntervals?: readonly Schedule[];
};

export function ScheduleField({
  schedule,
  onScheduleChange,
  scheduleTime,
  onScheduleTimeChange,
  allowManual = true,
  allowedIntervals,
}: Props) {
  const t = useT();
  const { locale } = useI18n();
  const id = useId();
  const items = SCHEDULE_ITEMS.filter(
    ({ value }) =>
      (allowManual || value !== "manual") &&
      (!allowedIntervals || allowedIntervals.includes(value)),
  ).map((item) => ({ value: item.value, label: t(item.labelKey) }));
  const weekdayItemsForLocale = weekdayItems(locale);
  const [showScheduleTime, setShowScheduleTime] = useState(false);

  return (
    <Field>
      <FieldLabel htmlFor={id}>{t("rank.form.schedule")}</FieldLabel>
      <Select
        items={items}
        value={schedule}
        onValueChange={(value) => {
          if (value) onScheduleChange(value);
        }}
      >
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {schedule !== "manual" && (
        <FieldDescription>
          {describeSchedule(schedule, scheduleTime, t, locale)}
          {!showScheduleTime && (
            <>
              {" "}
              &middot;{" "}
              <button
                type="button"
                className="o-ws-link"
                onClick={() => setShowScheduleTime(true)}
              >
                {t("rank.form.change")}
              </button>
            </>
          )}
        </FieldDescription>
      )}
      {schedule !== "manual" && showScheduleTime && (
        <>
          <div className="flex gap-2">
            {schedule === "weekly" && (
              <Select
                items={weekdayItemsForLocale}
                value={scheduleTime.weekday}
                onValueChange={(weekday) => {
                  if (weekday !== null) {
                    onScheduleTimeChange({ ...scheduleTime, weekday });
                  }
                }}
              >
                <SelectTrigger aria-label={t("rank.form.dayOfWeek")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {weekdayItemsForLocale.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Input
              type="time"
              className="w-auto"
              aria-label={t("rank.form.timeOfDay")}
              value={`${String(scheduleTime.hour).padStart(2, "0")}:${String(scheduleTime.minute).padStart(2, "0")}`}
              onChange={(e) => {
                const [hour, minute] = e.target.value.split(":").map(Number);
                // Clearing the field yields "", which has no time to keep.
                if (Number.isNaN(hour) || Number.isNaN(minute)) return;
                onScheduleTimeChange({ ...scheduleTime, hour, minute });
              }}
            />
          </div>
          <FieldDescription>
            {t("rank.form.localTimezone", {
              zone: browserTimeZoneLabel(),
            })}
          </FieldDescription>
        </>
      )}
      {schedule === "daily" && (
        <p className="flex items-start gap-1.5 text-xs text-warning">
          <InfoIcon className="mt-0.5 size-3.5 shrink-0" />
          {t("rank.form.dailyWarning")}
        </p>
      )}
    </Field>
  );
}
