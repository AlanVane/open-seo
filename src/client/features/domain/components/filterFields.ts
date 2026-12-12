import type {
  KeywordsFilterValues,
  PagesFilterValues,
} from "@/client/features/domain/types";
import { formatAmount, type Money } from "@/client/lib/money";
import { CURRENCY_SYMBOLS } from "@/shared/currency";
import type { RangeFilterDef, TextFilter } from "./DomainFilters";

/* The filters each table offers, in sheet order. */

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

// Top keywords
export const KEYWORD_TEXT_FILTERS: TextFilter<KeywordsFilterValues>[] = [
  {
    key: "include",
    chip: "domain.filter.includes",
    label: "domain.filter.includeTerms",
    placeholder: "domain.filter.includeTermsPlaceholder",
  },
  {
    key: "exclude",
    chip: "domain.filter.excludes",
    label: "domain.filter.excludeTerms",
    placeholder: "domain.filter.excludeTermsPlaceholder",
    exclude: true,
  },
];

// Traffic, then Volume: the order the filter tests count Min and Max fields in.
// CPC bounds are in the user's currency.
export const keywordRangeFilters = (
  money: Money,
): RangeFilterDef<KeywordsFilterValues>[] => [
  {
    title: "domain.filter.traffic",
    chip: "domain.filter.traffic",
    min: "minTraffic",
    max: "maxTraffic",
    format: (n) => compact.format(n),
    presets: [
      { label: "domain.filter.preset.10plus", min: "10", max: "" },
      { label: "domain.filter.preset.100plus", min: "100", max: "" },
      { label: "domain.filter.preset.1kplus", min: "1000", max: "" },
    ],
  },
  {
    title: "domain.filter.searchVolume",
    chip: "domain.filter.volumeChip",
    min: "minVol",
    max: "maxVol",
    format: (n) => compact.format(n),
    presets: [
      { label: "domain.filter.preset.under1k", min: "", max: "999" },
      { label: "domain.filter.preset.100plus", min: "100", max: "" },
      { label: "domain.filter.preset.1kplus", min: "1000", max: "" },
      { label: "domain.filter.preset.10kplus", min: "10000", max: "" },
    ],
  },
  {
    title: "domain.filter.rank",
    chip: "domain.filter.rank",
    min: "minRank",
    max: "maxRank",
    format: (n) => String(n),
    presets: [
      { label: "domain.filter.preset.top3", min: "1", max: "3" },
      { label: "domain.filter.preset.top10", min: "1", max: "10" },
      { label: "domain.filter.preset.11to20", min: "11", max: "20" },
      { label: "domain.filter.preset.21plus", min: "21", max: "" },
    ],
  },
  {
    title: "domain.filter.difficulty",
    chip: "domain.filter.difficultyChip",
    min: "minKd",
    max: "maxKd",
    format: (n) => String(n),
    presets: [
      { label: "domain.filter.preset.easy", min: "", max: "29" },
      { label: "domain.filter.preset.medium", min: "30", max: "49" },
      { label: "domain.filter.preset.hard", min: "50", max: "69" },
      { label: "domain.filter.preset.veryHard", min: "70", max: "" },
    ],
  },
  {
    title: "domain.filter.costPerClick",
    chip: "domain.filter.cpcChip",
    min: "minCpc",
    max: "maxCpc",
    unit: CURRENCY_SYMBOLS[money.currency],
    format: (n) => formatAmount(n, money),
    presets: [
      {
        label: "domain.filter.preset.under1",
        params: { symbol: CURRENCY_SYMBOLS[money.currency] },
        min: "",
        max: "0.99",
      },
      {
        label: "domain.filter.preset.1to5",
        params: { symbol: CURRENCY_SYMBOLS[money.currency] },
        min: "1",
        max: "5",
      },
      {
        label: "domain.filter.preset.5plus",
        params: { symbol: CURRENCY_SYMBOLS[money.currency] },
        min: "5",
        max: "",
      },
    ],
  },
];

// Top pages
export const PAGE_TEXT_FILTERS: TextFilter<PagesFilterValues>[] = [
  {
    key: "include",
    chip: "domain.filter.includes",
    label: "domain.filter.includePageTerms",
    placeholder: "domain.filter.includePageTermsPlaceholder",
  },
  {
    key: "exclude",
    chip: "domain.filter.excludes",
    label: "domain.filter.excludePageTerms",
    placeholder: "domain.filter.excludePageTermsPlaceholder",
    exclude: true,
  },
];

// Traffic, then Keywords: the order the filter tests count Min and Max in.
export const PAGE_RANGE_FILTERS: RangeFilterDef<PagesFilterValues>[] = [
  {
    title: "domain.filter.traffic",
    chip: "domain.filter.traffic",
    min: "minTraffic",
    max: "maxTraffic",
    format: (n) => compact.format(n),
    presets: [
      { label: "domain.filter.preset.10plus", min: "10", max: "" },
      { label: "domain.filter.preset.100plus", min: "100", max: "" },
      { label: "domain.filter.preset.1kplus", min: "1000", max: "" },
    ],
  },
  {
    title: "domain.filter.keywords",
    chip: "domain.filter.keywords",
    min: "minVol",
    max: "maxVol",
    format: (n) => compact.format(n),
    presets: [
      { label: "domain.filter.preset.5plusKeywords", min: "5", max: "" },
      { label: "domain.filter.preset.20plus", min: "20", max: "" },
      { label: "domain.filter.preset.100plus", min: "100", max: "" },
    ],
  },
];
