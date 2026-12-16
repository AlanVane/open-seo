import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAuditPages } from "@/serverFunctions/audit";
import {
  EMPTY_PAGES_FILTERS,
  toPagesQuery,
  type PagesFilters,
} from "@/client/features/audit/results/AuditResultsTableFilterLogic";
import type { AuditRef } from "@/client/features/audit/results/issueData";
import {
  AuditFilterSheet,
  ChoiceGroup,
  NumberRange,
  type FilterChip,
} from "@/client/features/audit/results/filterParts";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

const STATUS_CHOICES = [
  { value: "all", labelKey: "audit.filter.any" },
  { value: "ok", labelKey: "audit.pages.status2xx" },
  { value: "redirect", labelKey: "audit.pages.status3xx" },
  { value: "error", labelKey: "audit.pages.statusError" },
  { value: "missing", labelKey: "audit.pages.noStatus" },
] as const;

const FETCH_CHOICES = [
  { value: "all", labelKey: "audit.filter.any" },
  { value: "ok", labelKey: "audit.pages.read" },
  { value: "error", labelKey: "audit.pages.failed" },
  { value: "blocked", labelKey: "audit.pages.blocked" },
  { value: "rate_limited", labelKey: "audit.pages.rateLimited" },
] as const;

const ALT_CHOICES = [
  { value: "all", labelKey: "audit.filter.any" },
  { value: "yes", labelKey: "audit.pages.missingAlt" },
  { value: "no", labelKey: "audit.pages.allAlt" },
] as const;

type Translate = (key: MessageKey) => string;

function labelOf<T extends string>(
  choices: readonly { value: T; labelKey: MessageKey }[],
  value: T,
  t: Translate,
) {
  const choice = choices.find((item) => item.value === value);
  return choice ? t(choice.labelKey) : value;
}

function rangeLabel(min: string, max: string, unit: string, t: Translate) {
  if (min && max)
    return t("audit.filter.range" as MessageKey)
      .replace("{min}", min)
      .replace("{max}", max)
      .replace("{unit}", unit);
  if (min)
    return t("audit.filter.minPlus" as MessageKey)
      .replace("{min}", min)
      .replace("{unit}", unit);
  return t("audit.filter.upTo" as MessageKey)
    .replace("{max}", max)
    .replace("{unit}", unit);
}

export function chipsFor(
  filters: PagesFilters,
  set: (patch: Partial<PagesFilters>) => void,
  t: Translate,
): FilterChip[] {
  const chips: FilterChip[] = [];
  if (filters.status !== "all")
    chips.push({
      id: "status",
      name: t("audit.pages.status"),
      value: labelOf(STATUS_CHOICES, filters.status, t),
      clear: () => set({ status: "all" }),
    });
  if (filters.fetchClass !== "all")
    chips.push({
      id: "fetch",
      name: t("audit.pages.crawl"),
      value: labelOf(FETCH_CHOICES, filters.fetchClass, t),
      clear: () => set({ fetchClass: "all" }),
    });
  if (filters.missingAlt !== "all")
    chips.push({
      id: "alt",
      name: t("audit.pages.images"),
      value: labelOf(ALT_CHOICES, filters.missingAlt, t),
      clear: () => set({ missingAlt: "all" }),
    });
  if (filters.minWords || filters.maxWords)
    chips.push({
      id: "words",
      name: t("audit.pages.words"),
      value: rangeLabel(filters.minWords, filters.maxWords, "", t),
      clear: () => set({ minWords: "", maxWords: "" }),
    });
  if (filters.minResponseMs || filters.maxResponseMs)
    chips.push({
      id: "speed",
      name: t("audit.pages.response"),
      value: rangeLabel(filters.minResponseMs, filters.maxResponseMs, " ms", t),
      clear: () => set({ minResponseMs: "", maxResponseMs: "" }),
    });
  return chips;
}

export function PagesFilterSheet({
  auditRef,
  filters,
  hasChips,
  totalCount,
  onApply,
}: {
  auditRef: AuditRef;
  filters: PagesFilters;
  hasChips: boolean;
  totalCount: number;
  onApply: (filters: PagesFilters) => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  // The sheet edits a draft; the table changes when it closes.
  const [draft, setDraft] = useState(filters);
  const set = (patch: Partial<PagesFilters>) =>
    setDraft((current) => ({ ...current, ...patch }));
  const countQuery = useQuery({
    queryKey: ["audit-pages-count", auditRef, draft],
    enabled: open,
    placeholderData: keepPreviousData,
    queryFn: async () =>
      (
        await getAuditPages({
          data: { ...auditRef, ...toPagesQuery(draft), page: 1, pageSize: 1 },
        })
      ).totalCount,
  });
  const shown = countQuery.data;
  const draftChips = chipsFor(draft, set, t).length;

  return (
    <AuditFilterSheet
      title={t("audit.filter.pagesNoun")}
      noun={t("audit.filter.pagesNoun")}
      open={open}
      hasChips={hasChips}
      active={draftChips > 0}
      shown={shown}
      total={totalCount}
      onOpen={() => {
        setDraft(filters);
        setOpen(true);
      }}
      onApply={() => {
        onApply(draft);
        setOpen(false);
      }}
      onClear={() => setDraft({ ...EMPTY_PAGES_FILTERS, query: draft.query })}
    >
      <ChoiceGroup
        title={t("audit.pages.status")}
        choices={STATUS_CHOICES.map((choice) => ({
          value: choice.value,
          label: t(choice.labelKey),
        }))}
        value={draft.status}
        onChange={(status) => set({ status })}
      />
      <ChoiceGroup
        title={t("audit.pages.crawl")}
        choices={FETCH_CHOICES.map((choice) => ({
          value: choice.value,
          label: t(choice.labelKey),
        }))}
        value={draft.fetchClass}
        onChange={(fetchClass) => set({ fetchClass })}
      />
      <ChoiceGroup
        title={t("audit.pages.images")}
        choices={ALT_CHOICES.map((choice) => ({
          value: choice.value,
          label: t(choice.labelKey),
        }))}
        value={draft.missingAlt}
        onChange={(missingAlt) => set({ missingAlt })}
      />
      <NumberRange
        title={t("audit.pages.words")}
        min={draft.minWords}
        max={draft.maxWords}
        onChange={(minWords, maxWords) => set({ minWords, maxWords })}
      />
      <NumberRange
        title={t("audit.pages.responseTime")}
        unit="ms"
        min={draft.minResponseMs}
        max={draft.maxResponseMs}
        onChange={(minResponseMs, maxResponseMs) =>
          set({ minResponseMs, maxResponseMs })
        }
      />
    </AuditFilterSheet>
  );
}

const GHOST = [44, 30, 52, 38, 48, 34];

export function PagesGhost() {
  const t = useT();
  return (
    <div
      className="o-tbl o-skeleton o-pages-ghost"
      aria-busy
      aria-label={t("audit.pages.loading")}
    >
      {GHOST.map((width, index) => (
        <div key={index} className="o-row" aria-hidden>
          <span className="o-cell">
            <span className="o-ghost" style={{ width: `${width}%` }} />
          </span>
          <span className="o-cell">
            <span className="o-ghost" style={{ width: 34, height: 14 }} />
          </span>
          <span className="o-cell">
            <span className="o-ghost" style={{ width: `${width + 20}%` }} />
          </span>
          <span className="o-cell">
            <span
              className="o-ghost"
              style={{ width: 40, marginLeft: "auto" }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}
