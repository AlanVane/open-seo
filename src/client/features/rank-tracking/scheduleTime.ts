import { parseDbTimestamp } from "@/client/lib/db-timestamp";
import type { Locale } from "@/shared/i18n";
import type { MessageKey } from "@/shared/i18n/messages";
import type {
  RankCheckScheduleTime,
  RankTrackingConfig,
} from "@/types/schemas/rank-tracking";

export const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** A weekday and time as the user picks it, in the browser's timezone. */
export type LocalScheduleTime = {
  weekday: number;
  hour: number;
  minute: number;
};

export function localScheduleTimeFrom(date: Date): LocalScheduleTime {
  return {
    weekday: date.getDay(),
    hour: date.getHours(),
    minute: date.getMinutes(),
  };
}

/** Same default the server picks: a random minute between 04:00 and 10:00 UTC. */
export function randomScheduleDate(): Date {
  const date = new Date();
  date.setUTCHours(
    4 + Math.floor(Math.random() * 6),
    Math.floor(Math.random() * 60),
    0,
    0,
  );
  return date;
}

function nextLocalOccurrence(time: LocalScheduleTime): Date {
  const date = new Date();
  date.setHours(time.hour, time.minute, 0, 0);
  date.setDate(date.getDate() + ((time.weekday - date.getDay() + 7) % 7));
  return date;
}

/** The server converts to UTC, so it needs the timezone the pick was made in. */
export function withBrowserTimeZone(
  time: LocalScheduleTime,
): RankCheckScheduleTime {
  return {
    ...time,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}

/** City part of the IANA name plus today's offset: "Los Angeles (UTC-7)". */
export function browserTimeZoneLabel(): string {
  const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
  const city = timeZone.slice(timeZone.lastIndexOf("/") + 1);
  const offsetMinutes = -new Date().getTimezoneOffset();
  const hours = Math.floor(Math.abs(offsetMinutes) / 60);
  const minutes = Math.abs(offsetMinutes) % 60;
  const offset = `${offsetMinutes < 0 ? "-" : "+"}${hours}${minutes ? `:${String(minutes).padStart(2, "0")}` : ""}`;
  return `${city.replaceAll("_", " ")} (UTC${offset})`;
}

type Translate = (
  key: MessageKey,
  params?: Record<string, string | number>,
) => string;

function weekdayName(weekday: number, locale: Locale, style: "long" | "short") {
  // 7 January 2024 was a Sunday.
  return new Date(2024, 0, 7 + weekday).toLocaleDateString(
    locale === "zh-CN" ? "zh-CN" : "en-US",
    { weekday: style },
  );
}

export function describeSchedule(
  interval: Exclude<RankTrackingConfig["scheduleInterval"], "manual">,
  time: LocalScheduleTime,
  t: Translate,
  locale: Locale,
): string {
  const date = nextLocalOccurrence(time);
  const localTime = date.toLocaleTimeString(
    locale === "zh-CN" ? "zh-CN" : "en-US",
    { hour: "numeric", minute: "2-digit" },
  );
  const utcTime = date.toLocaleTimeString("en-GB", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
  });
  const utcWeekday =
    interval === "weekly" && date.getUTCDay() !== date.getDay()
      ? `${weekdayName(date.getUTCDay(), locale, "short")} `
      : "";
  const utc = `${utcWeekday}${utcTime}`;
  if (interval === "daily") {
    return t("rank.form.runsDaily", { time: localTime, utc });
  }
  if (interval === "weekly") {
    const weekday = weekdayName(
      time.weekday,
      locale,
      locale === "zh-CN" ? "short" : "long",
    );
    return t("rank.form.runsWeekly", {
      weekday: locale === "zh-CN" ? weekday.replace(/^周/, "") : weekday,
      time: localTime,
      utc,
    });
  }
  return t("rank.form.runsMonthly", { time: localTime, utc });
}

export function formatNextCheck(nextCheckAt: string): string {
  return parseDbTimestamp(nextCheckAt).toLocaleString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
