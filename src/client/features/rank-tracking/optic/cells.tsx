import { shortDate } from "./positions";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import type { ReactNode } from "react";
import { ArrowDownIcon, ArrowUpIcon, SparkleIcon } from "@phosphor-icons/react";
import { isGoogleRedirect } from "@/shared/google-serp-url";
import type { RankTrackingDeviceResult } from "@/types/schemas/rank-tracking";
import { FEATURE_LABELS, toFullUrl, toPath } from "../RankTrackingTableParts";
import { bucketOf, movement, type Movement } from "./positions";

/**
 * A position as the table shows it. Three kinds of "no number" stay apart:
 * not checked yet, checked but not found, and a number.
 */
export function PositionValue({
  result,
}: {
  result: RankTrackingDeviceResult;
}) {
  const t = useT();
  const { locale } = useI18n();
  if (!result.checkedAt) {
    return (
      <span className="rt-pos-note" title={t("rank.cells.waiting")}>
        {t("rank.cells.notChecked")}
      </span>
    );
  }
  if (result.position === null) {
    return (
      <span
        className="rt-pos-note"
        title={t("rank.cells.notFoundTitle", {
          date: shortDate(result.checkedAt, locale),
        })}
      >
        {t("rank.cells.notFound")}
      </span>
    );
  }
  return (
    <span
      className="rt-pos"
      data-bucket={bucketOf(result.position)}
      title={t("rank.cells.positionTitle", {
        position: result.position,
        date: shortDate(result.checkedAt, locale),
      })}
    >
      <i aria-hidden />
      {result.position}
    </span>
  );
}

function changeTitle(
  move: Movement,
  previous: number | null,
  since: string,
  t: ReturnType<typeof useT>,
): string | undefined {
  switch (move.kind) {
    case "up":
      return t("rank.cells.upTitle", {
        by: move.by,
        previous: previous ?? "",
        since,
      });
    case "down":
      return t("rank.cells.downTitle", {
        by: move.by,
        previous: previous ?? "",
        since,
      });
    case "same":
      return t("rank.cells.sameTitle", { since });
    case "new":
      return t("rank.cells.newTitle", { since });
    default:
      return undefined;
  }
}

/** The change since the comparison check. Up is a smaller number. */
export function ChangeValue({
  result,
  since,
}: {
  result: RankTrackingDeviceResult;
  /** "last week", "yesterday": read as "since last week". */
  since: string;
}) {
  const t = useT();
  const move = movement(result);
  return (
    <MoveBadge
      move={move}
      title={changeTitle(move, result.previousPosition, since, t)}
    />
  );
}

export function MoveBadge({ move, title }: { move: Movement; title?: string }) {
  const t = useT();
  switch (move.kind) {
    case "up":
      return (
        <span className="rt-move" data-dir="up" title={title}>
          <ArrowUpIcon aria-hidden />
          {move.by}
          <span className="o-sr">{t("rank.cells.up")}</span>
        </span>
      );
    case "down":
      return (
        <span className="rt-move" data-dir="down" title={title}>
          <ArrowDownIcon aria-hidden />
          {move.by}
          <span className="o-sr">{t("rank.cells.down")}</span>
        </span>
      );
    case "same":
      return (
        <span className="rt-move" data-dir="same" title={title}>
          –<span className="o-sr">{t("rank.cells.noChange")}</span>
        </span>
      );
    case "new":
      return (
        <span className="rt-move rt-word" data-dir="up" title={title}>
          {t("rank.cells.new")}
        </span>
      );
    default:
      return null;
  }
}

/** The ranking page as a path on the tracked domain. */
export function RankingUrl({
  url,
  domain,
}: {
  url: string | null;
  domain: string;
}) {
  const t = useT();
  if (!url) return <span className="o-nil">–</span>;
  const href = toFullUrl(url, domain);
  // Until a run resolves them, Google's goto links have no useful path to show.
  const hidden = isGoogleRedirect(url);
  return (
    <a
      className="rt-url"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={hidden ? t("rank.cells.hidden") : url}
      onClick={(event) => event.stopPropagation()}
    >
      {hidden ? t("rank.cells.viewPage") : toPath(url)}
    </a>
  );
}

export function SerpTags({ features }: { features: string[] }) {
  const t = useT();
  const notable = features.filter((feature) => feature in FEATURE_LABELS);
  if (notable.length === 0) return null;
  return (
    <span className="rt-serp">
      {notable.map((feature) => (
        <span
          key={feature}
          className="rt-serp-tag"
          title={t(FEATURE_LABELS[feature].title)}
        >
          {feature === "ai_overview" ? <SparkleIcon aria-hidden /> : null}
          {t(FEATURE_LABELS[feature].short)}
        </span>
      ))}
    </span>
  );
}

export function ExternalTextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      className="rt-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export const WHAT_CHANGED_URL =
  "https://seodeck.dev/blogs/state-of-rank-tracking-november-2026";
