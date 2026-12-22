import {
  localizedLanguageLabel,
  SERP_LANGUAGE_OPTIONS,
} from "@/shared/keyword-locations";
import type { Locale } from "@/shared/i18n";
import { MAX_ORGANIC_DEPTH, pagesToDepth } from "@/shared/rank-tracking";
import { domainField } from "@/types/schemas/domain";
import { useId, type ReactNode } from "react";
import type { MessageKey } from "@/shared/i18n/messages";
import { GlobeIcon, XIcon } from "@phosphor-icons/react";
import { Seg } from "@/client/components/optic";
import { SerpLocationChip } from "@/client/components/SerpLocationCombobox";
import { usePrewarmSerpLocations } from "@/client/components/usePrewarmSerpLocations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";
import type { RankTrackingConfig } from "@/types/schemas/rank-tracking";
import {
  browserTimeZoneLabel,
  describeSchedule,
  WEEKDAYS,
  type LocalScheduleTime,
} from "../scheduleTime";
import { type SaveConfigInput } from "../useSaveConfigMutations";
import { useI18n, useT } from "@/client/i18n/I18nProvider";

export function languageItems(locale: Locale) {
  return SERP_LANGUAGE_OPTIONS.map((language) => ({
    value: language.code,
    label: localizedLanguageLabel(language, locale),
  }));
}

export function depthItems(t: ReturnType<typeof useT>) {
  return Array.from({ length: MAX_ORGANIC_DEPTH / 10 }, (_, i) => i + 1).map(
    (pages) => ({
      value: pagesToDepth(pages),
      label: t("rank.form.depth", {
        results: pages * 10,
        pages,
        noun: pages === 1 ? t("rank.form.page") : t("rank.form.pages"),
      }),
    }),
  );
}

export function validate(values: FormValues, t: ReturnType<typeof useT>) {
  const fields: Partial<Record<keyof FormValues, string>> = {};
  if (!values.domain.trim()) {
    fields.domain = t("rank.form.domainRequired");
  } else if (!domainField.safeParse(values.domain).success) {
    fields.domain = t("rank.form.domainInvalid");
  }
  if (values.targetingMode === "local" && !values.locationName) {
    fields.locationName = t("rank.form.cityRequired");
  }
  return Object.keys(fields).length > 0 ? { fields } : undefined;
}

export type FormValues = Omit<SaveConfigInput, "scheduleTime"> & {
  scheduleTime: LocalScheduleTime;
};

type Schedule = RankTrackingConfig["scheduleInterval"];

function weekdayItems(locale: "en" | "zh-CN") {
  return WEEKDAYS.map((_, index) => ({
    value: index,
    label: new Date(2024, 0, 7 + index).toLocaleDateString(
      locale === "zh-CN" ? "zh-CN" : "en-US",
      { weekday: "long" },
    ),
  }));
}

export function FieldRow({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: ReactNode;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <div className="rt-field" data-invalid={error ? "" : undefined}>
      {htmlFor ? (
        <label className="rt-label" htmlFor={htmlFor}>
          {label}
        </label>
      ) : (
        <span className="rt-label">{label}</span>
      )}
      {children}
      {error ? (
        <p
          className="rt-hint"
          data-tone="bad"
          role="alert"
          id={htmlFor ? `${htmlFor}-hint` : undefined}
        >
          {error}
        </p>
      ) : hint ? (
        <p className="rt-hint" id={htmlFor ? `${htmlFor}-hint` : undefined}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TargetingField({
  mode,
  onMode,
  locationName,
  onLocationName,
  countryCode,
  error,
}: {
  mode: "national" | "local";
  onMode: (mode: "national" | "local") => void;
  locationName: string | undefined;
  onLocationName: (locationName: string | undefined) => void;
  countryCode: string;
  error?: string;
}) {
  // Warm the city list the moment local targeting is in play.
  const t = useT();
  usePrewarmSerpLocations(countryCode, mode === "local");
  return (
    <FieldRow
      label={t("rank.form.whereSearch")}
      error={error}
      hint={mode === "local" ? undefined : t("rank.form.whereSearchHelp")}
    >
      <div className="rt-targeting">
        <Seg
          label={t("rank.form.whereSearch")}
          value={mode}
          onChange={onMode}
          options={[
            { value: "national", label: t("rank.form.wholeCountry") },
            { value: "local", label: t("rank.form.cityRegion") },
          ]}
        />
        {mode === "local" ? (
          <div className="rt-city" data-set={locationName ? "" : undefined}>
            <SerpLocationChip
              value={locationName}
              onChange={onLocationName}
              countryCode={countryCode}
              label={t("rank.form.cityRegionLabel")}
              trigger={
                <button
                  type="button"
                  className="rt-select-btn"
                  aria-invalid={error ? true : undefined}
                />
              }
              renderClear={({ onClick, label }) => (
                <button
                  type="button"
                  className="rt-field-clear"
                  aria-label={label}
                  onClick={onClick}
                >
                  <XIcon aria-hidden />
                </button>
              )}
            />
          </div>
        ) : null}
      </div>
    </FieldRow>
  );
}

const SCHEDULES: { value: Schedule; labelKey: MessageKey }[] = [
  { value: "daily", labelKey: "rank.form.schedule.daily" },
  { value: "weekly", labelKey: "rank.form.schedule.weekly" },
  { value: "monthly", labelKey: "rank.form.schedule.monthly" },
  { value: "manual", labelKey: "rank.form.schedule.manual" },
];

export function ScheduleRow({
  schedule,
  onSchedule,
  time,
  onTime,
  showTime,
  onShowTime,
}: {
  schedule: Schedule;
  onSchedule: (schedule: Schedule) => void;
  time: LocalScheduleTime;
  onTime: (time: LocalScheduleTime) => void;
  showTime: boolean;
  onShowTime: () => void;
}) {
  const t = useT();
  const { locale } = useI18n();
  const id = useId();
  const weekdayItemsForLocale = weekdayItems(locale);
  return (
    <div className="rt-field">
      <span className="rt-label">{t("rank.form.schedule")}</span>
      <Seg
        block
        label={t("rank.form.schedule")}
        value={schedule}
        onChange={onSchedule}
        options={SCHEDULES.map((item) => ({
          value: item.value,
          label: t(item.labelKey),
        }))}
      />
      {schedule === "manual" ? (
        <p className="rt-hint">{t("rank.form.scheduleManualHint")}</p>
      ) : (
        <>
          <p className="rt-hint">
            {describeSchedule(schedule, time, t, locale)}
            {showTime ? null : (
              <>
                {" · "}
                <button type="button" className="rt-link" onClick={onShowTime}>
                  {t("rank.form.changeTime")}
                </button>
              </>
            )}
          </p>
          {showTime ? (
            <div className="rt-time">
              {schedule === "weekly" ? (
                <Select
                  items={weekdayItemsForLocale}
                  value={time.weekday}
                  onValueChange={(weekday) => {
                    if (weekday !== null) onTime({ ...time, weekday });
                  }}
                >
                  <SelectTrigger
                    aria-label={t("rank.form.dayOfWeek")}
                    className="rt-select"
                  >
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
              ) : null}
              <span className="o-field rt-time-field">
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
              <span className="rt-time-zone">{browserTimeZoneLabel()}</span>
            </div>
          ) : null}
          {schedule === "daily" ? (
            <p className="rt-hint" data-tone="warn">
              {t("rank.form.dailyWarning")}
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}

export function DomainInputRow({
  id,
  value,
  error,
  autoFocus,
  onChange,
  onBlur,
}: {
  id: string;
  value: string;
  error: string | null;
  autoFocus: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const t = useT();
  return (
    <FieldRow
      label={t("rank.form.domain")}
      htmlFor={id}
      error={error}
      hint={t("rank.form.domainHint")}
    >
      <span className="o-field" data-invalid={error ? "" : undefined}>
        <GlobeIcon aria-hidden />
        <input
          id={id}
          name="domain"
          value={value}
          placeholder="example.com"
          autoComplete="off"
          spellCheck={false}
          autoFocus={autoFocus}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-hint`}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
        />
      </span>
    </FieldRow>
  );
}

/** A labelled glass select, full width, with an optional hint. */
export function SelectRow<T extends string | number>({
  label,
  id,
  items,
  value,
  onChange,
  hint,
}: {
  label: string;
  id: string;
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  hint?: string;
}) {
  return (
    <FieldRow label={label} htmlFor={id} hint={hint}>
      <Select
        items={items}
        value={value}
        onValueChange={(next) => {
          if (next !== null) onChange(next);
        }}
      >
        <SelectTrigger id={id} className="rt-select">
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
    </FieldRow>
  );
}
