import { FilterChip, FilterSheet, fmtInt } from "@/client/components/optic";
import { useMemo, useState } from "react";
import { MinusIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { fmtCompact, RangeFilter, rangeText } from "@/client/components/optic";
import {
  cpcRangeFormat,
  formatAmount,
  fromUsd,
  type Money,
} from "@/client/lib/money";
import { useMoney } from "@/client/lib/useMoney";
import type { RankTrackingRow } from "@/types/schemas/rank-tracking";
import {
  applyFilters,
  EMPTY_FILTERS,
  type Filters,
} from "../RankTrackingFilters";
import type { Device } from "./positions";
import { PositionFilter, positionText } from "./PositionFilter";
import { useT } from "@/client/i18n/I18nProvider";

const GROUPS = {
  include: ["include"],
  exclude: ["exclude"],
  desktop: ["minDesktopPos", "maxDesktopPos"],
  mobile: ["minMobilePos", "maxMobilePos"],
  volume: ["minVolume", "maxVolume"],
  kd: ["minKd", "maxKd"],
  cpc: ["minCpc", "maxCpc"],
} as const satisfies Record<string, readonly (keyof Filters)[]>;

type Group = keyof typeof GROUPS;

const GROUP_KEYS: Group[] = [
  "include",
  "exclude",
  "desktop",
  "mobile",
  "volume",
  "kd",
  "cpc",
];

function activeGroups(values: Filters): Group[] {
  return GROUP_KEYS.filter((group) =>
    GROUPS[group].some((key) => values[key].trim() !== ""),
  );
}

export function clearedGroup(values: Filters, group: Group): Filters {
  return {
    ...values,
    ...Object.fromEntries(GROUPS[group].map((key) => [key, ""])),
  };
}

function groupSummary(
  group: Group,
  v: Filters,
  t: ReturnType<typeof useT>,
  money: Money,
): [string, string] {
  switch (group) {
    case "include":
      return [t("rank.filters.includes"), v.include];
    case "exclude":
      return [t("rank.filters.excludes"), v.exclude];
    case "desktop":
      return [
        t("rank.filters.desktop"),
        positionText(v.minDesktopPos, v.maxDesktopPos, t),
      ];
    case "mobile":
      return [
        t("rank.filters.mobile"),
        positionText(v.minMobilePos, v.maxMobilePos, t),
      ];
    case "volume":
      return [
        t("rank.filters.volume"),
        rangeText(v.minVolume, v.maxVolume, fmtCompact),
      ];
    case "kd":
      return [
        t("rank.filters.difficulty"),
        rangeText(v.minKd, v.maxKd, String),
      ];
    case "cpc":
      return [
        t("rank.filters.cpc"),
        rangeText(v.minCpc, v.maxCpc, (n) => formatAmount(n, money)),
      ];
  }
}

/** For an empty filtered table: the one filter whose removal brings back the most keywords. */
export function bestFilterToRemove(
  rows: RankTrackingRow[],
  values: Filters,
  t: ReturnType<typeof useT>,
  money: Money,
) {
  let best: { group: Group; label: string; gain: number } | null = null;
  for (const group of activeGroups(values)) {
    const gain = applyFilters(rows, clearedGroup(values, group), money).length;
    if (gain > 0 && (!best || gain > best.gain)) {
      const [name, value] = groupSummary(group, values, t, money);
      best = { group, label: `${name} ${value}`, gain };
    }
  }
  return best;
}

/** The applied filters as chips, and the button that opens the sheet to edit them. */
export function FilterControls({
  rows,
  values,
  devices,
  depth,
  onApply,
}: {
  rows: RankTrackingRow[];
  values: Filters;
  /** How deep the tracker looks; bands below it can't happen. */
  depth: number;
  /** The devices this tracker checks; only those get a position filter. */
  devices: Device[];
  onApply: (values: Filters) => void;
}) {
  const t = useT();
  const money = useMoney();
  const [open, setOpen] = useState(false);
  // The sheet edits a draft. The table changes when it closes, so rows don't
  // jump around under it while you adjust.
  const [draft, setDraft] = useState<Filters>(values);
  const groups = activeGroups(values);

  const openSheet = () => {
    setDraft(values);
    // Bring the table up under the bar first, so the sheet opens below its
    // button with the table in view.
    document
      .querySelector(".rt-keywords")
      ?.scrollIntoView({ block: "start", behavior: "instant" });
    setOpen(true);
  };
  const applyAndClose = () => {
    if (JSON.stringify(draft) !== JSON.stringify(values)) onApply(draft);
    setOpen(false);
  };

  return (
    <div className="o-filters">
      {groups.map((group) => {
        const [name, value] = groupSummary(group, values, t, money);
        return (
          <FilterChip
            key={group}
            name={name}
            value={value}
            onEdit={openSheet}
            onRemove={() => onApply(clearedGroup(values, group))}
          />
        );
      })}
      <FilterSheet
        open={open}
        onOpen={openSheet}
        onClose={applyAndClose}
        active={groups.length}
        className="o-area-rank-tracking rt-filter-pop"
      >
        <FilterPanel
          rows={rows}
          values={draft}
          devices={devices}
          depth={depth}
          onChange={(patch) =>
            setDraft((current) => ({ ...current, ...patch }))
          }
          onApply={applyAndClose}
        />
      </FilterSheet>
    </div>
  );
}

const VOLUME_STOPS = [
  0, 10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000,
];
const CPC_STOPS = [0, 0.25, 0.5, 1, 2, 3, 5, 8, 12, 20, 35, 50];
const KD_STOPS = Array.from({ length: 21 }, (_, index) => index * 5);

function FilterPanel({
  rows,
  values,
  devices,
  depth,
  onChange,
  onApply,
}: {
  rows: RankTrackingRow[];
  values: Filters;
  devices: Device[];
  depth: number;
  onChange: (patch: Partial<Filters>) => void;
  onApply: () => void;
}) {
  const t = useT();
  const money = useMoney();
  // How many keywords the draft would show, before it's applied.
  const shown = useMemo(
    () => applyFilters(rows, values, money).length,
    [rows, values, money],
  );
  const hasAny = activeGroups(values).length > 0;

  return (
    <>
      <div className="o-pop-h">
        <b>{t("rank.filters.title")}</b>
        <span>{t("rank.filters.applies")}</span>
      </div>
      <div className="o-filter-body">
        <div className="o-fgroup">
          <div className="o-terms">
            <label>
              <span>{t("rank.filters.includeWords")}</span>
              <span className="o-field">
                <MagnifyingGlassIcon aria-hidden />
                <input
                  value={values.include}
                  placeholder={t("rank.filters.includePlaceholder")}
                  aria-label={t("rank.filters.includeAria")}
                  onChange={(event) =>
                    onChange({ include: event.target.value })
                  }
                />
              </span>
            </label>
            <label>
              <span>{t("rank.filters.excludeWords")}</span>
              <span className="o-field">
                <MinusIcon aria-hidden />
                <input
                  value={values.exclude}
                  placeholder={t("rank.filters.excludePlaceholder")}
                  aria-label={t("rank.filters.excludeAria")}
                  onChange={(event) =>
                    onChange({ exclude: event.target.value })
                  }
                />
              </span>
            </label>
          </div>
        </div>

        {devices.includes("desktop") ? (
          <PositionFilter
            title={
              devices.length > 1
                ? t("rank.filters.desktopPosition")
                : t("rank.filters.position")
            }
            positions={rows.map((row) => row.desktop.position)}
            checked={rows.filter((row) => row.desktop.checkedAt).length}
            depth={depth}
            min={values.minDesktopPos}
            max={values.maxDesktopPos}
            onChange={(min, max) =>
              onChange({ minDesktopPos: min, maxDesktopPos: max })
            }
          />
        ) : null}
        {devices.includes("mobile") ? (
          <PositionFilter
            title={
              devices.length > 1
                ? t("rank.filters.mobilePosition")
                : t("rank.filters.position")
            }
            positions={rows.map((row) => row.mobile.position)}
            checked={rows.filter((row) => row.mobile.checkedAt).length}
            depth={depth}
            min={values.minMobilePos}
            max={values.maxMobilePos}
            onChange={(min, max) =>
              onChange({ minMobilePos: min, maxMobilePos: max })
            }
          />
        ) : null}

        <RangeFilter
          title={t("rank.filters.searchVolume")}
          stops={VOLUME_STOPS}
          openEnded
          data={rows.map((row) => row.searchVolume)}
          min={values.minVolume}
          max={values.maxVolume}
          format={(n) => fmtCompact(n)}
          onChange={(min, max) => onChange({ minVolume: min, maxVolume: max })}
          presets={[
            { label: t("rank.filters.preset.under1k"), min: "", max: "999" },
            { label: t("rank.filters.preset.100plus"), min: "100", max: "" },
            { label: t("rank.filters.preset.1kplus"), min: "1000", max: "" },
            { label: t("rank.filters.preset.10kplus"), min: "10000", max: "" },
          ]}
        />
        <RangeFilter
          title={t("rank.filters.keywordDifficulty")}
          stops={KD_STOPS}
          data={rows.map((row) => row.keywordDifficulty)}
          min={values.minKd}
          max={values.maxKd}
          format={(n) => String(n)}
          onChange={(min, max) => onChange({ minKd: min, maxKd: max })}
          presets={[
            { label: t("rank.filters.preset.easy"), min: "", max: "29" },
            { label: t("rank.filters.preset.medium"), min: "30", max: "49" },
            { label: t("rank.filters.preset.hard"), min: "50", max: "69" },
            { label: t("rank.filters.preset.veryHard"), min: "70", max: "" },
          ]}
        />
        <RangeFilter
          title={t("rank.filters.costPerClick")}
          {...cpcRangeFormat(money)}
          stops={CPC_STOPS}
          openEnded
          step="0.01"
          data={rows.map((row) =>
            row.cpc == null ? null : fromUsd(row.cpc, money),
          )}
          min={values.minCpc}
          max={values.maxCpc}
          onChange={(min, max) => onChange({ minCpc: min, maxCpc: max })}

        />
      </div>
      <div className="o-filter-foot">
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          disabled={!hasAny}
          onClick={() => onChange(EMPTY_FILTERS)}
        >
          {t("rank.filters.clearAll")}
        </button>
        <button
          type="button"
          className="o-btn o-btn-primary o-sm"
          aria-live="polite"
          onClick={onApply}
        >
          {shown === 0
            ? t("rank.filters.noMatch")
            : shown === rows.length
              ? t("rank.filters.showAll", { count: fmtInt(shown) })
              : t("rank.filters.showSome", {
                  shown: fmtInt(shown),
                  total: fmtInt(rows.length),
                })}
        </button>
      </div>
    </>
  );
}
