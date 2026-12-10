import { useMemo } from "react";
import { MinusIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
  fmtCompact,
  fmtInt,
  RangeFilter,
  Spinner,
} from "@/client/components/optic";
import type { SavedKeywordRow } from "@/types/keywords";
import {
  activeGroups,
  compileSavedKeywordsFilters,
  EMPTY_SAVED_KEYWORDS_FILTERS,
  matchesSavedKeywordFilters,
  type SavedKeywordsFilterValues,
} from "./savedKeywordsFilterTypes";
import { useT } from "@/client/i18n/I18nProvider";

const VOLUME_STOPS = [
  0, 10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000,
];
const CPC_STOPS = [0, 0.25, 0.5, 1, 2, 3, 5, 8, 12, 20, 35, 50];
const KD_STOPS = Array.from({ length: 21 }, (_, index) => index * 5);

/**
 * The filter sheet's body. It edits a draft; the apply button counts what the
 * draft would show among `rows` (every saved keyword in the chosen tags).
 */
export function SavedKeywordsFilterPanel({
  rows,
  values,
  onChange,
  onApply,
}: {
  /** Undefined while every saved keyword is still loading. */
  rows: SavedKeywordRow[] | undefined;
  values: SavedKeywordsFilterValues;
  onChange: (patch: Partial<SavedKeywordsFilterValues>) => void;
  onApply: () => void;
}) {
  const t = useT();
  const shown = useMemo(() => {
    if (!rows) return null;
    const filters = compileSavedKeywordsFilters(values);
    return rows.filter((row) => matchesSavedKeywordFilters(row, filters, []))
      .length;
  }, [rows, values]);
  const loaded = rows ?? [];
  const hasAny = activeGroups(values).length > 0;
  const words = [values.include, values.exclude]
    .flatMap((value) => value.split(/[,+]/))
    .filter((term) => term.trim() !== "").length;

  return (
    <>
      <div className="o-pop-h">
        <b>{t("saved.filterTitle")}</b>
        <span>{t("saved.applies")}</span>
      </div>
      <div className="o-filter-body">
        <div className="o-fgroup">
          <div className="o-fgroup-h">
            <b>{t("saved.words")}</b>
            <span className="o-hint o-tnum">
              {words === 0
                ? t("saved.any")
                : t(words === 1 ? "saved.wordOne" : "saved.wordMany", {
                    count: words,
                  })}
            </span>
            {words > 0 ? (
              <button
                type="button"
                onClick={() => onChange({ include: "", exclude: "" })}
              >
                {t("common.clear")}
              </button>
            ) : null}
          </div>
          <div className="o-terms">
            <label>
              <span>{t("saved.include")}</span>
              <span className="o-field">
                <MagnifyingGlassIcon aria-hidden />
                <input
                  value={values.include}
                  placeholder={t("saved.includePlaceholder")}
                  aria-label={t("saved.includeAria")}
                  onChange={(event) =>
                    onChange({ include: event.target.value })
                  }
                />
              </span>
            </label>
            <label>
              <span>{t("saved.exclude")}</span>
              <span className="o-field">
                <MinusIcon aria-hidden />
                <input
                  value={values.exclude}
                  placeholder={t("saved.excludePlaceholder")}
                  aria-label={t("saved.excludeAria")}
                  onChange={(event) =>
                    onChange({ exclude: event.target.value })
                  }
                />
              </span>
            </label>
          </div>
        </div>
        <RangeFilter
          title={t("saved.searchVolume")}
          stops={VOLUME_STOPS}
          openEnded
          data={loaded.map((row) => row.searchVolume)}
          min={values.minVol}
          max={values.maxVol}
          format={(n) => fmtCompact(n)}
          onChange={(min, max) => onChange({ minVol: min, maxVol: max })}
          presets={[
            { label: t("saved.preset.under1k"), min: "", max: "999" },
            { label: t("saved.preset.100plus"), min: "100", max: "" },
            { label: t("saved.preset.1kplus"), min: "1000", max: "" },
            { label: t("saved.preset.10kplus"), min: "10000", max: "" },
          ]}
        />
        <RangeFilter
          title={t("saved.keywordDifficulty")}
          stops={KD_STOPS}
          data={loaded.map((row) => row.keywordDifficulty)}
          min={values.minKd}
          max={values.maxKd}
          format={(n) => String(n)}
          onChange={(min, max) => onChange({ minKd: min, maxKd: max })}
          presets={[
            { label: t("saved.preset.easy"), min: "", max: "29" },
            { label: t("saved.preset.medium"), min: "30", max: "49" },
            { label: t("saved.preset.hard"), min: "50", max: "69" },
            { label: t("saved.preset.veryHard"), min: "70", max: "" },
          ]}
        />
        <RangeFilter
          title={t("saved.costPerClick")}
          unit="$"
          stops={CPC_STOPS}
          openEnded
          step="0.01"
          data={loaded.map((row) => row.cpc)}
          min={values.minCpc}
          max={values.maxCpc}
          format={(n) => `$${n}`}
          onChange={(min, max) => onChange({ minCpc: min, maxCpc: max })}
          presets={[
            { label: t("saved.preset.under1"), min: "", max: "0.99" },
            { label: t("saved.preset.1to5"), min: "1", max: "5" },
            { label: t("saved.preset.5plus"), min: "5", max: "" },
          ]}
        />
      </div>
      <div className="o-filter-foot">
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          disabled={!hasAny}
          onClick={() => onChange(EMPTY_SAVED_KEYWORDS_FILTERS)}
        >
          {t("saved.clearAllShort")}
        </button>
        <button
          type="button"
          className="o-btn o-btn-primary o-sm"
          aria-live="polite"
          onClick={onApply}
        >
          {shown == null ? (
            <>
              <Spinner size="xs" />
              {t("saved.counting")}
            </>
          ) : shown === 0 ? (
            t("saved.noMatch")
          ) : shown === loaded.length ? (
            t("saved.showAll", { count: fmtInt(shown) })
          ) : (
            t("saved.showSome", {
              shown: fmtInt(shown),
              total: fmtInt(loaded.length),
            })
          )}
        </button>
      </div>
    </>
  );
}
