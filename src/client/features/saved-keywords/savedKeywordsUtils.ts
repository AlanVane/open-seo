import type { CsvValue } from "@/client/lib/csv";
import { fromUsd, type Money } from "@/client/lib/money";
import { keywordResearchHeaders } from "@/client/features/keywords/state/keywordControllerActions";
import type { KeywordIntent, SavedKeywordRow } from "@/types/keywords";
import type { GetSavedKeywordsInput } from "@/types/schemas/keywords";
import { getClientLocale, getClientT } from "@/client/i18n/getClientT";

export const SAVED_KEYWORD_PAGE_SIZES = [50, 100, 250] as const;

export function savedKeywordExportHeaders() {
  const t = getClientT();
  return [
    ...keywordResearchHeaders(),
    t("saved.colTags"),
    t("saved.export.fetchedAt"),
  ];
}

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

export function savedKeywordExportRow(
  row: SavedKeywordRow,
  money: Money,
): CsvValue[] {
  return [
    row.keyword,
    row.searchVolume ?? "",
    row.cpc == null ? "" : fromUsd(row.cpc, money),
    row.competition ?? "",
    row.keywordDifficulty ?? "",
    row.intent ?? "",
    row.tags.map((tag) => tag.name).join(", "),
    row.fetchedAt ?? "",
  ];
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
