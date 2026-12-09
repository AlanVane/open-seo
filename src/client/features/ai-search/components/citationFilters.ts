import { sortBy } from "remeda";
import {
  fmtCompact,
  rangeText,
  type GridSort,
} from "@/client/components/optic";
import { formatPlatformLabel } from "@/client/features/ai-search/platformLabels";
import type { MessageKey } from "@/shared/i18n/messages";
import type {
  CitationTab,
  QueriesFilterValues,
  TopPagesFilterValues,
} from "@/client/features/ai-search/brandLookupFilterTypes";

/**
 * The citations panel's filter plumbing: both tabs edit one draft shape, which
 * maps to and from each tab's stored filters, and shows as chips once applied.
 */

/** Both tabs' filters in one shape: words, platform, and a number range. */
export type CitationDraft = {
  include: string;
  exclude: string;
  platform: string;
  min: string;
  max: string;
};

export const EMPTY_DRAFT: CitationDraft = {
  include: "",
  exclude: "",
  platform: "",
  min: "",
  max: "",
};

export type RangeSpec = {
  title: MessageKey;
  stops: number[];
  presets: { label: string; min: string; max: string }[];
};

export const NOUNS: Record<
  CitationTab,
  { one: MessageKey; many: MessageKey; title: MessageKey }
> = {
  queries: {
    one: "aiBrand.noun.prompt.one",
    many: "aiBrand.noun.prompt.many",
    title: "aiBrand.noun.prompt.title",
  },
  pages: {
    one: "aiBrand.noun.page.one",
    many: "aiBrand.noun.page.many",
    title: "aiBrand.noun.page.title",
  },
};

export const RANGES: Record<CitationTab, RangeSpec> = {
  queries: {
    title: "aiBrand.aiVolume",
    stops: [0, 100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000],
    presets: [
      { label: "1K+", min: "1000", max: "" },
      { label: "10K+", min: "10000", max: "" },
      { label: "100K+", min: "100000", max: "" },
    ],
  },
  pages: {
    title: "aiBrand.mentions",
    stops: [0, 10, 25, 50, 100, 250, 500, 1000, 5000],
    presets: [
      { label: "50+", min: "50", max: "" },
      { label: "100+", min: "100", max: "" },
      { label: "500+", min: "500", max: "" },
    ],
  },
};

export const PLACEHOLDERS: Record<
  CitationTab,
  { include: MessageKey; exclude: MessageKey }
> = {
  queries: {
    include: "aiBrand.placeholder.queryInclude",
    exclude: "aiBrand.placeholder.queryExclude",
  },
  pages: {
    include: "aiBrand.placeholder.pageInclude",
    exclude: "aiBrand.placeholder.pageExclude",
  },
};

export const toPages = (draft: CitationDraft): TopPagesFilterValues => ({
  include: draft.include,
  exclude: draft.exclude,
  platform: draft.platform,
  minMentions: draft.min,
  maxMentions: draft.max,
});
export const toQueries = (draft: CitationDraft): QueriesFilterValues => ({
  include: draft.include,
  exclude: draft.exclude,
  platform: draft.platform,
  minVolume: draft.min,
  maxVolume: draft.max,
});
export const pagesDraft = (values: TopPagesFilterValues): CitationDraft => ({
  include: values.include,
  exclude: values.exclude,
  platform: values.platform,
  min: values.minMentions,
  max: values.maxMentions,
});
export const queriesDraft = (values: QueriesFilterValues): CitationDraft => ({
  include: values.include,
  exclude: values.exclude,
  platform: values.platform,
  min: values.minVolume,
  max: values.maxVolume,
});

/** Sorted by a number, rows without one last in either direction. */
export function sortRows<T>(
  rows: T[],
  sort: GridSort,
  value: (row: T) => number | null,
) {
  return sortBy(
    rows,
    [(row) => (value(row) == null ? 1 : 0), "asc"],
    [(row) => value(row) ?? 0, sort.dir],
  );
}

export type Chip = {
  key: keyof CitationDraft | "range";
  name: string;
  value: string;
};

export function chips(
  tab: CitationTab,
  draft: CitationDraft,
  t: (key: MessageKey) => string,
): Chip[] {
  const out: Chip[] = [];
  if (draft.include.trim())
    out.push({
      key: "include",
      name: t("aiBrand.chip.includes"),
      value: draft.include,
    });
  if (draft.exclude.trim())
    out.push({
      key: "exclude",
      name: t("aiBrand.chip.excludes"),
      value: draft.exclude,
    });
  if (draft.platform)
    out.push({
      key: "platform",
      name: t("aiBrand.chip.platform"),
      value: formatPlatformLabel(
        draft.platform === "google" ? "google" : "chat_gpt",
      ),
    });
  const range = rangeText(draft.min, draft.max, (n) => fmtCompact(n));
  if (range)
    out.push({
      key: "range",
      name: t(tab === "pages" ? "aiBrand.mentions" : "aiBrand.chip.volume"),
      value: range,
    });
  return out;
}
