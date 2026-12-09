import { useId } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Seg } from "@/client/components/optic";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";
import {
  GSC_BRANDED_CLASSIFICATIONS,
  type GscBrandedClassification,
} from "@/shared/gsc";
import {
  GSC_DEVICES,
  SEARCH_PERFORMANCE_TYPES,
  type SearchPerformanceDevice,
  type SearchPerformanceSearch,
  type SearchPerformanceType,
} from "@/types/schemas/search-performance";
import { countryName } from "./countries";
import { formatCount } from "./SearchPerformanceColumns";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

export const TYPE_LABELS: Record<SearchPerformanceType, MessageKey> = {
  web: "sp.filter.web",
  discover: "sp.filter.discover",
  googleNews: "sp.filter.news",
};
export const DEVICE_LABELS: Record<SearchPerformanceDevice, MessageKey> = {
  DESKTOP: "sp.filter.desktop",
  MOBILE: "sp.filter.mobile",
  TABLET: "sp.filter.tablet",
};
export const BRAND_LABELS: Record<GscBrandedClassification, MessageKey> = {
  BRANDED: "sp.filter.branded",
  NON_BRANDED: "sp.filter.nonBranded",
};

type Match = "contains" | "equals";

/** What the sheet edits. The report only changes when it is applied. */
export type FilterDraft = {
  type: SearchPerformanceType;
  device: SearchPerformanceDevice | "all";
  country: string;
  brand: GscBrandedClassification | "all";
  pageText: string;
  pageMatch: Match;
  queryText: string;
  queryMatch: Match;
};

export function draftFromSearch(search: SearchPerformanceSearch): FilterDraft {
  return {
    type: search.type ?? "web",
    device: search.device ?? "all",
    country: search.country ?? "",
    brand: search.brand ?? "all",
    pageText: search.pageText ?? "",
    pageMatch: search.pageMatch ?? "contains",
    queryText: search.queryText ?? "",
    queryMatch: search.queryMatch ?? "contains",
  };
}

/**
 * The URL update for a draft. Discover and Google News have no queries (so no
 * query filter or brand split), Google rejects a device filter on Discover,
 * and it can't combine the brand split with a query filter.
 */
export function searchFromDraft(
  draft: FilterDraft,
  previous: SearchPerformanceSearch,
): Partial<SearchPerformanceSearch> {
  const isWeb = draft.type === "web";
  const pageText = draft.pageText.trim();
  const queryText = isWeb ? draft.queryText.trim() : "";
  const typeChanged = draft.type !== (previous.type ?? "web");
  return {
    page: undefined,
    // Another search type has other tabs.
    ...(typeChanged ? { tab: undefined } : {}),
    type: isWeb ? undefined : draft.type,
    device:
      draft.type === "discover" || draft.device === "all"
        ? undefined
        : draft.device,
    country: draft.country || undefined,
    brand:
      isWeb && !queryText && draft.brand !== "all" ? draft.brand : undefined,
    pageText: pageText || undefined,
    pageMatch: pageText && draft.pageMatch === "equals" ? "equals" : undefined,
    queryText: queryText || undefined,
    queryMatch:
      queryText && draft.queryMatch === "equals" ? "equals" : undefined,
  };
}

const MATCH_OPTIONS: { value: Match; labelKey: MessageKey }[] = [
  { value: "contains", labelKey: "sp.filter.contains" },
  { value: "equals", labelKey: "sp.filter.exactly" },
];

/**
 * Every filter for the report, as a draft. It edits; the page applies it when
 * the sheet closes, so nothing reloads while you set several at once.
 */
export function FilterSheet({
  draft,
  onChange,
  countries,
  brandAvailable,
  onApply,
  onClearAll,
}: {
  draft: FilterDraft;
  onChange: (patch: Partial<FilterDraft>) => void;
  countries: { key: string; clicks: number }[];
  /** False where Google doesn't split this property's queries by brand. */
  brandAvailable: boolean;
  onApply: () => void;
  onClearAll: () => void;
}) {
  const t = useT();
  const id = useId();
  const isWeb = draft.type === "web";
  const hasQuery = draft.queryText.trim() !== "";
  const countryItems = [
    { value: "", label: t("sp.filter.allCountries") },
    ...(draft.country && !countries.some((row) => row.key === draft.country)
      ? [{ value: draft.country, label: countryName(draft.country) }]
      : []),
    ...countries.map((row) => ({
      value: row.key,
      label: countryName(row.key),
      clicks: row.clicks,
    })),
  ];
  const hasAny =
    draft.type !== "web" ||
    draft.device !== "all" ||
    draft.country !== "" ||
    draft.brand !== "all" ||
    draft.pageText.trim() !== "" ||
    draft.queryText.trim() !== "";

  return (
    <form
      className="sp-sheet"
      onSubmit={(event) => {
        event.preventDefault();
        onApply();
      }}
    >
      <div className="o-pop-h">
        <b>{t("sp.filter.title")}</b>
        <span>{t("sp.filter.applies")}</span>
      </div>
      <div className="sp-sheet-body">
        <div className="sp-frow">
          <span className="sp-flabel">{t("sp.scope.searchType")}</span>
          <Seg
            block
            label={t("sp.scope.searchType")}
            value={draft.type}
            onChange={(type) => onChange({ type })}
            options={SEARCH_PERFORMANCE_TYPES.map((type) => ({
              value: type,
              label: t(TYPE_LABELS[type]),
            }))}
          />
        </div>
        {draft.type === "discover" ? null : (
          <div className="sp-frow">
            <span className="sp-flabel">{t("sp.scope.device")}</span>
            <Seg
              block
              label={t("sp.scope.device")}
              value={draft.device}
              onChange={(device) => onChange({ device })}
              options={[
                { value: "all" as const, label: t("sp.filter.all") },
                ...GSC_DEVICES.map((device) => ({
                  value: device,
                  label: t(DEVICE_LABELS[device]),
                })),
              ]}
            />
          </div>
        )}
        <div className="sp-frow">
          <span className="sp-flabel" id={`${id}-country`}>
            {t("sp.scope.country")}
          </span>
          <Select
            items={countryItems}
            value={draft.country}
            onValueChange={(next) => onChange({ country: next ?? "" })}
          >
            <SelectTrigger
              className="sp-select"
              aria-labelledby={`${id}-country`}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="o-area-search-performance sp-select-pop">
              {countryItems.map((item) => (
                <SelectItem key={item.value || "all"} value={item.value}>
                  <span className="sp-opt">
                    <span>{item.label}</span>
                    {"clicks" in item ? (
                      <span className="sp-opt-n">
                        {t("sp.filter.clicks", {
                          count: formatCount(item.clicks),
                        })}
                      </span>
                    ) : null}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {isWeb && (brandAvailable || draft.brand !== "all") ? (
          <div className="sp-frow">
            <span className="sp-flabel">{t("sp.scope.queries")}</span>
            <div className="sp-fcontrol">
              <Seg
                block
                label={t("sp.filter.branded")}
                value={hasQuery ? "all" : draft.brand}
                onChange={(brand) => onChange({ brand })}
                options={[
                  { value: "all" as const, label: t("sp.filter.all") },
                  ...GSC_BRANDED_CLASSIFICATIONS.map((brand) => ({
                    value: brand,
                    label: t(BRAND_LABELS[brand]),
                    disabled: hasQuery,
                  })),
                ]}
              />
              {hasQuery ? (
                <p className="sp-fhint">{t("sp.filter.brandHint")}</p>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="sp-sheet-sep" />

        <div className="sp-frow">
          <span className="sp-flabel">{t("sp.filter.pageUrl")}</span>
          <div className="sp-text-filter">
            <Seg
              label={t("sp.filter.pageMatch")}
              value={draft.pageMatch}
              onChange={(pageMatch) => onChange({ pageMatch })}
              options={MATCH_OPTIONS.map((option) => ({
                value: option.value,
                label: t(option.labelKey),
              }))}
            />
            <span className="o-field">
              <MagnifyingGlassIcon aria-hidden />
              <input
                value={draft.pageText}
                maxLength={4096}
                placeholder={t("sp.filter.pagePlaceholder")}
                aria-label={t("sp.filter.pageFilter")}
                onChange={(event) => onChange({ pageText: event.target.value })}
              />
            </span>
          </div>
        </div>
        {isWeb ? (
          <div className="sp-frow">
            <span className="sp-flabel">{t("sp.filter.query")}</span>
            <div className="sp-text-filter">
              <Seg
                label={t("sp.filter.queryMatch")}
                value={draft.queryMatch}
                onChange={(queryMatch) => onChange({ queryMatch })}
                options={MATCH_OPTIONS.map((option) => ({
                  value: option.value,
                  label: t(option.labelKey),
                }))}
              />
              <span className="o-field">
                <MagnifyingGlassIcon aria-hidden />
                <input
                  value={draft.queryText}
                  maxLength={4096}
                  placeholder={t("sp.filter.queryPlaceholder")}
                  aria-label={t("sp.filter.queryFilter")}
                  onChange={(event) =>
                    onChange({ queryText: event.target.value })
                  }
                />
              </span>
            </div>
          </div>
        ) : null}
        <p className="sp-fhint sp-fnote">{t("sp.filter.matchNote")}</p>
      </div>
      <div className="o-filter-foot">
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          disabled={!hasAny}
          onClick={onClearAll}
        >
          {t("sp.filter.clearAll")}
        </button>
        <button type="submit" className="o-btn o-btn-primary o-sm">
          {t("sp.filter.apply")}
        </button>
      </div>
    </form>
  );
}
