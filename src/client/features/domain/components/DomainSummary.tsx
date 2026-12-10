import { WarningIcon, InfoIcon } from "@phosphor-icons/react";
import { CountryFlag } from "@/client/components/CountryFlag";
import { fmtInt, Favicon } from "@/client/components/optic";
import type { DomainOverview } from "@/client/features/domain/hooks/useDomainOverviewQuery";
import {
  localizedCountryLabel,
  LOCATION_OPTIONS,
} from "@/shared/keyword-locations";
import type { ResearchScope } from "@/shared/researchScope";
import { SCOPE_ICONS } from "./ScopePicker";
import { SCOPE_LABELS } from "@/client/i18n/scopeLabels";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

const SCOPE_COVERAGE: Record<ResearchScope, MessageKey> = {
  subdomains: "domain.scope.subdomains",
  domain: "domain.scope.domain",
  subfolder: "domain.scope.subfolder",
  exact_url: "domain.scope.exact_url",
};

const SCOPE_DESCRIPTIONS: Record<ResearchScope, MessageKey> = {
  subdomains: "domain.scopeDescription.subdomains",
  domain: "domain.scopeDescription.domain",
  subfolder: "domain.scopeDescription.subfolder",
  exact_url: "domain.scopeDescription.exact_url",
};

/**
 * The site in focus: what the lookup covers, in which market, and its two
 * numbers. Domain-wide numbers say so when the tables below are narrower.
 */
export function DomainSummary({
  overview,
  locationCode,
}: {
  overview: DomainOverview;
  locationCode: number;
}) {
  const t = useT();
  const { locale } = useI18n();
  const country = LOCATION_OPTIONS.find((o) => o.code === locationCode);
  const ScopeIcon = SCOPE_ICONS[overview.scope];
  // domain_rank_overview can't be narrowed: its numbers always cover the
  // hostname plus subdomains.
  const domainWide = overview.scope !== "subdomains";

  return (
    <section
      className="o-panel o-thick o-cast o-dom-summary"
      aria-labelledby="dom-title"
    >
      <div className="o-ov-head">
        <Favicon domain={overview.domain} />
        <h2 id="dom-title" title={overview.displayTarget}>
          {overview.displayTarget}
        </h2>
        <span className="o-dom-tags">
          <span className="o-tag" title={t(SCOPE_DESCRIPTIONS[overview.scope])}>
            <ScopeIcon aria-hidden />
            {t(SCOPE_LABELS[overview.scope])}
          </span>
          {country ? (
            <span className="o-tag">
              <CountryFlag locationCode={country.code} />
              {localizedCountryLabel(country, locale)}
            </span>
          ) : null}
        </span>
      </div>
      {overview.hasData ? (
        <>
          <dl className="o-metrics">
            <div className="o-metric">
              <dt>{t("domain.summary.organicTraffic")}</dt>
              <dd>
                <span className="o-v">{fmtInt(overview.organicTraffic)}</span>
                <span className="o-u">{t("domain.summary.visitsMonth")}</span>
              </dd>
            </div>
            <div className="o-metric">
              <dt>{t("domain.summary.organicKeywords")}</dt>
              <dd>
                <span className="o-v">{fmtInt(overview.organicKeywords)}</span>
              </dd>
            </div>
          </dl>
          {domainWide ? (
            <p className="o-dom-note">
              <InfoIcon aria-hidden />
              <span>
                {t("domain.summary.scopeNote", {
                  domain: overview.domain,
                  coverage: t(SCOPE_COVERAGE[overview.scope]),
                })}
              </span>
            </p>
          ) : null}
        </>
      ) : (
        <p className="o-notice" role="status">
          <WarningIcon aria-hidden />
          <span>
            {t("domain.summary.noData", {
              target: overview.displayTarget,
              country: country
                ? localizedCountryLabel(country, locale)
                : t("domain.summary.thisCountry"),
            })}
          </span>
        </p>
      )}
    </section>
  );
}
