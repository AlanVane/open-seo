import type { ReactNode } from "react";
import {
  WarningIcon,
  ArrowClockwiseIcon,
  MagnifyingGlassMinusIcon,
} from "@phosphor-icons/react";
import { cssVars, Spinner, PreviewSlot } from "@/client/components/optic";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { useT } from "@/client/i18n/I18nProvider";
import type { SearchPerformanceTab } from "@/types/schemas/search-performance";
import { ChangesGrid } from "./WhatMoved";
import { LoadingTable } from "./tableParts";

/** Keep the positions of the report and both tables through the first rows. */
export function LoadingPanels({
  showPosition,
  preview,
  tab,
  hasQueries,
}: {
  showPosition: boolean;
  preview: ReactNode;
  tab: SearchPerformanceTab;
  hasQueries: boolean;
}) {
  const t = useT();
  return (
    <>
      <section className="o-panel o-thick o-cast sp-summary">
        {!preview && (
          <p className="o-sr" role="status">
            {t("sp.loadingData")}
          </p>
        )}
        <PreviewSlot preview={preview}>
          <div
            className="sp-tiles"
            aria-hidden
            style={cssVars({ "--n": showPosition ? "4" : "3" })}
          >
            {(showPosition ? [0, 1, 2, 3] : [0, 1, 2]).map((index) => (
              <div key={index} className="sp-tile sp-tile-ghost">
                <span className="o-ghost" style={{ width: 84, height: 6 }} />
                <span className="o-ghost" style={{ width: 72, height: 16 }} />
                <span className="o-ghost" style={{ width: 44, height: 6 }} />
              </div>
            ))}
          </div>
          <div className="sp-chart-wrap">
            <div className="sp-chart-head">
              <span className="o-ghost" style={{ width: 176 }} />
            </div>
            <span className="o-ghost sp-chart-ghost" />
          </div>
        </PreviewSlot>
      </section>
      <section className="o-panel o-thick o-cast sp-moved" aria-hidden>
        <header className="o-res-head">
          <span className="o-ghost" style={{ width: 220, height: 20 }} />
          <span className="o-grow" />
          {hasQueries ? (
            <span className="o-ghost" style={{ width: 132, height: 32 }} />
          ) : null}
        </header>
        <ChangesGrid
          dimension={hasQueries ? "query" : "page"}
          showPosition={showPosition}
        />
      </section>
      <section
        className="o-panel o-results o-thick o-cast sp-results"
        aria-hidden
      >
        <header className="o-res-head">
          <span
            className="o-ghost"
            style={{ width: hasQueries ? 250 : 72, height: 32 }}
          />
          <span className="o-grow" />
          <span className="o-ghost" style={{ width: 80, height: 28 }} />
        </header>
        <LoadingTable tab={tab} showPosition={showPosition} />
      </section>
    </>
  );
}

/** The report failed. With a report still on screen it is a strip above it. */
export function ReportError({
  error,
  retrying,
  onRetry,
  inline,
}: {
  error: unknown;
  retrying: boolean;
  onRetry: () => void;
  inline: boolean;
}) {
  const t = useT();
  const message = getStandardErrorMessage(error, t("sp.detail.noResponse"));
  const retry = (
    <button
      type="button"
      className="o-btn o-btn-secondary o-sm"
      onClick={onRetry}
      disabled={retrying}
    >
      {retrying ? <Spinner size="xs" /> : <ArrowClockwiseIcon aria-hidden />}
      {t("common.retry")}
    </button>
  );
  if (inline) {
    return (
      <div className="o-panel o-thick o-cast sp-strip-panel" role="alert">
        <div className="o-error-strip">
          <WarningIcon aria-hidden />
          <span>
            {t("sp.reportUpdateError")} {message} {t("sp.numbersBefore")}
          </span>
          {retry}
        </div>
      </div>
    );
  }
  return (
    <section className="o-panel o-thick o-cast" role="alert">
      <div className="o-msg">
        <span className="o-ic o-bad">
          <WarningIcon aria-hidden />
        </span>
        <h3>{t("sp.loadErrorTitle")}</h3>
        <p>{message}</p>
        <div className="o-actions">{retry}</div>
      </div>
    </section>
  );
}

/**
 * Connected, but Search Console has nothing for these dates: one message for
 * the whole report instead of an empty chart, list and table, with the step
 * most likely to bring data back.
 */
export function NoData({
  period,
  filtered,
  isGenerativeAi = false,
  onClearFilters,
  onShowAll,
  onWiden,
}: {
  /** "Nov 1 – Nov 28" */
  period: string;
  filtered: boolean;
  isGenerativeAi?: boolean;
  onClearFilters: () => void;
  /** Set when viewing generative AI scope so the user can return to all search. */
  onShowAll?: () => void;
  /** Set when a longer range is available. */
  onWiden?: () => void;
}) {
  const t = useT();
  return (
    <section className="o-panel o-thick o-cast">
      <div className="o-msg">
        <span className="o-ic">
          <MagnifyingGlassMinusIcon aria-hidden />
        </span>
        <h3>
          {isGenerativeAi
            ? t("sp.noDataAiTitle", { period })
            : t("sp.noDataTitle", { period })}
        </h3>
        <p>
          {isGenerativeAi
            ? filtered
              ? t("sp.noDataAiFiltered")
              : t("sp.noDataAiNew")
            : filtered
              ? t("sp.noDataFiltered")
              : t("sp.noDataNew")}
        </p>
        <div className="o-actions">
          {filtered ? (
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              onClick={onClearFilters}
            >
              {t("sp.clearFilters")}
            </button>
          ) : null}
          {!filtered && onShowAll ? (
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              onClick={onShowAll}
            >
              {t("sp.showAllSearch")}
            </button>
          ) : null}
          {onWiden ? (
            <button
              type="button"
              className={
                filtered || onShowAll
                  ? "o-btn o-btn-quiet o-sm"
                  : "o-btn o-btn-secondary o-sm"
              }
              onClick={onWiden}
            >
              {t("sp.widen")}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
