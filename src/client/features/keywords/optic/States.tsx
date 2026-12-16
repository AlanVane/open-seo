import { KeywordHeaderSkeleton } from "./KeywordTable";
import { WarningIcon, GlobeIcon } from "@phosphor-icons/react";
import { getErrorCode } from "@/client/lib/error-messages";
import { PaidSearchActions } from "@/client/features/billing/PaidSearchActions";
import { localizedLocationName } from "@/shared/keyword-locations";
import { getClientLocale } from "@/client/i18n/getClientT";
import type { KeywordResearchControllerState } from "@/client/features/keywords/page/types";
import { SerpColumn, SerpWaiting, SerpFooterSkeleton } from "./SerpColumn";
import {
  PreviewSlot,
  ChartSkeleton,
  DataGrid,
  Difficulty,
  fmtInt,
} from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

const GHOST_WIDTHS = [62, 48, 70, 40, 56, 66, 44, 58, 50, 64];

/** Replace the chart skeleton in place. Even a short phone viewport should
 * show useful matches while the slower source or local volumes arrive. */
export function LoadingPanels({
  controller,
}: {
  controller: KeywordResearchControllerState;
}) {
  const t = useT();
  const { previewRows, searchedKeyword, researchError, locationName } =
    controller;
  const preview = previewRows?.length ? (
    <div className="o-ov-main o-results">
      <header className="o-res-head">
        <h2 className="o-panel-title">{t("keywords.states.firstMatches")}</h2>
        <span className="o-hint" role="status">
          {researchError
            ? t("keywords.states.partialResults")
            : locationName
              ? t("keywords.states.checkingLocalVolume")
              : t("keywords.states.findingMoreIdeas")}
        </span>
      </header>
      <DataGrid
        label={t("keywords.states.firstKeywordMatches")}
        rows={previewRows.slice(0, 7)}
        getRowId={(row) => row.keyword}
        columns={[
          {
            id: "keyword",
            header: t("keywords.table.sort.keyword"),
            width: "minmax(0, 1fr)",
            cell: (row) => (
              <span
                className="o-kw"
                ref={
                  row === previewRows[0] ? controller.firstResultRef : undefined
                }
                data-result="matches"
              >
                <span className="o-preview-label" title={row.keyword}>
                  {row.keyword}
                </span>
              </span>
            ),
          },
          {
            id: "volume",
            header: t("keywords.table.sort.volume"),
            width: "96px",
            align: "end",
            cell: (row) => fmtInt(row.searchVolume),
          },
          {
            id: "difficulty",
            header: t("keywords.table.sort.difficulty"),
            width: "124px",
            align: "end",
            hideBelow: 480,
            cell: (row) => <Difficulty value={row.keywordDifficulty} />,
          },
        ]}
      />
    </div>
  ) : null;
  const rankings = controller.activeSerpKeyword ? (
    <SerpColumn controller={controller} />
  ) : null;
  if (researchError)
    return (
      <section className="o-panel o-overview o-thick o-cast">
        {preview}
        {rankings}
      </section>
    );
  return (
    <>
      <section className="o-panel o-overview o-thick o-cast">
        <PreviewSlot preview={preview}>
          <div className="o-ov-top">
            <div className="o-ov-head">
              <span className="o-ghost" style={{ width: 220, height: 14 }} />
            </div>
            <div className="o-metrics">
              {[72, 56, 64, 52].map((width, index) => (
                <div
                  key={index}
                  className="o-metric"
                  style={{ paddingBlock: "5px 8px" }}
                >
                  <span className="o-ghost" style={{ width: 84, height: 6 }} />
                  <span
                    className="o-ghost"
                    style={{ width, height: 16, marginTop: 17 }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="o-trend-wrap">
            <div className="o-sub-head o-trend-ghost-head">
              <span className="o-ghost" style={{ width: 140 }} />
            </div>
            <ChartSkeleton />
          </div>
        </PreviewSlot>
        {rankings ?? (
          <div className="o-serp" aria-hidden>
            <div className="o-sub-head">
              <h3 className="o-sub-title">{t("keywords.serp.topResults")}</h3>
            </div>
            <div className="o-serp-body">
              <SerpWaiting deep={false} />
            </div>
            <SerpFooterSkeleton />
          </div>
        )}
      </section>
      <section className="o-panel o-results o-thick o-cast" aria-busy>
        <header className="o-res-head">
          <h2 className="o-panel-title">{t("keywords.states.keywordIdeas")}</h2>
        </header>
        <p className="o-sr o-load-sr" role="status">
          {t("keywords.states.findingIdeas", { keyword: searchedKeyword })}
        </p>
        <div className="o-tbl o-skeleton" aria-hidden>
          <KeywordHeaderSkeleton />
          {GHOST_WIDTHS.map((width, index) => (
            <div key={index} className="o-row">
              <span className="o-cell o-cb">
                <span className="o-ghost" style={{ width: 16, height: 16 }} />
              </span>
              <span className="o-cell">
                <span className="o-ghost" style={{ width: `${width}%` }} />
              </span>
              <span className="o-cell">
                <span
                  className="o-ghost"
                  style={{ width: 52, marginLeft: "auto" }}
                />
              </span>
              <span className="o-cell">
                <span
                  className="o-ghost"
                  style={{ width: 64, marginLeft: "auto" }}
                />
              </span>
              <span className="o-cell o-c-cpc">
                <span
                  className="o-ghost"
                  style={{ width: 40, marginLeft: "auto" }}
                />
              </span>
              <span className="o-cell o-c-comp">
                <span
                  className="o-ghost"
                  style={{ width: 36, marginLeft: "auto" }}
                />
              </span>
              <span className="o-cell o-c-intent">
                <span className="o-ghost" style={{ width: 88 }} />
              </span>
              <span className="o-cell o-c-act" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/** A failed search. Results that already arrived stay on screen below it. */
export function ResearchError({
  controller,
  message,
  inline,
}: {
  controller: KeywordResearchControllerState;
  message: string;
  /** Results are still on screen: a strip, not a panel. */
  inline: boolean;
}) {
  const t = useT();
  const code = getErrorCode(controller.researchMutationError);
  const outOfCredits = code === "INSUFFICIENT_CREDITS";
  const action = (
    <PaidSearchActions
      outOfCredits={outOfCredits}
      onRetry={code === "UNKNOWN_LOCATION" ? undefined : controller.retrySearch}
      retrying={controller.researchRetrying}
      label={t("keywords.states.tryAgain")}
    />
  );

  if (inline) {
    return (
      <div
        className="o-panel o-thick o-cast"
        role="alert"
        style={{ padding: "12px 0 0" }}
      >
        <div className="o-error-strip">
          <WarningIcon aria-hidden />
          <span>{message}</span>
          {action}
        </div>
      </div>
    );
  }

  return (
    <section className="o-panel o-thick o-cast" role="alert">
      <div className="o-msg">
        <span className={outOfCredits ? "o-ic o-warn" : "o-ic o-bad"}>
          <WarningIcon aria-hidden />
        </span>
        <h3>
          {outOfCredits
            ? t("keywords.states.outOfCredits")
            : t("keywords.states.searchFailed")}
        </h3>
        <p>{message}</p>
        <div className="o-actions">{action}</div>
      </div>
    </section>
  );
}

export function NoResults({
  controller,
}: {
  controller: KeywordResearchControllerState;
}) {
  const t = useT();
  const { lastSearchKeyword, lastSearchLocationCode } = controller;
  return (
    <section className="o-panel o-thick o-cast">
      <div className="o-msg">
        <span className="o-ic">
          <GlobeIcon aria-hidden />
        </span>
        <h3>{t("keywords.states.noDataTitle")}</h3>
        <p>
          {t("keywords.states.noDataBody", {
            keyword: lastSearchKeyword,
            location:
              localizedLocationName(
                lastSearchLocationCode,
                getClientLocale(),
              ) || t("keywords.states.thisLocation"),
          })}
        </p>
      </div>
    </section>
  );
}
