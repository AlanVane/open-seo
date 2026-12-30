import { fmtCompact, rangeText } from "@/client/components/optic";
import type { MessageKey } from "@/shared/i18n/messages";
import type {
  BacklinksTabFilterValues,
  ReferringDomainsFilterValues,
  TopPagesFilterValues,
} from "../backlinksFilterTypes";

type Preset = { label: MessageKey; min: string; max: string };

/** One section of a filter sheet, over the keys of one tab's filter values. */
export type FilterGroup<T> =
  | {
      kind: "terms";
      include: keyof T & string;
      exclude: keyof T & string;
      what: MessageKey;
      includePlaceholder: MessageKey;
      excludePlaceholder: MessageKey;
    }
  | {
      kind: "range";
      min: keyof T & string;
      max: keyof T & string;
      title: MessageKey;
      scale: "score" | "count";
      presets: Preset[];
    }
  | { kind: "follow"; linkType: keyof T & string }
  | {
      kind: "links";
      linkType: keyof T & string;
      hideLost: keyof T & string;
      hideBroken: keyof T & string;
    };

const SCORE_STOPS = Array.from({ length: 21 }, (_, index) => index * 5);
const COUNT_STOPS = [0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 5000, 10000];

export function scaleProps(scale: "score" | "count") {
  return scale === "score"
    ? { stops: SCORE_STOPS, openEnded: false, format: (n: number) => String(n) }
    : {
        stops: COUNT_STOPS,
        openEnded: true,
        format: (n: number) => fmtCompact(n),
      };
}

const AUTHORITY_PRESETS: Preset[] = [
  { label: "bl.preset.20plus", min: "20", max: "" },
  { label: "bl.preset.40plus", min: "40", max: "" },
  { label: "bl.preset.60plus", min: "60", max: "" },
];
const SPAM_PRESETS: Preset[] = [
  { label: "bl.preset.under10", min: "", max: "9" },
  { label: "bl.preset.under40", min: "", max: "39" },
  { label: "bl.preset.40plus", min: "40", max: "" },
];
const COUNT_PRESETS: Preset[] = [
  { label: "bl.preset.2plus", min: "2", max: "" },
  { label: "bl.preset.10plus", min: "10", max: "" },
  { label: "bl.preset.100plus", min: "100", max: "" },
];

export const LINK_GROUPS: FilterGroup<BacklinksTabFilterValues>[] = [
  {
    kind: "terms",
    include: "include",
    exclude: "exclude",
    what: "bl.linkingPage",
    includePlaceholder: "bl.placeholder.linkingPageInclude",
    excludePlaceholder: "bl.placeholder.termsExclude",
  },
  {
    kind: "range",
    min: "minDomainRank",
    max: "maxDomainRank",
    title: "bl.domainAuthority",
    scale: "score",
    presets: AUTHORITY_PRESETS,
  },
  {
    kind: "range",
    min: "minLinkAuthority",
    max: "maxLinkAuthority",
    title: "bl.authority",
    scale: "score",
    presets: AUTHORITY_PRESETS,
  },
  {
    kind: "range",
    min: "minSpamScore",
    max: "maxSpamScore",
    title: "bl.spam",
    scale: "score",
    presets: SPAM_PRESETS,
  },
  {
    kind: "links",
    linkType: "linkType",
    hideLost: "hideLost",
    hideBroken: "hideBroken",
  },
];

export const DOMAIN_GROUPS: FilterGroup<ReferringDomainsFilterValues>[] = [
  {
    kind: "terms",
    include: "include",
    exclude: "exclude",
    what: "bl.domain",
    includePlaceholder: "bl.placeholder.domainInclude",
    excludePlaceholder: "bl.placeholder.termsExclude",
  },
  {
    kind: "range",
    min: "minBacklinks",
    max: "maxBacklinks",
    title: "bl.backlinks",
    scale: "count",
    presets: COUNT_PRESETS,
  },
  {
    kind: "range",
    min: "minRank",
    max: "maxRank",
    title: "bl.domainAuthority",
    scale: "score",
    presets: AUTHORITY_PRESETS,
  },
  {
    kind: "range",
    min: "minSpamScore",
    max: "maxSpamScore",
    title: "bl.spam",
    scale: "score",
    presets: SPAM_PRESETS,
  },
];

export const PAGE_GROUPS: FilterGroup<TopPagesFilterValues>[] = [
  {
    kind: "terms",
    include: "include",
    exclude: "exclude",
    what: "bl.page",
    includePlaceholder: "bl.placeholder.pageInclude",
    excludePlaceholder: "bl.placeholder.pageExclude",
  },
  {
    kind: "range",
    min: "minBacklinks",
    max: "maxBacklinks",
    title: "bl.backlinks",
    scale: "count",
    presets: COUNT_PRESETS,
  },
  {
    kind: "range",
    min: "minReferringDomains",
    max: "maxReferringDomains",
    title: "bl.referringDomains",
    scale: "count",
    presets: COUNT_PRESETS,
  },
  {
    kind: "range",
    min: "minRank",
    max: "maxRank",
    title: "bl.pageAuthority",
    scale: "score",
    presets: AUTHORITY_PRESETS,
  },
];

/** An applied filter as a chip: a muted name, its value, and the keys it clears. */
export type FilterChip<T> = {
  id: string;
  name: string;
  value: string;
  keys: (keyof T & string)[];
};

export function filterChips<T extends Record<string, string>>(
  groups: FilterGroup<T>[],
  values: T,
  t: (key: MessageKey) => string,
): FilterChip<T>[] {
  const chips: FilterChip<T>[] = [];
  const set = (key: keyof T & string) => values[key].trim() !== "";
  for (const group of groups) {
    if (group.kind === "terms") {
      if (set(group.include))
        chips.push({
          id: group.include,
          name: t("bl.contains"),
          value: values[group.include],
          keys: [group.include],
        });
      if (set(group.exclude))
        chips.push({
          id: group.exclude,
          name: t("bl.excludes"),
          value: values[group.exclude],
          keys: [group.exclude],
        });
    } else if (group.kind === "range") {
      if (set(group.min) || set(group.max))
        chips.push({
          id: group.min,
          name: t(group.title),
          value: rangeText(
            values[group.min],
            values[group.max],
            scaleProps(group.scale).format,
          ),
          keys: [group.min, group.max],
        });
    } else {
      const type = values[group.linkType];
      if (type === "dofollow" || type === "nofollow")
        chips.push({
          id: group.linkType,
          name: "",
          value: t(type === "dofollow" ? "bl.followOnly" : "bl.nofollowOnly"),
          keys: [group.linkType],
        });
      if (group.kind === "follow") continue;
      if (values[group.hideLost] === "true")
        chips.push({
          id: group.hideLost,
          name: "",
          value: t("bl.lostHidden"),
          keys: [group.hideLost],
        });
      if (values[group.hideBroken] === "true")
        chips.push({
          id: group.hideBroken,
          name: "",
          value: t("bl.brokenHidden"),
          keys: [group.hideBroken],
        });
    }
  }
  return chips;
}
