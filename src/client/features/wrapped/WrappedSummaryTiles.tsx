import type { ReactNode } from "react";
import { fmtCompact, fmtInt } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import { Spark } from "@/client/features/wrapped/wrappedCharts";
import {
  activityTotal,
  fullWeeks,
  describeChange,
  top10Series,
  weeklyActivity,
  type WrappedDeckData,
} from "@/client/features/wrapped/wrappedSlides";

// The summary slide's bento: up to four tiles, each a number with its change
// and its trend.
export function SummaryTiles({ deck }: { deck: WrappedDeckData }) {
  const t = useT();
  const { search, rankings } = deck;
  const tiles: ReactNode[] = [];
  if (search) {
    tiles.push(
      <Tile
        key="clicks"
        label={t("sp.metric.clicks")}
        value={fmtCompact(search.clicks)}
        change={describeChange(search.clicks, search.prevClicks)}
        spark={fullWeeks(search.weeklyClicks, deck.period)}
      />,
      <Tile
        key="impressions"
        label={t("sp.metric.impressions")}
        value={fmtCompact(search.impressions)}
        change={describeChange(search.impressions, search.prevImpressions)}
        spark={fullWeeks(search.weeklyImpressions, deck.period)}
      />,
    );
  }
  if (rankings) {
    tiles.push(
      <Tile
        key="top10"
        label={t("wrapped.inTop10")}
        value={fmtInt(rankings.top10Now)}
        change={describeChange(rankings.top10Now, rankings.top10Before)}
        spark={top10Series(rankings)}
      />,
      <Tile
        key="climbed"
        label={t("wrapped.keywordsRankingHigher")}
        value={fmtInt(rankings.improved)}
      >
        <span className="wr-ratio" aria-hidden>
          <span
            style={{
              flexGrow: rankings.improved,
            }}
          />
          <span
            className="wr-ratio-rest"
            style={{ flexGrow: rankings.compared - rankings.improved }}
          />
        </span>
        <small>
          {t("wrapped.ofTracked", { count: fmtInt(rankings.compared) })}
        </small>
      </Tile>,
    );
  }
  const { activity } = deck;
  if (tiles.length < 4 && activity && activityTotal(activity) > 0) {
    tiles.push(
      <Tile
        key="activity"
        label={t("wrapped.actionsInOpenSEO")}
        value={fmtInt(activityTotal(activity))}
        spark={weeklyActivity(activity, deck.period)}
      />,
    );
  }
  return <>{tiles.slice(0, 4)}</>;
}

function Tile({
  label,
  value,
  change,
  spark,
  children,
}: {
  label: string;
  value: string;
  change?: ReturnType<typeof describeChange>;
  spark?: number[];
  children?: ReactNode;
}) {
  return (
    <div className="wr-tile">
      <span className="wr-tile-label">{label}</span>
      <span className="wr-tile-value">
        {value}
        {change && change.direction !== "flat" ? (
          <span className="wr-tile-change" data-direction={change.direction}>
            {change.direction === "up" ? "+" : "−"}
            {change.amount}
          </span>
        ) : null}
      </span>
      {spark ? <Spark values={spark} /> : null}
      {children}
    </div>
  );
}
