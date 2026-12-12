import { useId } from "react";
import { InfoIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Seg } from "@/client/components/optic";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/client/components/ui/tooltip";
import {
  GSC_BRANDED_CLASSIFICATIONS,
  type GscBrandedClassification,
} from "@/shared/gsc";
import {
  effectiveSearchScope,
  GSC_DEVICES,
  SEARCH_PERFORMANCE_SCOPES,
  SEARCH_PERFORMANCE_TYPES,
  searchSupportsDevice,
  searchSupportsQueries,
  searchTypeSupportsGenerativeAi,
  type SearchPerformanceDevice,
  type SearchPerformanceScope,
  type SearchPerformanceSearch,
  type SearchPerformanceType,
} from "@/types/schemas/search-performance";
import { countryName } from "./countries";
import { formatCount } from "./SearchPerformanceColumns";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

export const TYPE_LABELS: Record<SearchPerformanceType, MessageKey> = {
  web: "sp.filter.web",
  webMultimodal: "sp.filter.multimodal",
  discover: "sp.filter.discover",
  googleNews: "sp.filter.news",
};
export const DEVICE_LABELS: Record<SearchPerformanceDevice, MessageKey> = {
  DESKTOP: "sp.filter.desktop",
  MOBILE: "sp.filter.mobile",
  TABLET: "sp.filter.tablet",
};

export const SCOPE_LABELS: Record<SearchPerformanceScope, MessageKey> = {
  overall: "sp.scope.overall",
  generativeAi: "sp.scope.generativeAi",
};

export function AiSearchLabel() {
  const t = useT();
  return (
    <span className="sp-ai-label">
      <span>{t(SCOPE_LABELS.generativeAi)}</span>
      <Tooltip>
        <TooltipTrigger
          delay={150}
          render={
            <span
              className="sp-ai-info"
              onClick={(event) => event.stopPropagation()}
            />
          }
        >
          <InfoIcon aria-hidden />
        </TooltipTrigger>
        <TooltipContent align="start" alignOffset={-10}>
          {t("sp.scope.aiTooltip")}
        </TooltipContent>
      </Tooltip>
    </span>
  );
}

export const BRAND_LABELS: Record<GscBrandedClassification, MessageKey> = {
  BRANDED: "sp.filter.branded",
  NON_BRANDED: "sp.filter.nonBranded",
};

type Match = "contains" | "equals";

/** What the sheet edits. The report only changes when it is applied. */
export type FilterDraft = {
  type: SearchPerformanceType;
  scope: SearchPerformanceScope;
  device: SearchPerformanceDevice | "all";
  country: string;
  brand: GscBrandedClassification | "all";
  pageText: string;
  pageMatch: Match;
  queryText: string;
  queryMatch: Match;
};

export function draftFromSearch(search: SearchPerformanceSearch): FilterDraft {
  const type = search.type ?? "web";
  return {
    type,
    scope: effectiveSearchScope(type, search.scope),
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
 * The URL update for a draft. Only overall Web search has queries (and brand
 * splits), Google rejects a device filter on Discover, Google News has no
 * generative AI scope, and Google can't combine the brand split with a query
 * filter.
 */
export function searchFromDraft(
  draft: FilterDraft,
  previous: SearchPerformanceSearch,
): Partial<SearchPerformanceSearch> {
  const scope = effectiveSearchScope(draft.type, draft.scope);
  const hasQueries = searchSupportsQueries(draft.type, scope);
  const pageText = draft.pageText.trim();
  const queryText = hasQueries ? draft.queryText.trim() : "";
  const prevType = previous.type ?? "web";
  const prevScope = effectiveSearchScope(prevType, previous.scope);
  const viewChanged = draft.type !== prevType || scope !== prevScope;
  return {
    page: undefined,
    // Changing type or scope can change which tabs exist.
    ...(viewChanged ? { tab: undefined } : {}),
    type: draft.type === "web" ? undefined : draft.type,
    scope: scope === "overall" ? undefined : scope,
    device:
      !searchSupportsDevice(draft.type) || draft.device === "all"
        ? undefined
        : draft.device,
    country: draft.country || undefined,
    brand:
      hasQueries && !queryText && draft.brand !== "all"
        ? draft.brand
        : undefined,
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
  const supportsAi = searchTypeSupportsGenerativeAi(draft.type);
  const scope = effectiveSearchScope(draft.type, draft.scope);
  const hasQueries = searchSupportsQueries(draft.type, scope);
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
    scope !== "overall" ||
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
        <div className="sp-frow">
          <span className="sp-flabel">Scope</span>
          <div className="sp-fcontrol">
            <Seg
              block
              label="Scope"
              value={scope}
              onChange={(nextScope) => onChange({ scope: nextScope })}
              options={SEARCH_PERFORMANCE_SCOPES.map((option) => ({
                value: option,
                label:
                  option === "generativeAi" ? (
                    <AiSearchLabel />
                  ) : (
                    SCOPE_LABELS[option]
                  ),
                disabled: option === "generativeAi" && !supportsAi,
              }))}
            />
            {!supportsAi ? (
              <p className="sp-fhint">
                Google doesn&rsquo;t report AI search data for Google News.
              </p>
            ) : null}
          </div>
        </div>
        {searchSupportsDevice(draft.type) ? (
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
        ) : null}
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
        {hasQueries && (brandAvailable || draft.brand !== "all") ? (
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
        {hasQueries ? (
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
        <p className="sp-fhint sp-fnote">
          {t(
            hasQueries
              ? "sp.filter.matchNote"
              : "sp.filter.matchNoteUrl",
          )}
        </p>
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
