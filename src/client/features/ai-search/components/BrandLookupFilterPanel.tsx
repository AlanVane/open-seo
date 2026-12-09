import { MinusIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
  fmtCompact,
  fmtInt,
  RangeFilter,
  Seg,
} from "@/client/components/optic";
import { formatPlatformLabel } from "@/client/features/ai-search/platformLabels";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import {
  EMPTY_DRAFT,
  type CitationDraft,
  type RangeSpec,
} from "./citationFilters";

export function BrandLookupFilterPanel({
  noun,
  values,
  onChange,
  onApply,
  shown,
  total,
  platforms,
  range,
  rangeData,
  placeholders,
}: {
  noun: { one: string; many: string; title: string };
  /** The draft being edited. */
  values: CitationDraft;
  onChange: (patch: Partial<CitationDraft>) => void;
  onApply: () => void;
  /** How many rows the draft would show, before it's applied. */
  shown: number;
  total: number;
  /** The platforms these rows come from. One platform needs no filter. */
  platforms: ("chat_gpt" | "google")[];
  range: RangeSpec;
  rangeData: (number | null)[];
  placeholders: { include: MessageKey; exclude: MessageKey };
}) {
  const t = useT();
  const hasAny = Object.values(values).some((value) => value.trim() !== "");
  return (
    <>
      <div className="o-pop-h">
        <b>{t("aiBrand.filterTitle", { noun: noun.title })}</b>
        <span>{t("aiBrand.filterApplies")}</span>
      </div>
      <div className="o-filter-body">
        <div className="o-fgroup">
          <div className="o-terms">
            <label>
              <span>{t("aiBrand.includeWords")}</span>
              <span className="o-field">
                <MagnifyingGlassIcon aria-hidden />
                <input
                  value={values.include}
                  placeholder={t(placeholders.include)}
                  aria-label={t("aiBrand.includeWordsAria")}
                  onChange={(event) =>
                    onChange({ include: event.target.value })
                  }
                />
              </span>
            </label>
            <label>
              <span>{t("aiBrand.excludeWords")}</span>
              <span className="o-field">
                <MinusIcon aria-hidden />
                <input
                  value={values.exclude}
                  placeholder={t(placeholders.exclude)}
                  aria-label={t("aiBrand.excludeWordsAria")}
                  onChange={(event) =>
                    onChange({ exclude: event.target.value })
                  }
                />
              </span>
            </label>
          </div>
        </div>
        <RangeFilter
          title={t(range.title)}
          stops={range.stops}
          openEnded
          data={rangeData}
          min={values.min}
          max={values.max}
          format={(n) => fmtCompact(n)}
          onChange={(min, max) => onChange({ min, max })}
          presets={range.presets}
        />
        {platforms.length > 1 ? (
          <div className="o-fgroup">
            <div className="o-fgroup-h">
              <b>{t("aiBrand.platform")}</b>
              <span className="o-hint">
                {values.platform
                  ? formatPlatformLabel(
                      values.platform === "google" ? "google" : "chat_gpt",
                    )
                  : t("aiBrand.any")}
              </span>
            </div>
            <Seg
              block
              label={t("aiBrand.platform")}
              value={values.platform || "all"}
              onChange={(value) =>
                onChange({ platform: value === "all" ? "" : value })
              }
              options={[
                { value: "all", label: t("aiBrand.all") },
                { value: "chat_gpt", label: "ChatGPT" },
                { value: "google", label: "Google AI Overview" },
              ]}
            />
          </div>
        ) : null}
      </div>
      <div className="o-filter-foot">
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          disabled={!hasAny}
          onClick={() => onChange(EMPTY_DRAFT)}
        >
          {t("aiBrand.clearAll")}
        </button>
        <button
          type="button"
          className="o-btn o-btn-primary o-sm"
          aria-live="polite"
          onClick={onApply}
        >
          {shown === 0
            ? t("aiBrand.noMatch", { noun: noun.many })
            : shown === total
              ? t("aiBrand.showAll", {
                  count: fmtInt(shown),
                  noun: shown === 1 ? noun.one : noun.many,
                })
              : t("aiBrand.showSome", {
                  shown: fmtInt(shown),
                  total: fmtInt(total),
                  noun: noun.many,
                })}
        </button>
      </div>
    </>
  );
}
