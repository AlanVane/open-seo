import { useMemo } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { RankTrackingRow } from "@/types/schemas/rank-tracking";
import { MoveBadge } from "./cells";
import { biggestMoves, type Device, type Mover } from "./positions";
import { useT } from "@/client/i18n/I18nProvider";

const MOVER_LIMIT = 5;

export function MoversColumn({
  rows,
  device,
  depth,
  since,
  hasChecks,
  compared,
  onOpenKeyword,
}: {
  rows: RankTrackingRow[];
  device: Device;
  depth: number;
  since: string;
  hasChecks: boolean;
  compared: boolean;
  onOpenKeyword?: (row: RankTrackingRow) => void;
}) {
  const t = useT();
  const { gains, drops } = useMemo(
    () => biggestMoves(rows, device, depth, MOVER_LIMIT),
    [rows, device, depth],
  );
  const none = gains.length === 0 && drops.length === 0;

  return (
    <div className="o-serp rt-movers">
      <div className="o-sub-head">
        <h3 className="o-sub-title">
          {t("rank.movers.title")}
          <span className="o-hint">{t("rank.movers.since", { since })}</span>
        </h3>
      </div>
      <div className="o-serp-body">
        {!hasChecks ? (
          <p className="rt-movers-empty">{t("rank.movers.emptyNoChecks")}</p>
        ) : !compared ? (
          <p className="rt-movers-empty">{t("rank.movers.emptyNoCompare")}</p>
        ) : none ? (
          <p className="rt-movers-empty">
            {t("rank.movers.emptyNone", { since })}
          </p>
        ) : (
          <>
            {gains.length > 0 ? (
              <MoverGroup
                title={t("rank.movers.up")}
                movers={gains}
                device={device}
                onOpenKeyword={onOpenKeyword}
              />
            ) : null}
            {drops.length > 0 ? (
              <MoverGroup
                title={t("rank.movers.down")}
                movers={drops}
                device={device}
                onOpenKeyword={onOpenKeyword}
              />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

function MoverGroup({
  title,
  movers,
  device,
  onOpenKeyword,
}: {
  title: string;
  movers: Mover[];
  device: Device;
  onOpenKeyword?: (row: RankTrackingRow) => void;
}) {
  const t = useT();
  return (
    <div className="rt-mover-group">
      <h4>{title}</h4>
      <ul>
        {movers.map(({ row, move }) => {
          const result = row[device];
          return (
            <li key={row.trackingKeywordId}>
              <button
                type="button"
                className="rt-mover"
                disabled={!onOpenKeyword}
                onClick={() => onOpenKeyword?.(row)}
                title={
                  onOpenKeyword
                    ? t("rank.movers.history", {
                        keyword: row.keyword,
                      })
                    : row.keyword
                }
              >
                <span className="rt-mover-move">
                  <MoveBadge move={move} />
                </span>
                <span className="rt-mover-kw">{row.keyword}</span>
                <span className="rt-mover-path">
                  <span>{result.previousPosition ?? "–"}</span>
                  <ArrowRightIcon aria-hidden />
                  <b>{result.position}</b>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
