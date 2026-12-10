import { useMemo, useRef, useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ChartBarIcon,
  ClockCounterClockwiseIcon,
  QuotesIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";
import {
  PageFrame,
  PageHead,
  usePageShortcuts,
} from "@/client/components/optic";
import { lookupBrand } from "@/serverFunctions/ai-search";
import { useHostedPlanGate } from "@/client/features/billing/HostedPlanGate";
import { aiTrackerQueryOptions } from "@/client/features/ai-visibility/shared";
import { projectsQueryOptions } from "@/client/features/projects/projectQueries";
import { useBrandLookupSearchHistory } from "@/client/hooks/useBrandLookupSearchHistory";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { isDefaultProjectName, ownBrandName } from "@/shared/ai-visibility";
import { detectTarget } from "@/shared/targetDetection";
import {
  parseResearchTarget,
  toScopeSearchParam,
  type ResearchScope,
} from "@/shared/researchScope";
import {
  BRAND_LOOKUP_MAX_INPUT_LENGTH,
  parseCompetitorList,
} from "@/types/schemas/ai-search";
import { BrandLookupLoadingState } from "./components/BrandLookupLoadingState";
import { BrandLookupResults } from "./components/BrandLookupResults";
import {
  BrandSearchBar,
  MAX_COMPETITORS,
  type BrandLookupError,
} from "./components/BrandSearchBar";
import { BrandStartPanels } from "./components/BrandStartPanels";
import { PlanGate } from "@/client/features/billing/PlanGate";
import { SearchError } from "./components/SearchError";
import { useSearchLifecycle } from "./useSearchLifecycle";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

type Props = {
  projectId: string;
  initialQuery: string;
  initialCompetitors: string[];
  initialScope: ResearchScope | undefined;
  onSearchChange: (
    nextQuery: string,
    nextCompetitors: string[],
    nextScope: ResearchScope | undefined,
  ) => void;
};

const GATE_FEATURES: {
  icon: typeof TrendUpIcon;
  titleKey: MessageKey;
  bodyKey: MessageKey;
}[] = [
  {
    icon: TrendUpIcon,
    titleKey: "aiBrand.gate.trackTitle",
    bodyKey: "aiBrand.gate.trackBody",
  },
  {
    icon: QuotesIcon,
    titleKey: "aiBrand.gate.promptsTitle",
    bodyKey: "aiBrand.gate.promptsBody",
  },
  {
    icon: ChartBarIcon,
    titleKey: "aiBrand.gate.competitionTitle",
    bodyKey: "aiBrand.gate.competitionBody",
  },
];

/**
 * Brand Lookup in the Optic finish: the search bar sits under the title, and
 * a lookup reads summary first (mentions, demand, share of voice), then the
 * prompts and pages behind it.
 */
export function BrandLookupPage(props: Props) {
  const t = useT();
  return (
    <PlanGate
      projectId={props.projectId}
      feature={t("aiBrand.title")}
      description={t("aiBrand.gateDescription")}
      features={GATE_FEATURES.map(({ icon, titleKey, bodyKey }) => ({
        icon,
        title: t(titleKey),
        body: t(bodyKey),
      }))}
    >
      <BrandLookup {...props} />
    </PlanGate>
  );
}

function BrandLookup({
  projectId,
  initialQuery,
  initialCompetitors,
  initialScope,
  onSearchChange,
}: Props) {
  const t = useT();
  const planStatus = useHostedPlanGate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initialQuery);
  // The user's explicit scope pick, or undefined to follow the input's default.
  const [scopeChoice, setScopeChoice] = useState<ResearchScope | undefined>(
    initialScope,
  );
  const [competitors, setCompetitors] = useState<string[]>(initialCompetitors);
  const [competitorsOpen, setCompetitorsOpen] = useState(false);
  // Field-tagged so the error styling lands on the input that caused it.
  const [validationError, setValidationError] =
    useState<BrandLookupError | null>(null);

  const trimmedInitialQuery = initialQuery.trim();
  const hasActiveQuery = trimmedInitialQuery.length > 0;
  // The URL `c` param is the source of truth for the active lookup; the local
  // competitor list only drives the bar until the next submit. A stable string
  // key, since `initialCompetitors` is a fresh array each render.
  const competitorKey = initialCompetitors.join(",");

  // Scope only applies to domain/URL inputs. The pick always stays selectable
  // — an invalid one (Subfolder without a path) errors on submit instead of
  // the control changing under the user.
  const scopeTarget = useMemo(() => {
    if (detectTarget(query).type !== "domain") return null;
    const parsed = parseResearchTarget(query);
    return parsed.ok ? parsed.target : null;
  }, [query]);
  const selectedScope = scopeChoice ?? scopeTarget?.scope ?? "domain";
  // Only grey the control once the input is clearly a brand keyword — an
  // empty box shouldn't look disabled before the user has typed anything.
  const scopeDisabledReason =
    query.trim() !== "" && !scopeTarget ? t("aiBrand.scopeKeyword") : undefined;

  const lookupQuery = useQuery({
    queryKey: [
      "brand-lookup",
      projectId,
      trimmedInitialQuery,
      competitorKey,
      initialScope ?? "",
    ],
    queryFn: () =>
      lookupBrand({
        data: {
          projectId,
          query: trimmedInitialQuery,
          competitors: initialCompetitors,
          scope: initialScope,
        },
      }),
    // Client-side gate is a UX optimization only; the paywall is enforced
    // server-side (lookupBrand → assertPaidPlan) before any DataForSEO spend,
    // so a stale free-plan window here just yields a rejected request, not cost.
    enabled: hasActiveQuery && planStatus === "paid",
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const {
    history,
    isLoaded: historyLoaded,
    addSearch,
    removeHistoryItem,
  } = useBrandLookupSearchHistory(projectId);

  // Suggestions: the project's own site, alone and against the competitors
  // Prompt Tracking already follows.
  const projectsQuery = useQuery(projectsQueryOptions());
  const trackerQuery = useQuery(aiTrackerQueryOptions(projectId));
  const project = projectsQuery.data?.find((row) => row.id === projectId);
  const trackedCompetitors = (trackerQuery.data?.brands ?? [])
    .filter((brand) => !brand.own)
    .map((brand) => brand.domain || brand.name)
    .filter(Boolean);
  const ownDomain = project?.domain ?? null;
  const ownName =
    project && !isDefaultProjectName(ownBrandName(project))
      ? ownBrandName(project)
      : null;
  const suggestions = [
    ...(ownDomain
      ? [
          {
            query: ownDomain,
            competitors: [],
            note: t("aiBrand.suggestion.ownSite"),
          },
        ]
      : []),
    ...(ownDomain && trackedCompetitors.length > 0
      ? [
          {
            query: ownDomain,
            competitors: trackedCompetitors.slice(0, MAX_COMPETITORS),
            note: t("aiBrand.suggestion.againstTracked"),
          },
        ]
      : []),
    ...(ownName && ownName.toLowerCase() !== ownDomain?.toLowerCase()
      ? [
          {
            query: ownName,
            competitors: [],
            note: t("aiBrand.suggestion.brandName"),
          },
        ]
      : []),
  ];

  // The project is part of both keys, so switching projects resets the form
  // and records the search in the new project's history.
  const historyKey = `${projectId}::${trimmedInitialQuery}::${competitorKey}::${initialScope ?? ""}`;

  useSearchLifecycle({
    // The form resets whenever the URL `q`/`c`/`scope` changes, including
    // browser back and history links.
    urlKey: `${initialQuery}::${historyKey}`,
    onUrlChange: () => {
      setQuery(initialQuery);
      setCompetitors(competitorKey ? competitorKey.split(",") : []);
      setScopeChoice(initialScope);
      setValidationError(null);
    },
    historyKey,
    succeeded: hasActiveQuery && lookupQuery.isSuccess,
    onSuccess: () =>
      addSearch({
        query: trimmedInitialQuery,
        competitors: competitorKey ? competitorKey.split(",") : [],
        scope: initialScope,
      }),
  });

  usePageShortcuts({
    "/": () => inputRef.current?.focus(),
    f: () =>
      document
        .querySelector<HTMLButtonElement>("[data-filter-trigger]")
        ?.click(),
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed.length === 0) {
      setValidationError({
        field: "query",
        message: t("aiBrand.queryRequired"),
      });
      inputRef.current?.focus();
      return;
    }
    if (trimmed.length > BRAND_LOOKUP_MAX_INPUT_LENGTH) {
      setValidationError({
        field: "query",
        message: t("aiBrand.queryTooLong", {
          max: BRAND_LOOKUP_MAX_INPUT_LENGTH,
        }),
      });
      return;
    }
    const parsedCompetitors = parseCompetitorList(competitors.join(","));
    // Mirror the server's input schema (per-item max) and its competitor
    // resolution (a competitor that resolves to the target is dropped) so the
    // user gets an inline message instead of a generic server error or a
    // silently missing Share of Voice section.
    const tooLong = parsedCompetitors.find(
      (competitor) => competitor.length > BRAND_LOOKUP_MAX_INPUT_LENGTH,
    );
    if (tooLong) {
      setValidationError({
        field: "competitors",
        message: t("aiBrand.competitorTooLong", {
          max: BRAND_LOOKUP_MAX_INPUT_LENGTH,
        }),
      });
      return;
    }
    const targetValue = detectTarget(trimmed).value.toLowerCase();
    const matchesTarget = parsedCompetitors.find(
      (competitor) =>
        detectTarget(competitor).value.toLowerCase() === targetValue,
    );
    if (matchesTarget) {
      setValidationError({
        field: "competitors",
        message: t("aiBrand.competitorIsTarget", {
          name: matchesTarget,
        }),
      });
      return;
    }
    if (
      scopeTarget &&
      selectedScope === "subfolder" &&
      scopeTarget.path === ""
    ) {
      setValidationError({
        field: "query",
        message: t("aiBrand.subfolderPath"),
      });
      return;
    }
    setValidationError(null);
    // Keyword lookups never carry a scope; domain lookups omit it when it
    // matches the query's implied default.
    const explicitScope = scopeTarget
      ? toScopeSearchParam(trimmed, selectedScope)
      : undefined;
    onSearchChange(trimmed, parsedCompetitors, explicitScope);
  };

  const errorMessage =
    hasActiveQuery && lookupQuery.isError
      ? getStandardErrorMessage(lookupQuery.error, t("aiBrand.errorFallback"))
      : null;
  const result = hasActiveQuery ? lookupQuery.data : undefined;
  const retry = () => void lookupQuery.refetch();

  return (
    <PageFrame
      head={
        hasActiveQuery ? (
          <header className="o-head">
            <h1>{t("aiBrand.title")}</h1>
            <span className="bl-grow" />
            <button
              type="button"
              className="o-btn o-btn-quiet o-sm"
              onClick={() => onSearchChange("", [], undefined)}
            >
              <ClockCounterClockwiseIcon aria-hidden />
              {t("aiBrand.recentLookups")}
            </button>
          </header>
        ) : (
          <PageHead
            title={t("aiBrand.title")}
            description={t("aiBrand.description")}
          />
        )
      }
      band={
        <BrandSearchBar
          query={query}
          onQueryChange={(next) => {
            setQuery(next);
            if (validationError) setValidationError(null);
          }}
          scope={selectedScope}
          onScopeChange={setScopeChoice}
          scopeDisabledReason={scopeDisabledReason}
          competitors={competitors}
          onCompetitorsChange={(next) => {
            setCompetitors(next);
            if (validationError) setValidationError(null);
          }}
          competitorsOpen={competitorsOpen}
          onCompetitorsOpenChange={setCompetitorsOpen}
          competitorSuggestions={trackedCompetitors}
          onSubmit={handleSubmit}
          validationError={validationError}
          inputRef={inputRef}
        />
      }
    >
      {!hasActiveQuery ? (
        <BrandStartPanels
          projectId={projectId}
          history={history}
          historyLoaded={historyLoaded}
          onRemove={removeHistoryItem}
          suggestions={suggestions}
        />
      ) : lookupQuery.isPending ? (
        <BrandLookupLoadingState query={trimmedInitialQuery} />
      ) : result ? (
        <>
          {errorMessage ? (
            <SearchError
              title={t("aiBrand.errorTitle")}
              error={lookupQuery.error}
              message={`${errorMessage} ${t("aiBrand.showingEarlier")}`}
              onRetry={retry}
              retrying={lookupQuery.isFetching}
              inline
            />
          ) : null}
          <BrandLookupResults
            result={result}
            projectId={projectId}
            onAddCompetitors={() => setCompetitorsOpen(true)}
            onRetry={retry}
            retrying={lookupQuery.isFetching}
            onSearchAgain={() => {
              inputRef.current?.focus();
              inputRef.current?.select();
            }}
          />
        </>
      ) : errorMessage ? (
        <SearchError
          title={t("aiBrand.errorTitle")}
          error={lookupQuery.error}
          message={errorMessage}
          onRetry={retry}
          retrying={lookupQuery.isFetching}
          inline={false}
        />
      ) : null}
    </PageFrame>
  );
}
