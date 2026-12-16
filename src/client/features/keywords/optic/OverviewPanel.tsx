import { WarningIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { formatLocationLabel } from "@/shared/keyword-locations";
import type { KeywordResearchRow } from "@/types/keywords";
import type { KeywordResearchControllerState } from "@/client/features/keywords/page/types";
import {
  competitionLabel,
  cssVars,
  difficultyBand,
  fmtDecimal,
  fmtInt,
  intentColor,
  INTENT_LABEL_KEYS,
} from "@/client/components/optic";
import { SerpColumn } from "./SerpColumn";
import { TrendChart, trendRange } from "./TrendChart";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import { normalizeKeyword } from "@/shared/keyword-text";
import { formatUsd } from "@/client/lib/money";
import { useMoney } from "@/client/lib/useMoney";

/**
 * The keyword in focus: its numbers, a year of monthly searches, and who
 * ranks for it. It follows the row picked in the table.
 */
export function OverviewPanel({
  controller,
  keyword,
  onResearch,
}: {
  controller: KeywordResearchControllerState;
  keyword: KeywordResearchRow;
  /** Opens the keyword as its own search. */
  onResearch: (keyword: string) => void;
}) {
  const t = useT();
  const { locale } = useI18n();
  const money = useMoney();
  const band = difficultyBand(keyword.keywordDifficulty);
  const competition = competitionLabel(keyword.competition);
  const isSeed =
    normalizeKeyword(keyword.keyword) ===
    normalizeKeyword(controller.searchedKeyword);
  const range = trendRange(keyword.trend, locale);
  const area = controller.locationName
    ? formatLocationLabel(controller.locationName)
    : null;

  return (
    <section
      className="o-panel o-overview o-thick o-cast"
      aria-labelledby="kw-title"
    >
      <div className="o-ov-main">
        <div className="o-ov-top">
          <div className="o-ov-head">
            <h2 id="kw-title" title={keyword.keyword}>
              {keyword.keyword}
            </h2>
            {keyword.intent !== "unknown" ? (
              <span className="o-tag">
                <i
                  className="o-dot"
                  style={cssVars({ "--c": intentColor(keyword.intent) })}
                />
                {t(INTENT_LABEL_KEYS[keyword.intent])}
              </span>
            ) : null}
            <span className="o-grow" />
            {isSeed ? null : (
              <button
                type="button"
                className="o-btn o-btn-quiet o-sm"
                onClick={() => onResearch(keyword.keyword)}
                title={t("keywords.overview.research")}
              >
                <MagnifyingGlassIcon aria-hidden />
                {t("keywords.overview.research")}
              </button>
            )}
          </div>
          {controller.showApproximateMatchNotice &&
          controller.rows[0]?.keyword === keyword.keyword ? (
            <p className="o-notice" role="status">
              <WarningIcon aria-hidden />
              <span>
                {t("keywords.overview.approximate", {
                  keyword: controller.searchedKeyword,
                })}
              </span>
            </p>
          ) : null}
          <dl
            className="o-metrics"
            ref={controller.firstResultRef}
            data-result="overview"
          >
            <Metric
              label={
                area
                  ? t("keywords.overview.volumeIn", { area })
                  : t("keywords.overview.volume")
              }
            >
              <span className="o-v">{fmtInt(keyword.searchVolume)}</span>
            </Metric>
            <Metric label={t("keywords.overview.difficulty")}>
              {keyword.keywordDifficulty == null || !band ? (
                <span
                  className="o-v o-nil"
                  title={t("keywords.overview.unavailable")}
                >
                  –
                </span>
              ) : (
                <>
                  <span className="o-v">{keyword.keywordDifficulty}</span>
                  <span
                    className="o-band-word"
                    style={cssVars({
                      "--c": band.color,
                      "--c-text": band.text,
                    })}
                  >
                    {t(band.labelKey)}
                  </span>
                </>
              )}
            </Metric>
            <Metric label={t("keywords.overview.cpc")}>
              <span className={keyword.cpc == null ? "o-v o-nil" : "o-v"}>
                {formatUsd(keyword.cpc, money)}
              </span>
            </Metric>
            <Metric label={t("keywords.overview.competition")}>
              <span
                className={keyword.competition == null ? "o-v o-nil" : "o-v"}
              >
                {fmtDecimal(keyword.competition)}
              </span>
              {competition ? (
                <span className="o-u">{t(competition)}</span>
              ) : null}
            </Metric>
          </dl>
        </div>
        <div className="o-trend-wrap">
          <div className="o-sub-head">
            <h3 className="o-sub-title">
              {t("keywords.overview.monthlySearches")}
              {range ? <span className="o-hint">{range}</span> : null}
            </h3>
          </div>
          <TrendChart
            trend={keyword.trend}
            label={t("keywords.trend.label", {
              keyword: keyword.keyword,
            })}
          />
        </div>
      </div>
      <SerpColumn controller={controller} />
    </section>
  );
}

function Metric({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="o-metric">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
