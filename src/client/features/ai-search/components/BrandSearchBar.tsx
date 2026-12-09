import { useState, type FormEvent, type RefObject } from "react";
import {
  CheckIcon,
  CaretDownIcon,
  InfoIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/client/components/ui/popover";
import { CompetitorsField } from "./BrandCompetitorsField";
import { useIsMobile } from "@/client/hooks/use-mobile";
import { isHostedClientAuthMode } from "@/lib/auth-mode";
import { applyBillingMarkupUsd } from "@/shared/billing";
import {
  RESEARCH_SCOPES,
  RESEARCH_SCOPE_EXAMPLES,
  type ResearchScope,
} from "@/shared/researchScope";
import { SCOPE_DESCRIPTIONS, SCOPE_LABELS } from "@/client/i18n/scopeLabels";
import { useT } from "@/client/i18n/I18nProvider";
import { BRAND_LOOKUP_MAX_INPUT_LENGTH } from "@/types/schemas/ai-search";

/** The most competitors one Share of Voice comparison takes. */
export const MAX_COMPETITORS = 5;

/**
 * One brand lookup = 6 DataForSEO calls (aggregated_metrics + top_pages +
 * mentions_search × 2 platforms). Rounded up with headroom because
 * mentions_search is row-priced at the full 100-row sample per platform.
 */
const BRAND_LOOKUP_RAW_COST_USD = 0.85;

/**
 * Adding competitors triggers 2 extra cross_aggregated_metrics calls (one per
 * platform). Measured live (Jun 2026) at $0.101 each — $0.202 total for a
 * 4-group comparison — via `pnpm billing:brand-lookup --competitors=...`. A
 * fixed estimate, marked up once at module load exactly like the base.
 */
const BRAND_LOOKUP_COMPETITOR_RAW_COST_USD = 0.2;

// Hosted customers are billed the marked-up USD; self-hosted users pay
// DataForSEO directly at the raw rate.
const markup = (rawUsd: number) =>
  isHostedClientAuthMode() ? applyBillingMarkupUsd(rawUsd) : rawUsd;

export const LOOKUP_COST_USD = markup(BRAND_LOOKUP_RAW_COST_USD);
export const COMPETITOR_COST_USD = markup(BRAND_LOOKUP_COMPETITOR_RAW_COST_USD);

export type BrandLookupError = {
  field: "query" | "competitors";
  message: string;
};

/**
 * The search bar, thick glass across the content like Keyword Research's:
 * brand or domain · scope · competitors · cost · Search.
 */
export function BrandSearchBar({
  query,
  onQueryChange,
  scope,
  onScopeChange,
  scopeDisabledReason,
  competitors,
  onCompetitorsChange,
  competitorsOpen,
  onCompetitorsOpenChange,
  competitorSuggestions,
  onSubmit,
  validationError,
  inputRef,
}: {
  query: string;
  onQueryChange: (next: string) => void;
  scope: ResearchScope;
  onScopeChange: (next: ResearchScope) => void;
  scopeDisabledReason: string | undefined;
  competitors: string[];
  onCompetitorsChange: (next: string[]) => void;
  competitorsOpen: boolean;
  onCompetitorsOpenChange: (open: boolean) => void;
  competitorSuggestions: string[];
  onSubmit: (event: FormEvent) => void;
  validationError: BrandLookupError | null;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const t = useT();
  const isMobile = useIsMobile();
  const queryError = validationError?.field === "query";
  const cost =
    LOOKUP_COST_USD + (competitors.length > 0 ? COMPETITOR_COST_USD : 0);

  return (
    <form
      noValidate
      role="search"
      aria-label={t("aiBrand.searchAria")}
      onSubmit={onSubmit}
    >
      <div
        className="o-search o-lens o-thick o-cast"
        data-glass="search"
        data-invalid={validationError ? "" : undefined}
      >
        <label className="o-q bl-q-field">
          <MagnifyingGlassIcon aria-hidden />
          <input
            ref={inputRef}
            value={query}
            maxLength={BRAND_LOOKUP_MAX_INPUT_LENGTH}
            placeholder={
              isMobile
                ? t("aiBrand.mobilePlaceholder")
                : t("aiBrand.inputPlaceholder")
            }
            aria-label={t("aiBrand.inputAria")}
            aria-invalid={queryError || undefined}
            aria-describedby={
              validationError ? "brand-lookup-error" : undefined
            }
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>
        <div className="o-search-tools">
          <span className="o-vsep" aria-hidden />
          <ScopeMenu
            value={scope}
            onChange={onScopeChange}
            disabledReason={scopeDisabledReason}
          />
          <CompetitorsField
            value={competitors}
            onChange={onCompetitorsChange}
            open={competitorsOpen}
            onOpenChange={onCompetitorsOpenChange}
            suggestions={competitorSuggestions}
            invalid={validationError?.field === "competitors"}
            max={MAX_COMPETITORS}
            costUsd={COMPETITOR_COST_USD}
          />
          <span className="o-vsep" aria-hidden />
          <span
            className="bl-cost o-tnum"
            title={
              competitors.length > 0
                ? t("aiBrand.costTitleBoth", {
                    lookup: `$${LOOKUP_COST_USD.toFixed(2)}`,
                    competitors: `$${COMPETITOR_COST_USD.toFixed(2)}`,
                  })
                : t("aiBrand.costTitleLookup", {
                    competitors: `$${COMPETITOR_COST_USD.toFixed(2)}`,
                  })
            }
          >
            {t("aiBrand.estCost", { cost: `$${cost.toFixed(2)}` })}
          </span>
          <button type="submit" className="o-btn o-btn-primary">
            {t("aiBrand.search")}
          </button>
        </div>
      </div>
      {validationError ? (
        <p id="brand-lookup-error" role="alert" className="o-search-note o-bad">
          <InfoIcon aria-hidden />
          {validationError.message}
        </p>
      ) : (
        // Phones have no room for the estimate in the bar.
        <p className="o-search-note bl-cost-note o-tnum">
          {t("aiBrand.costNote", { cost: `$${cost.toFixed(2)}` })}
        </p>
      )}
    </form>
  );
}

/**
 * Scope applies to domains only. For a brand name the chip stays in place,
 * greyed, so the bar doesn't reshuffle as you type.
 */
function ScopeMenu({
  value,
  onChange,
  disabledReason,
}: {
  value: ResearchScope;
  onChange: (scope: ResearchScope) => void;
  disabledReason: string | undefined;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabledReason != null}
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet pe-chip bl-scope"
            aria-label={t("aiBrand.scopeAria", {
              scope: t(SCOPE_LABELS[value]),
            })}
            title={disabledReason}
          />
        }
      >
        <span>{t(SCOPE_LABELS[value])}</span>
        <CaretDownIcon aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        className="o-pop pe-pop gap-0"
      >
        <div className="o-pop-h">
          <b>{t("aiBrand.scope")}</b>
        </div>
        <div
          className="o-radio-list"
          role="radiogroup"
          aria-label={t("aiBrand.scope")}
        >
          {RESEARCH_SCOPES.map((scope) => (
            <button
              key={scope}
              type="button"
              role="radio"
              className="o-radio"
              aria-checked={scope === value}
              onClick={() => {
                onChange(scope);
                setOpen(false);
              }}
            >
              <span>
                <b>{t(SCOPE_LABELS[scope])}</b>
                <small>
                  {t(SCOPE_DESCRIPTIONS[scope])}
                  <span className="bl-scope-eg">
                    {RESEARCH_SCOPE_EXAMPLES[scope]}
                  </span>
                </small>
              </span>
              <CheckIcon aria-hidden />
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
