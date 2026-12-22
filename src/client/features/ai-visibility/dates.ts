import { getClientLocale, getClientT } from "@/client/i18n/getClientT";

export function localDate(value: Date) {
  return [
    value.getFullYear(),
    String(value.getMonth() + 1).padStart(2, "0"),
    String(value.getDate()).padStart(2, "0"),
  ].join("-");
}

type DateFormats = {
  dateTime: Intl.DateTimeFormat;
  dateTimeYear: Intl.DateTimeFormat;
  day: Intl.DateTimeFormat;
};
const dateFormats = new Map<string, DateFormats>();

function formatsFor(locale: string) {
  const cached = dateFormats.get(locale);
  if (cached) return cached;
  const formats = {
    dateTime: new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }),
    dateTimeYear: new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }),
    day: new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }),
  };
  dateFormats.set(locale, formats);
  return formats;
}

function appLocale() {
  return getClientLocale() === "zh-CN" ? "zh-CN" : "en-US";
}

/** "Nov 29, 9:22 AM", with the year when it isn't this year. */
export function aiDate(value: string | null) {
  if (!value) return "–";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return getClientT()("aiVis.unavailable");
  const formats = formatsFor(appLocale());
  return date.getFullYear() === new Date().getFullYear()
    ? formats.dateTime.format(date)
    : formats.dateTimeYear.format(date);
}

/** "Nov 29" */
export function aiDay(value: string | number) {
  return formatsFor(appLocale()).day.format(new Date(value));
}
