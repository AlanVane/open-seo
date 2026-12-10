/* eslint-disable max-lines-per-function -- the citations table, its filters and empty states share one panel state */
import { useMemo, useState } from "react";
import { MagnifyingGlassMinusIcon } from "@phosphor-icons/react";
import {
  copyLines,
  DataGrid,
  ExportMenu,
  FilterChip,
  FilterSheet,
  fmtInt,
  type GridSort,
  Seg,
} from "@/client/components/optic";
import { exportRows } from "@/client/lib/exportRows";
import { formatPlatformLabel } from "@/client/features/ai-search/platformLabels";
import {
  filterQueries,
  filterTopPages,
} from "@/client/features/ai-search/brandLookupFiltering";
import type { CitationTab } from "@/client/features/ai-search/brandLookupFilterTypes";
import { useBrandLookupFilters } from "@/client/features/ai-search/useBrandLookupFilters";
import type { BrandLookupResult } from "@/types/schemas/ai-search";
import {
  brandLookupExportFilename,
  buildBrandLookupExport,
} from "./brandLookupExport";
import { BrandLookupFilterPanel } from "./BrandLookupFilterPanel";
import {
  chips,
  EMPTY_DRAFT,
  NOUNS,
  pagesDraft,
  PLACEHOLDERS,
  queriesDraft,
  RANGES,
  sortRows,
  toPages,
  toQueries,
  type CitationDraft,
  type Chip,
} from "./citationFilters";
import {
  pageColumns,
  queryColumns,
  type TopPageRow,
  type TopQueryRow,
} from "./BrandLookupCitationTables";
import { ModelIcon } from "./marks";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * Where the brand is cited: the sampled prompts whose answers cite it, and the
 * pages cited in those answers. Each prompt is one click from Prompt Explorer.
 */
export function BrandLookupCitations({
  result,
  projectId,
}: {
  result: BrandLookupResult;
  projectId: string;
}) {
  const t = useT();
  const [tab, setTab] = useState<CitationTab>("queries");
  const filters = useBrandLookupFilters(projectId);
  const [pagesSort, setPagesSort] = useState<GridSort>({
    field: "capturedVolume",
    dir: "desc",
  });
  const [queriesSort, setQueriesSort] = useState<GridSort>({
    field: "aiSearchVolume",
    dir: "desc",
  });
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<CitationDraft>(EMPTY_DRAFT);
  // The platform column only earns its place when a tab spans both platforms;
  // otherwise the caption names the one platform.
  const queryPlatforms = [...new Set(result.topQueries.map((q) => q.platform))];
  const pagePlatforms = [...new Set(result.topPages.map((p) => p.platform))];
  // Under a URL scope `resolvedTarget` carries the path; the "You" mark and
  // the Prompt Explorer brand highlight both want the bare hostname.
  const targetDomain =
    result.detectedTargetType === "domain"
      ? (result.resolvedTarget.split("/")[0] ?? null)
      : null;
  const brand = targetDomain ?? result.resolvedTarget;
  const isUrlScoped = result.aggregatesAreDomainLevel;
  const pages = useMemo(
    () =>
      sortRows(
        filterTopPages(result.topPages, filters.pages.values),
        pagesSort,
        (row: TopPageRow) =>
          pagesSort.field === "mentions" ? row.mentions : row.capturedVolume,
      ),
    [result.topPages, filters.pages.values, pagesSort],
  );
  const queries = useMemo(
    () =>
      sortRows(
        filterQueries(result.topQueries, filters.queries.values),
        queriesSort,
        (row: TopQueryRow) => row.aiSearchVolume,
      ),
    [result.topQueries, filters.queries.values, queriesSort],
  );

  const onPages = tab === "pages";
  const noun = NOUNS[tab];
  const nounText = {
    one: t(noun.one),
    many: t(noun.many),
    title: t(noun.title),
  };
  const applied = onPages
    ? pagesDraft(filters.pages.values)
    : queriesDraft(filters.queries.values);
  const active = chips(tab, applied, t);
  const total = onPages ? result.topPages.length : result.topQueries.length;
  const shown = onPages ? pages.length : queries.length;
  const platforms = onPages ? pagePlatforms : queryPlatforms;
  const onePlatform = platforms.length === 1 ? platforms[0] : null;

  const apply = (next: CitationDraft) => {
    if (onPages) filters.pages.set(toPages(next));
    else filters.queries.set(toQueries(next));
  };
  const clearChip = (key: Chip["key"]) =>
    apply(
      key === "range"
        ? { ...applied, min: "", max: "" }
        : { ...applied, [key]: "" },
    );
  const openSheet = () => {
    setDraft(applied);
    // Bring the table up under the band first, so the sheet opens below its
    // button with the table in view.
    document
      .querySelector(".bl-cites")
      ?.scrollIntoView({ block: "start", behavior: "instant" });
    setOpen(true);
  };
  const applyAndClose = () => {
    apply(draft);
    setOpen(false);
  };
  const draftShown = onPages
    ? filterTopPages(result.topPages, toPages(draft)).length
    : filterQueries(result.topQueries, toQueries(draft)).length;

  const onExport = (format: "csv" | "excel" | "sheets") => {
    const table = buildBrandLookupExport(tab, pages, queries, t);
    void exportRows({
      format,
      feature: `brand_lookup_${tab}`,
      ...table,
      filename: brandLookupExportFilename(tab, result.resolvedTarget),
    });
  };

  return (
    <section
      className="o-panel o-results bl-cites o-thick o-cast"
      aria-label={t("aiBrand.citationsAria")}
    >
      <header className="o-res-head">
        <Seg
          label={t("aiBrand.citations")}
          value={tab}
          onChange={setTab}
          options={[
            {
              value: "queries",
              label: (
                <>
                  {t("aiBrand.promptsTab")}{" "}
                  <span className="bl-seg-n">{result.topQueries.length}</span>
                </>
              ),
            },
            {
              value: "pages",
              label: (
                <>
                  {t("aiBrand.citedPagesTab")}{" "}
                  <span className="bl-seg-n">{result.topPages.length}</span>
                </>
              ),
            },
          ]}
        />
        <div className="o-filters">
          {active.map((chip) => (
            <FilterChip
              key={chip.key}
              name={chip.name}
              value={chip.value}
              onEdit={openSheet}
              onRemove={() => clearChip(chip.key)}
            />
          ))}
          <FilterSheet
            open={open}
            onOpen={openSheet}
            onClose={applyAndClose}
            active={active.length}
            disabled={total === 0}
          >
            <BrandLookupFilterPanel
              noun={nounText}
              values={draft}
              onChange={(patch) =>
                setDraft((current) => ({ ...current, ...patch }))
              }
              onApply={applyAndClose}
              shown={draftShown}
              total={total}
              platforms={platforms}
              range={RANGES[tab]}
              rangeData={
                onPages
                  ? result.topPages.map((row) => row.mentions)
                  : result.topQueries.map((row) => row.aiSearchVolume)
              }
              placeholders={PLACEHOLDERS[tab]}
            />
          </FilterSheet>
        </div>
        <span className="o-grow" />
        <ExportMenu
          disabled={shown === 0}
          label={t(
            active.length > 0
              ? "aiBrand.exportPageFiltered"
              : "aiBrand.exportPage",
            {
              count: fmtInt(shown),
              noun: shown === 1 ? nounText.one : nounText.many,
            },
          )}
          onExport={onExport}
          onCopy={() =>
            void copyLines(
              onPages
                ? pages.map((row) => row.url)
                : queries.map((row) => row.question),
              onPages
                ? {
                    one: t("aiBrand.noun.pageUrl.one"),
                    many: t("aiBrand.noun.pageUrl.many"),
                  }
                : {
                    one: t("aiBrand.noun.prompt.one"),
                    many: t("aiBrand.noun.prompt.many"),
                  },
            )
          }
          copyLabel={t(
            onPages ? "aiBrand.copyPageUrls" : "aiBrand.copyPrompts",
          )}
        />
      </header>
      <p className="bl-caption">
        <span>
          {onPages
            ? t(
                isUrlScoped
                  ? "aiBrand.captionPagesWithin"
                  : "aiBrand.captionPages",
                { target: result.resolvedTarget },
              )
            : t(
                isUrlScoped
                  ? "aiBrand.captionPromptsWithin"
                  : "aiBrand.captionPrompts",
                { target: result.resolvedTarget },
              )}
        </span>
        {onePlatform ? (
          <span className="bl-caption-platform">
            <ModelIcon k={onePlatform} />
            {formatPlatformLabel(onePlatform)}
          </span>
        ) : null}
      </p>
      {total === 0 ? (
        <div className="o-msg o-msg-divider">
          <span className="o-ic">
            <MagnifyingGlassMinusIcon aria-hidden />
          </span>
          <h3>
            {isUrlScoped
              ? onPages
                ? t("aiBrand.noneWithinDomain", {
                    target: result.resolvedTarget,
                  })
                : t("aiBrand.noPromptWithin", {
                    target: result.resolvedTarget,
                  })
              : t(onPages ? "aiBrand.noCitedPages" : "aiBrand.noPrompts")}
          </h3>
          {isUrlScoped ? (
            <p>{t("aiBrand.broadenScope", { noun: nounText.many })}</p>
          ) : null}
        </div>
      ) : shown === 0 ? (
        <div className="o-msg o-msg-divider">
          <span className="o-ic">
            <MagnifyingGlassMinusIcon aria-hidden />
          </span>
          <h3>{t("aiBrand.noMatch", { noun: nounText.many })}</h3>
          <p>{t("aiBrand.tryFewer")}</p>
          <div className="o-actions">
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              onClick={() => apply(EMPTY_DRAFT)}
            >
              {t("aiBrand.clearAllFilters")}
            </button>
          </div>
        </div>
      ) : (
        <>
          {onPages ? (
            <DataGrid
              label={t("aiBrand.citedPagesTab")}
              columns={pageColumns({
                showPlatform: pagePlatforms.length > 1,
                targetDomain,
                projectId,
                brand,
              })}
              rows={pages}
              getRowId={(row) => `${row.platform}:${row.url}`}
              sort={pagesSort}
              onSort={(field) =>
                setPagesSort((current) => ({
                  field,
                  dir:
                    current.field === field && current.dir === "desc"
                      ? "asc"
                      : "desc",
                }))
              }
            />
          ) : (
            <DataGrid
              label={t("aiBrand.promptsTab")}
              columns={queryColumns({
                showPlatform: queryPlatforms.length > 1,
                projectId,
                brand,
              })}
              rows={queries}
              getRowId={(row) => `${row.platform}:${row.question}`}
              sort={queriesSort}
              onSort={(field) =>
                setQueriesSort((current) => ({
                  field,
                  dir:
                    current.field === field && current.dir === "desc"
                      ? "asc"
                      : "desc",
                }))
              }
            />
          )}
          <footer className="o-res-foot">
            <span className="o-tnum">
              {shown === total
                ? t("aiBrand.footCount", {
                    count: fmtInt(total),
                    noun: total === 1 ? nounText.one : nounText.many,
                  })
                : t("aiBrand.footRange", {
                    shown: fmtInt(shown),
                    total: fmtInt(total),
                    noun: nounText.many,
                  })}
            </span>
          </footer>
        </>
      )}
    </section>
  );
}
