import { useState } from "react";
import { FunnelSimpleIcon } from "@phosphor-icons/react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/client/components/ui/popover";
import { fmtInt } from "@/client/components/optic";
import {
  EMPTY_PERFORMANCE_FILTERS,
  filterPerformanceRows,
  type PerformanceFilters,
  type PerformanceRowData,
} from "@/client/features/audit/results/AuditResultsTableFilterLogic";
import {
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
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setDraft(filters);
          // Bring the table up first, so the sheet opens under its button.
          document
            .querySelector(".o-area-audit .o-report")
            ?.scrollIntoView({ block: "start", behavior: "instant" });
        } else onApply(draft);
        setOpen(next);
      }}
    >
      <PopoverTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet o-sm"
            data-filter-trigger
          />
        }
      >
        <FunnelSimpleIcon aria-hidden />
        {hasChips ? t("common.editFilters") : t("audit.filter.filter")}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="o-pop o-area-audit-pop o-sheet gap-0"
      >
        <div className="o-pop-h">
          <b>{t("audit.lighthouse.filterTitle")}</b>
          <span>{t("audit.filter.applies")}</span>
        </div>
        <div className="o-sheet-body">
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
                <button
                  type="button"
                  onClick={() => set({ maxLcpSeconds: "" })}
                >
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
                  set({
                    maxLcpSeconds: event.target.value.replace(/[^\d.]/g, ""),
                  })
                }
              />
              <span className="o-unit">{t("audit.lighthouse.seconds")}</span>
            </label>
          </div>
        </div>
        <div className="o-filter-foot">
          <button
            type="button"
            className="o-btn o-btn-quiet o-sm"
            disabled={draftChips === 0}
            onClick={() =>
              setDraft({ ...EMPTY_PERFORMANCE_FILTERS, query: draft.query })
            }
          >
            {t("audit.pages.clearAllFilters")}
          </button>
          <button
            type="button"
            className="o-btn o-btn-primary o-sm"
            aria-live="polite"
            onClick={() => {
              onApply(draft);
              setOpen(false);
            }}
          >
            {shown === 0
              ? t("audit.lighthouse.noMatch")
              : shown === rows.length
                ? t("audit.lighthouse.showAll", {
                    count: fmtInt(shown),
                  })
                : t("audit.lighthouse.showSome", {
                    shown: fmtInt(shown),
                    total: fmtInt(rows.length),
                  })}
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
