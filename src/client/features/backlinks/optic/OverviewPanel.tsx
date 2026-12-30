import { useState, type ReactNode } from "react";
import { InfoIcon } from "@phosphor-icons/react";
import type { ResearchScope } from "@/shared/researchScope";
import { fmtInt, Seg, Favicon } from "@/client/components/optic";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/client/components/ui/tooltip";
import type { BacklinksOverviewData } from "../backlinksPageTypes";
import { formatRelativeTimestamp } from "../backlinksPageUtils";
import { hostOf } from "./cells";
import {
  GrowthPanel,
  monthYearOf,
  NewLostChart,
  type ChangeGrain,
} from "./Charts";
import { useT } from "@/client/i18n/I18nProvider";
import { SCOPE_DESCRIPTIONS, SCOPE_LABELS } from "@/client/i18n/scopeLabels";

/**
 * The looked-up site at a glance: how many sites and links point to it, how
 * strong it is, and a year of growth beside the links won and lost each month.
 */
export function OverviewPanel({
  data,
  onLookUpSite,
  onShowBroken,
}: {
  data: BacklinksOverviewData;
  /** Looks up the whole site, for page and subfolder lookups. */
  onLookUpSite: (target: string, scope: ResearchScope) => void;
  /** Opens the top pages with the most broken links first. */
  onShowBroken: () => void;
}) {
  const t = useT();
  const { summary, scope } = data;
  const wholeSite = scope === "domain" || scope === "subdomains";
  const host = hostOf(`https://${data.target.replace(/^https?:\/\//, "")}`);
  return (
    <BacklinksOverview
      data={data}
      linkUnit="links"
      referringDomains={summary.referringDomains}
      linkCount={summary.backlinks}
      authority={summary.rank}
      authorityHelp={
        summary.rank == null && scope === "subfolder"
          ? t("bl.subfolderAuthority")
          : t("bl.authorityHelp")
      }
      spamLabel={t("bl.linkSpam")}
      spamHelp={t("bl.linkSpamHelp")}
      spam={<Score value={summary.backlinksSpamScore} />}
      historyNote={
        <>
          <span>
            {wholeSite
              ? t("bl.noHistory")
              : `${t(
                  scope === "exact_url"
                    ? "bl.onePageCounts"
                    : "bl.subfolderCounts",
                )} ${t("bl.wholeSiteHistory")}`}
          </span>
          {wholeSite ? null : (
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              onClick={() => onLookUpSite(host, "subdomains")}
            >
              {t("bl.lookUpHost", { host })}
            </button>
          )}
        </>
      }
    >
      <Fact label={t("bl.linkingPages")}>{fmtInt(summary.referringPages)}</Fact>
      <Fact label={t("bl.brokenLinks")}>
        {summary.brokenBacklinks ? (
          <button
            type="button"
            className="bl-fact-link"
            title={t("bl.brokenLinksTitle")}
            onClick={onShowBroken}
          >
            {fmtInt(summary.brokenBacklinks)}
          </button>
        ) : (
          fmtInt(summary.brokenBacklinks)
        )}
      </Fact>
      <Fact label={t("bl.brokenPages")}>{fmtInt(summary.brokenPages)}</Fact>
      <Fact label={t("bl.siteSpam")}>
        {summary.targetSpamScore == null ? (
          "–"
        ) : (
          <>
            {Math.round(summary.targetSpamScore)}
            <span className="bl-of">{t("bl.of100")}</span>
          </>
        )}
      </Fact>
    </BacklinksOverview>
  );
}

/** Both sources use the same metric order, chart controls and empty state. */
export function BacklinksOverview({
  data,
  linkUnit,
  referringDomains,
  linkCount,
  authority,
  authorityHelp,
  spamLabel,
  spamHelp,
  spam,
  attribution,
  historyNote,
  children,
}: {
  data: Omit<BacklinksOverviewData, "summary">;
  linkUnit: "links" | "pages";
  referringDomains: number | null;
  linkCount: number | null;
  authority: number | null;
  authorityHelp: string;
  spamLabel: string;
  spamHelp: string;
  spam: ReactNode;
  attribution?: ReactNode;
  historyNote: ReactNode;
  children: ReactNode;
}) {
  const t = useT();
  const [grain, setGrain] = useState<ChangeGrain>("links");
  const { scope } = data;
  const host = hostOf(`https://${data.target.replace(/^https?:\/\//, "")}`);
  const pages = linkUnit === "pages";
  const latest = data.newLostTrends.at(-1);

  return (
    <section
      className="o-panel o-overview bl-overview o-thick o-cast"
      data-single={latest ? undefined : ""}
      aria-labelledby="bl-ov-title"
    >
      <div className="o-ov-main">
        <div className="o-ov-top">
          <div className="o-ov-head">
            <Favicon domain={host} />
            <h2 id="bl-ov-title" title={data.displayTarget}>
              {data.displayTarget}
            </h2>
            <span className="o-tag" title={t(SCOPE_DESCRIPTIONS[scope])}>
              {t(SCOPE_LABELS[scope])}
            </span>
            <span className="o-grow" />
            {attribution}
            <span className="o-hint bl-updated">
              {t("bl.updated", {
                when: formatRelativeTimestamp(data.fetchedAt),
              })}
            </span>
          </div>
          <dl className="o-metrics">
            <Metric label={t("bl.referringDomains")}>
              <span className="o-v">{fmtInt(referringDomains)}</span>
            </Metric>
            <Metric label={<LinkCountLabel pages={pages} />}>
              <span className="o-v">{fmtInt(linkCount)}</span>
            </Metric>
            <Metric
              label={t(
                scope === "exact_url"
                  ? "bl.pageAuthority"
                  : "bl.domainAuthority",
              )}
              help={authorityHelp}
            >
              <Score value={authority} />
            </Metric>
            <Metric label={spamLabel} help={spamHelp}>
              {spam}
            </Metric>
          </dl>
          <dl className="bl-facts">{children}</dl>
          {data.trends.length || latest ? null : (
            <p className="bl-scope-note" role="note">
              <InfoIcon aria-hidden />
              {historyNote}
            </p>
          )}
        </div>
        {data.trends.length ? (
          <GrowthPanel
            trends={data.trends}
            linkLabel={pages ? t("bl.linkingPages") : t("bl.backlinks")}
          />
        ) : null}
      </div>
      {latest ? (
        <div className="o-serp bl-changes">
          <div className="o-sub-head">
            <h3
              className="o-sub-title"
              title="A crawl may detect a lost link weeks or months after its removal."
            >
              {t("bl.wonLost")}
            </h3>
            <Seg
              size="sm"
              label={t("bl.count")}
              value={grain}
              onChange={setGrain}
              options={[
                {
                  value: "links",
                  label: pages ? t("bl.noun.page.many") : t("bl.links"),
                },
                { value: "domains", label: t("bl.domains") },
              ]}
            />
          </div>
          <p className="bl-latest">
            <span className="o-hint">{monthYearOf(latest.date)}</span>
            <span className="bl-won-text">
              <i className="bl-key bl-won" aria-hidden />+
              {fmtInt(
                (grain === "links"
                  ? latest.newBacklinks
                  : latest.newReferringDomains) ?? 0,
              )}{" "}
              {t("bl.won")}
            </span>
            <span className="bl-lost-text">
              <i className="bl-key bl-lost" aria-hidden />−
              {fmtInt(
                (grain === "links"
                  ? latest.lostBacklinks
                  : latest.lostReferringDomains) ?? 0,
              )}{" "}
              {t("bl.lost")}
            </span>
          </p>
          <NewLostChart
            rows={data.newLostTrends}
            grain={grain}
            linkUnit={linkUnit}
          />
        </div>
      ) : null}
    </section>
  );
}

enum HelpState {
  Closed,
  Preview,
  Pressed,
}

function LinkCountLabel({ pages }: { pages: boolean }) {
  const t = useT();
  const label = pages ? "External linking pages" : t("bl.backlinks");
  const help =
    "Three links from the same external page count as one linking page and three backlinks.";
  const [state, setState] = useState(HelpState.Closed);
  const pressed = state === HelpState.Pressed;
  return (
    <span className="bl-help-label">
      {label}
      <Tooltip
        open={state !== HelpState.Closed}
        onOpenChange={(next, { reason }) => {
          // Keep an explicit click or tap open through mouseleave.
          if (pressed && reason === "trigger-hover") return;
          setState(next ? HelpState.Preview : HelpState.Closed);
        }}
      >
        <TooltipTrigger
          aria-label={`About ${label.toLowerCase()}`}
          aria-description={help}
          delay={300}
          closeOnClick={false}
          onClick={() =>
            setState(pressed ? HelpState.Closed : HelpState.Pressed)
          }
        >
          <InfoIcon aria-hidden />
        </TooltipTrigger>
        <TooltipContent role="tooltip">{help}</TooltipContent>
      </Tooltip>
    </span>
  );
}

function Metric({
  label,
  help,
  children,
}: {
  label: ReactNode;
  help?: string;
  children: ReactNode;
}) {
  return (
    <div className="o-metric">
      <dt title={help}>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** A 0–100 score, with its scale beside it. */
function Score({ value }: { value: number | null }) {
  const t = useT();
  if (value == null) return <span className="o-v o-nil">–</span>;
  return (
    <>
      <span className="o-v">{Math.round(value)}</span>
      <span className="o-u">{t("bl.of100")}</span>
    </>
  );
}

export function Fact({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className="o-tnum">{children}</dd>
    </div>
  );
}
