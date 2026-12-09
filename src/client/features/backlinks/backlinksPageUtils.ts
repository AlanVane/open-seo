import { getClientLocale, getClientT } from "@/client/i18n/getClientT";

export function formatRelativeTimestamp(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return getClientT()("bl.recently");
  return parsed.toLocaleString(
    getClientLocale() === "zh-CN" ? "zh-CN" : "en-US",
    {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    },
  );
}
