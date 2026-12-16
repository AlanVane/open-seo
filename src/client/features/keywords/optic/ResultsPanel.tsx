import { useMemo } from "react";
import { MagnifyingGlassMinusIcon } from "@phosphor-icons/react";
import {
  KEYWORD_RESEARCH_PAGE_SIZES,
  useKeywordResearchPagination,
} from "@/client/features/keywords/page/KeywordResearchPagination";
import type { KeywordResearchControllerState } from "@/client/features/keywords/page/types";
import {
  copyLines,
  ExportMenu,
  fmtInt,
  Pager,
  Seg,
} from "@/client/components/optic";
import { useMoney } from "@/client/lib/useMoney";
import { KeywordTable } from "./KeywordTable";
import { useT } from "@/client/i18n/I18nProvider";
import {
  bestFilterToRemove,
  clearGroup,
  FilterControls,
  useFilterValues,
} from "./Filters";

type Props = {
  controller: KeywordResearchControllerState;
  onResearch: (keyword: string) => void;
};

/** Keyword ideas: filters, the table, and its pages. */
export function ResultsPanel({ controller, onResearch }: Props) {
  const t = useT();
  const { filteredRows, rows, activeFilterCount } = controller;
  const pagination = useKeywordResearchPagination(filteredRows);
  const filtered = activeFilterCount > 0;

  return (
    <section
      className="o-panel o-results o-thick o-cast"
      aria-labelledby="res-title"
    >
      <header className="o-res-head">
        <h2 className="o-panel-title" id="res-title">
          {t("keywords.results.title")}
          <span className="o-count">
            {filtered
              ? `${fmtInt(filteredRows.length)} of ${fmtInt(rows.length)}`
              : fmtInt(rows.length)}
          </span>
        </h2>
        <FilterControls controller={controller} />
        <span className="o-grow" />
        <ResultsExport controller={controller} />
      </header>
      {filteredRows.length === 0 ? (
        <NoMatches controller={controller} />
      ) : (
        <>
          <KeywordTable
            controller={controller}
            pageRows={pagination.pageRows}
            onResearch={onResearch}
          />
          <footer className="o-res-foot">
            <span className="o-tnum">
              {pagination.pageRange.pageCount > 1
                ? t("keywords.results.range", {
                    from: fmtInt(pagination.pageRange.start),
                    to: fmtInt(pagination.pageRange.end),
                    total: fmtInt(filteredRows.length),
                  })
                : t("keywords.results.count", {
                    count: fmtInt(filteredRows.length),
                  })}
            </span>
            <div className="o-right">
              {filteredRows.length > KEYWORD_RESEARCH_PAGE_SIZES[0] ? (
                <>
                  <span className="o-rows-label">
                    {t("keywords.results.rows")}
                  </span>
                  <Seg
                    size="sm"
                    label={t("keywords.results.rowsPerPage")}
                    value={pagination.pageSize}
                    onChange={(size) => pagination.setPageSize(size)}
                    options={KEYWORD_RESEARCH_PAGE_SIZES.map((size) => ({
                      value: size,
                      label: String(size),
                    }))}
                  />
                </>
              ) : null}
              <Pager
                page={pagination.page}
                pageCount={pagination.pageRange.pageCount}
                onPage={pagination.setPage}
              />
            </div>
          </footer>
        </>
      )}
    </section>
  );
}

function ResultsExport({
  controller,
}: {
  controller: KeywordResearchControllerState;
}) {
  const t = useT();
  const count = controller.filteredRows.length;
  return (
    <ExportMenu
      disabled={count === 0}
      label={t("keywords.results.export", {
        count: fmtInt(count),
        filtered:
          controller.activeFilterCount > 0
            ? t("keywords.results.filtered")
            : "",
      })}
      onExport={controller.exportAll}
      onCopy={() =>
        void copyLines(controller.filteredRows.map((row) => row.keyword))
      }
      copyLabel={t("keywords.results.copyKeywords")}
    />
  );
}

function NoMatches({
  controller,
}: {
  controller: KeywordResearchControllerState;
}) {
  const t = useT();
  const values = useFilterValues(controller);
  const money = useMoney();
  const best = useMemo(
    () => bestFilterToRemove(controller.rows, values, t, money),
    [controller.rows, values, t, money],
  );
  return (
    <div className="o-msg o-msg-divider">
      <span className="o-ic">
        <MagnifyingGlassMinusIcon aria-hidden />
      </span>
      <h3>{t("keywords.results.noMatches")}</h3>
      <p>
        {best
          ? t("keywords.results.removing", {
              label: best.label,
              count: fmtInt(best.gain),
              noun:
                best.gain === 1
                  ? t("keywords.noun.keyword.one")
                  : t("keywords.noun.keyword.many"),
            })
          : t("keywords.results.widen")}
      </p>
      <div className="o-actions">
        {best ? (
          <button
            type="button"
            className="o-btn o-btn-secondary o-sm"
            onClick={() => clearGroup(controller, best.group)}
          >
            {t("keywords.results.remove", { label: best.label })}
          </button>
        ) : null}
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          onClick={controller.resetFilters}
        >
          {t("keywords.results.clearAll")}
        </button>
      </div>
    </div>
  );
}
