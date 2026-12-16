import { useState } from "react";
import {
  EMPTY_PERFORMANCE_FILTERS,
  filterPerformanceRows,
  type PerformanceFilters,
  type PerformanceRowData,
} from "@/client/features/audit/results/AuditResultsTableFilterLogic";
import {
  AuditFilterSheet,
  ChoiceGroup,
  NumberRange,
  type FilterChip,
} from "@/client/features/audit/results/filterParts";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

const DEVICE_CHOICES = [
  { value: "all", labelKey: "audit.lighthouse.deviceBoth" },
  { value: "mobile", labelKey: "audit.lighthouse.mobile" },
  { value: "desktop", labelKey: "audit.lighthouse.desktop" },
] as const;

const STATUS_CHOICES = [
  { value: "all", labelKey: "audit.filter.any" },
  { value: "ok", labelKey: "audit.lighthouse.finished" },
  { value: "failed", labelKey: "audit.pages.failed" },
] as const;

type Translate = (key: MessageKey) => string;

function range(min: string, max: string, t: Translate) {
  if (min && max)
    return t("audit.filter.range")
      .replace("{min}", min)
      .replace("{max}", max)
      .replace("{unit}", "");
  return min
    ? t("audit.filter.minPlus").replace("{min}", min).replace("{unit}", "")
    : t("audit.filter.upTo").replace("{max}", max).replace("{unit}", "");
}

export function chipsFor(
  filters: PerformanceFilters,
  set: (patch: Partial<PerformanceFilters>) => void,
  t: Translate,
): FilterChip[] {
  const chips: FilterChip[] = [];
  if (filters.device !== "all")
    chips.push({
      id: "device",
      name: t("audit.lighthouse.colDevice"),
      value: t(
        filters.device === "mobile"
          ? "audit.lighthouse.mobile"
          : "audit.lighthouse.desktop",
      ),
      clear: () => set({ device: "all" }),
    });
  if (filters.status !== "all")
    chips.push({
      id: "status",
      name: t("audit.lighthouse.check"),
      value: t(
        filters.status === "ok"
          ? "audit.lighthouse.finished"
          : "audit.pages.failed",
      ),
      clear: () => set({ status: "all" }),
    });
  if (filters.minPerf || filters.maxPerf)
    chips.push({
      id: "perf",
      name: t("audit.lighthouse.colPerformance"),
      value: range(filters.minPerf, filters.maxPerf, t),
      clear: () => set({ minPerf: "", maxPerf: "" }),
    });
  if (filters.minSeo || filters.maxSeo)
    chips.push({
      id: "seo",
      name: t("audit.lighthouse.colSeo"),
      value: range(filters.minSeo, filters.maxSeo, t),
      clear: () => set({ minSeo: "", maxSeo: "" }),
    });
  if (filters.maxLcpSeconds)
    chips.push({
      id: "lcp",
      name: "LCP",
      value: t("audit.filter.upTo")
        .replace("{max}", filters.maxLcpSeconds)
        .replace("{unit}", " s"),
      clear: () => set({ maxLcpSeconds: "" }),
    });
  return chips;
}

export function PerformanceFilterSheet({
  rows,
  filters,
  hasChips,
  onApply,
}: {
  rows: PerformanceRowData[];
  filters: PerformanceFilters;
  hasChips: boolean;
  onApply: (filters: PerformanceFilters) => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(filters);
  const set = (patch: Partial<PerformanceFilters>) =>
    setDraft((current) => ({ ...current, ...patch }));
  const shown = filterPerformanceRows(rows, draft).length;
  const draftChips = chipsFor(draft, set, t).length;

  return (
    <AuditFilterSheet
      title={t("audit.filter.lighthouseNoun")}
      noun={t("audit.filter.checksNoun")}
      open={open}
      hasChips={hasChips}
      active={draftChips > 0}
      shown={shown}
      total={rows.length}
      onOpen={() => {
        setDraft(filters);
        setOpen(true);
      }}
      onApply={() => {
        onApply(draft);
        setOpen(false);
      }}
      onClear={() =>
        setDraft({ ...EMPTY_PERFORMANCE_FILTERS, query: draft.query })
      }
    >
      <ChoiceGroup
        title={t("audit.lighthouse.colDevice")}
        choices={DEVICE_CHOICES.map((choice) => ({
          value: choice.value,
          label: t(choice.labelKey),
        }))}
        value={draft.device}
        onChange={(device) => set({ device })}
      />
      <ChoiceGroup
        title={t("audit.lighthouse.check")}
        choices={STATUS_CHOICES.map((choice) => ({
          value: choice.value,
          label: t(choice.labelKey),
        }))}
        value={draft.status}
        onChange={(status) => set({ status })}
      />
      <NumberRange
        title={t("audit.lighthouse.performanceScore")}
        min={draft.minPerf}
        max={draft.maxPerf}
        onChange={(minPerf, maxPerf) => set({ minPerf, maxPerf })}
      />
      <NumberRange
        title={t("audit.lighthouse.seoScore")}
        min={draft.minSeo}
        max={draft.maxSeo}
        onChange={(minSeo, maxSeo) => set({ minSeo, maxSeo })}
      />
      <div className="o-fgroup">
        <div className="o-fgroup-h">
          <b>{t("audit.lighthouse.lcp")}</b>
          {draft.maxLcpSeconds ? (
            <button type="button" onClick={() => set({ maxLcpSeconds: "" })}>
              {t("common.clear")}
            </button>
          ) : null}
        </div>
        <label className="o-field o-lcp-field">
          <span className="o-unit">{t("audit.lighthouse.atMost")}</span>
          <input
            inputMode="decimal"
            value={draft.maxLcpSeconds}
            placeholder="2.5"
            aria-label={t("audit.lighthouse.lcpAria")}
            onChange={(event) =>
              set({ maxLcpSeconds: event.target.value.replace(/[^\d.]/g, "") })
            }
          />
          <span className="o-unit">{t("audit.lighthouse.seconds")}</span>
        </label>
      </div>
    </AuditFilterSheet>
  );
}
