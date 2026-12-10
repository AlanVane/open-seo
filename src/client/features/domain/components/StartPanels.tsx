import { useQuery } from "@tanstack/react-query";
import {
  CaretRightIcon,
  FileTextIcon,
  ClockCounterClockwiseIcon,
  KeyIcon,
  MagnifyingGlassIcon,
  SparkleIcon,
  TrendUpIcon,
  XIcon,
} from "@phosphor-icons/react";
import { cn } from "cn";
import { CountryFlag } from "@/client/components/CountryFlag";
import type { DomainSearchHistoryItem } from "@/client/hooks/useDomainSearchHistory";
import { projectContextQueryKey } from "@/client/features/projects/project-context/shared";
import { projectsQueryOptions } from "@/client/features/projects/projectQueries";
import { getProjectContext } from "@/serverFunctions/projectContext";
import {
  localizedCountryLabel,
  LOCATION_OPTIONS,
} from "@/shared/keyword-locations";
import { Favicon } from "@/client/components/optic";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import { SCOPE_LABELS } from "@/client/i18n/scopeLabels";
import type { MessageKey } from "@/shared/i18n/messages";

const MAX_COMPETITORS = 3;

const WHAT_YOU_GET: {
  icon: typeof TrendUpIcon;
  titleKey: MessageKey;
  noteKey: MessageKey;
}[] = [
  {
    icon: TrendUpIcon,
    titleKey: "domain.start.trafficTitle",
    noteKey: "domain.start.trafficNote",
  },
  {
    icon: KeyIcon,
    titleKey: "domain.start.keywordsTitle",
    noteKey: "domain.start.keywordsNote",
  },
  {
    icon: FileTextIcon,
    titleKey: "domain.start.pagesTitle",
    noteKey: "domain.start.pagesNote",
  },
];

function ago(timestamp: number, locale: string) {
  const relative = new Intl.RelativeTimeFormat(
    locale === "zh-CN" ? "zh-CN" : "en",
    { numeric: "auto", style: "short" },
  );
  const minutes = Math.round((timestamp - Date.now()) / 60_000);
  if (Math.abs(minutes) < 60) return relative.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return relative.format(hours, "hour");
  return relative.format(Math.round(hours / 24), "day");
}

/** The project's site and its saved competitors, as one-click lookups. */
function useSuggestedSites(projectId: string) {
  const projectsQuery = useQuery(projectsQueryOptions());
  const contextQuery = useQuery({
    queryKey: projectContextQueryKey(projectId),
    queryFn: () => getProjectContext({ data: { projectId } }),
  });
  const ownDomain = projectsQuery.data?.find(
    (project) => project.id === projectId,
  )?.domain;
  return [
    ...(ownDomain
      ? [{ domain: ownDomain, noteKey: "domain.start.yourSite" as MessageKey }]
      : []),
    ...(contextQuery.data?.competitors ?? [])
      .slice(0, MAX_COMPETITORS)
      .map((competitor) => ({
        domain: competitor.domain,
        noteKey: "domain.start.competitor" as MessageKey,
      })),
  ];
}

/** Before a lookup: past lookups, and the sites worth looking up next. */
export function StartPanels({
  projectId,
  history,
  historyLoaded,
  onSelectHistory,
  onRemoveHistory,
  onLookUp,
}: {
  projectId: string;
  history: DomainSearchHistoryItem[];
  historyLoaded: boolean;
  onSelectHistory: (item: DomainSearchHistoryItem) => void;
  onRemoveHistory: (timestamp: number) => void;
  onLookUp: (domain: string) => void;
}) {
  const t = useT();
  const { locale } = useI18n();
  const looked = new Set(history.map((item) => item.domain));
  const sites = useSuggestedSites(projectId).filter(
    (site) => !looked.has(site.domain),
  );
  const hasHistory = history.length > 0;
  // Until history loads, hold the layout rather than flash the first-visit copy.
  if (!historyLoaded) return null;

  return (
    <div className={cn("o-start", sites.length === 0 && "o-one")}>
      <section
        className="o-panel o-thick o-cast"
        aria-labelledby="dom-recent-title"
      >
        <div className="o-sub-head">
          <h2 className="o-sub-title o-dom-sub-title" id="dom-recent-title">
            {hasHistory ? (
              <ClockCounterClockwiseIcon aria-hidden />
            ) : (
              <MagnifyingGlassIcon aria-hidden />
            )}
            {hasHistory
              ? t("domain.start.recent")
              : t("domain.start.whatShows")}
          </h2>
        </div>
        {hasHistory ? (
          <ul className="o-tiles">
            {history.slice(0, 8).map((item) => (
              <li key={item.timestamp}>
                <button
                  type="button"
                  className="o-tile o-has-remove"
                  onClick={() => onSelectHistory(item)}
                >
                  <Favicon domain={item.domain} />
                  <span className="o-tile-main">
                    <b>{item.domain}</b>
                    <small>
                      {t(SCOPE_LABELS[item.scope])}
                      {item.locationCode != null ? (
                        <>
                          <span aria-hidden>·</span>
                          <CountryFlag locationCode={item.locationCode} />
                          {(() => {
                            const country = LOCATION_OPTIONS.find(
                              (option) => option.code === item.locationCode,
                            );
                            return country
                              ? localizedCountryLabel(country, locale)
                              : item.locationCode;
                          })()}
                        </>
                      ) : null}
                    </small>
                  </span>
                  <span className="o-note o-tnum">
                    {ago(item.timestamp, locale)}
                  </span>
                </button>
                <button
                  type="button"
                  className="o-btn o-btn-quiet o-sm o-icon-btn o-remove"
                  aria-label={t("domain.start.remove", {
                    domain: item.domain,
                  })}
                  onClick={() => onRemoveHistory(item.timestamp)}
                >
                  <XIcon aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="o-tiles">
            {WHAT_YOU_GET.map((item) => (
              <li key={item.titleKey} className="o-tile o-dom-static">
                <item.icon aria-hidden />
                <span className="o-tile-main">
                  <b>{t(item.titleKey)}</b>
                  <small>{t(item.noteKey)}</small>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {sites.length > 0 ? (
        <section
          className="o-panel o-thick o-cast"
          aria-labelledby="dom-suggested-title"
        >
          <div className="o-sub-head">
            <h2
              className="o-sub-title o-dom-sub-title"
              id="dom-suggested-title"
            >
              <SparkleIcon aria-hidden />
              {t("domain.start.suggestedTitle")}
            </h2>
          </div>
          <ul className="o-tiles">
            {sites.map((site) => (
              <li key={site.domain}>
                <button
                  type="button"
                  className="o-tile"
                  onClick={() => onLookUp(site.domain)}
                >
                  <Favicon domain={site.domain} />
                  <span className="o-tile-main">
                    <b>{site.domain}</b>
                  </span>
                  <span className="o-note">{t(site.noteKey)}</span>
                  <CaretRightIcon className="o-chev" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
