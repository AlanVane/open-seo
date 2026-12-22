import type { KeywordIntent } from "@/types/keywords";
import type { GetSavedKeywordsInput } from "@/types/schemas/keywords";
import { getClientLocale, getClientT } from "@/client/i18n/getClientT";

export const COMPACT_WIDTH = 640;
export const SAVED_KEYWORD_PAGE_SIZES = [50, 100, 250] as const;

export function savedKeywordsToastMessage(
  key: "saved.deleted" | "saved.tagsUpdated" | "saved.statsUpdated",
  count: number,
) {
  const t = getClientT();
  return t(key, {
    count,
    noun: t(count === 1 ? "saved.keywordOne" : "saved.keywordMany"),
  });
}

type SavedKeywordSort = GetSavedKeywordsInput["sort"];

export function toSavedKeywordSort(
  value: string | undefined,
): SavedKeywordSort {
  if (
    value === "keyword" ||
    value === "searchVolume" ||
    value === "cpc" ||
    value === "competition" ||
    value === "keywordDifficulty" ||
    value === "fetchedAt"
  ) {
    return value;
  }
  return "createdAt";
}

export function toKeywordIntent(value: string | null): KeywordIntent {
  switch (value) {
    case "informational":
    case "commercial":
    case "transactional":
    case "navigational":
      return value;
    default:
      return "unknown";
  }
}

/** "Today", "Nov 3", or "Nov 3, 2025" outside this year. */
export function formatFetchedDate(value: string, now = new Date()) {
  const date = new Date(value);
  if (date.toDateString() === now.toDateString()) {
    return getClientT()("saved.today");
  }
  const locale = getClientLocale() === "zh-CN" ? "zh-CN" : "en-US";
  return date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }),
  });
}
