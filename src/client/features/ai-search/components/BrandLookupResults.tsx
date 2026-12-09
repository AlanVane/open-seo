import type { ReactNode } from "react";
import {
  InfoIcon,
  ArrowClockwiseIcon,
  MagnifyingGlassIcon,
  WarningIcon,
  UsersIcon,
} from "@phosphor-icons/react";
import { fmtInt, SectionMessage, Spinner } from "@/client/components/optic";
import {
  TrendChart,
  trendRange,
} from "@/client/features/keywords/optic/TrendChart";
import { formatPlatformLabel } from "@/client/features/ai-search/platformLabels";
import type { BrandLookupResult } from "@/types/schemas/ai-search";
import { BrandLookupCitations } from "./BrandLookupCitationsCard";
import {
  BrandLookupShareOfVoice,
  sharePercent,
} from "./BrandLookupShareOfVoice";
import { DomainLevelBadge } from "./DomainLevelBadge";
import { ago, ModelIcon } from "./marks";
import { useT } from "@/client/i18n/I18nProvider";
import { SCOPE_LABELS } from "@/client/i18n/scopeLabels";

type Platform = BrandLookupResult["perPlatform"][number];

/**
 * A lookup's results, summary first: how often AI answers cite the brand, the
 * demand behind those answers, and its share against competitors. The prompts
 * and pages that cite it follow.
 */
export function BrandLookupResults({
  result,
  projectId,
  onAddCompetitors,
  onRetry,
  retrying,
  onSearchAgain,
}: {
  result: BrandLookupResult;
  projectId: string;
  /** Opens the competitors field in the search bar. */
  onAddCompetitors: () => void;
  onRetry: () => void;
  retrying: boolean;
  /** Focuses the search bar. */
  onSearchAgain: () => void;
}) {
  const t = useT();
  if (!result.hasData) {
    const failed = result.perPlatform.filter((p) => p.status === "error");
    const allFailed =
      result.perPlatform.length > 0 &&
      failed.length === result.perPlatform.length;
    return (
      <section className="o-panel o-thick o-cast">
        {allFailed ? (
          <SectionMessage
            icon={WarningIcon}
            tone="warn"
            title={t("aiBrand.unavailableTitle")}
            actions={
              <button
                type="button"
                className="o-btn o-btn-secondary o-sm"
                onClick={onRetry}
                disabled={retrying}
              >
                {retrying ? (
                  <Spinner size="xs" />
                ) : (
                  <ArrowClockwiseIcon aria-hidden />
                )}
                {t("common.retry")}
              </button>
            }
          >
            {t("aiBrand.unavailableBody", {
              target: result.resolvedTarget,
            })}
          </SectionMessage>
        ) : (
          <SectionMessage
            icon={InfoIcon}
            title={t("aiBrand.noMentionsTitle", {
              target: result.resolvedTarget,
            })}
            actions={
              <button
                type="button"
                className="o-btn o-btn-secondary o-sm"
                onClick={onSearchAgain}
              >
                <MagnifyingGlassIcon aria-hidden />
                {t("aiBrand.lookUpAnother")}
              </button>
            }
          >
            {failed.length > 0
              ? t("aiBrand.partialFailure", {
                  platforms: failed
                    .map((p) => formatPlatformLabel(p.platform))
                    .join(t("aiBrand.platformJoin")),
                })
              : t("aiBrand.noMentionsBody")}
          </SectionMessage>
        )}
      </section>
    );
  }

  return (
    <>
      <Overview result={result} onAddCompetitors={onAddCompetitors} />
      <BrandLookupCitations result={result} projectId={projectId} />
    </>
  );
}

function Overview({
  result,
  onAddCompetitors,
}: {
  result: BrandLookupResult;
  onAddCompetitors: () => void;
}) {
  const t = useT();
  const sov = result.shareOfVoice;
  const target = sov?.entries.find((entry) => entry.isTarget) ?? null;
  const rank = target && sov ? sov.entries.indexOf(target) + 1 : null;
  const trend = result.monthlyVolume.map((entry) => ({
    year: entry.year,
    month: entry.month,
    searchVolume: entry.volume ?? 0,
  }));
  const range = trendRange(trend);
  const domainLevel = result.aggregatesAreDomainLevel;

  return (
    <section
      className="o-panel bl-overview o-thick o-cast"
      aria-labelledby="bl-title"
    >
      <div className="bl-ov-main">
        <div className="o-ov-top">
          <div className="o-ov-head">
            <h2 id="bl-title" title={result.resolvedTarget}>
              {result.resolvedTarget}
            </h2>
            <span className="o-tag">
              {t(
                result.detectedTargetType === "domain"
                  ? "aiBrand.domain"
                  : "aiBrand.brandName",
              )}
              {result.scope ? (
                <>
                  <span className="bl-tag-sep" aria-hidden>
                    ·
                  </span>
                  {t(SCOPE_LABELS[result.scope])}
                </>
              ) : null}
            </span>
            {domainLevel ? (
              <DomainLevelBadge tooltip={t("aiBrand.domainLevelTip")} />
            ) : null}
            <span className="o-grow" />
            <span className="pe-when">
              {t("aiBrand.updated", {
                when: ago(new Date(result.fetchedAt).getTime()),
              })}
            </span>
          </div>
          <dl className="o-metrics">
            <Metric
              label={t("aiBrand.aiMentions")}
              help={t("aiBrand.aiMentionsHelp")}
              value={result.totalMentions}
              split={result.perPlatform.map((p) => ({
                platform: p,
                value: p.mentions,
              }))}
            />
            <Metric
              label={t("aiBrand.aiVolume")}
              help={t("aiBrand.aiVolumeHelp")}
              value={result.totalAiSearchVolume}
              split={result.perPlatform.map((p) => ({
                platform: p,
                value: p.aiSearchVolume,
              }))}
            />
            {target && sov ? (
              <div className="o-metric">
                <dt>{t("aiBrand.shareOfVoice")}</dt>
                <dd>
                  <span
                    className={target.sharePct == null ? "o-v o-nil" : "o-v"}
                  >
                    {target.sharePct == null
                      ? "–"
                      : sharePercent(target.sharePct)}
                  </span>
                </dd>
                <p className="bl-split">
                  {rank === 1
                    ? t(
                        sov.entries.length === 2
                          ? "aiBrand.leadsOne"
                          : "aiBrand.leadsMany",
                        { count: sov.entries.length - 1 },
                      )
                    : t("aiBrand.rankBehind", {
                        rank: rank ?? 0,
                        total: sov.entries.length,
                        leader: sov.entries[0]?.label ?? "",
                      })}
                </p>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="o-trend-wrap">
          <div className="o-sub-head">
            <h3 className="o-sub-title">
              {t("aiBrand.searchDemand")}
              {range ? <span className="o-hint">{range}</span> : null}
            </h3>
          </div>
          {trend.length > 0 ? (
            <TrendChart
              trend={trend}
              label={t("aiBrand.monthlySearchesLabel", {
                target: result.resolvedTarget,
              })}
            />
          ) : (
            <div className="o-chart-empty">{t("aiBrand.noMonthly")}</div>
          )}
          <p className="bl-trend-note">
            {t("aiBrand.trendNote", {
              target: result.resolvedTarget,
            })}
          </p>
        </div>
      </div>
      <aside className="bl-ov-side" aria-label={t("aiBrand.shareOfVoice")}>
        {sov ? (
          <BrandLookupShareOfVoice
            shareOfVoice={sov}
            isDomainLevel={domainLevel}
          />
        ) : (
          <CompareInvite onAdd={onAddCompetitors} />
        )}
      </aside>
    </section>
  );
}

function Metric({
  label,
  help,
  value,
  split,
}: {
  label: string;
  help: string;
  value: number | null;
  split: { platform: Platform; value: number | null }[];
}) {
  const t = useT();
  return (
    <div className="o-metric">
      <dt title={help}>{label}</dt>
      <dd>
        <span className={value == null ? "o-v o-nil" : "o-v"}>
          {fmtInt(value)}
        </span>
      </dd>
      <p className="bl-split">
        {split.map(({ platform, value: part }) => (
          <span
            key={platform.platform}
            title={
              platform.platform === "chat_gpt"
                ? t("aiBrand.chatGptNote")
                : undefined
            }
          >
            <ModelIcon k={platform.platform} />
            {platform.platform === "chat_gpt" ? "ChatGPT" : "Google"}{" "}
            {platform.status === "error" ? (
              <em className="bl-bad">{t("aiBrand.unavailable")}</em>
            ) : (
              <b className="o-tnum">{fmtInt(part)}</b>
            )}
          </span>
        ))}
      </p>
    </div>
  );
}

function CompareInvite({ onAdd }: { onAdd: () => void }): ReactNode {
  const t = useT();
  return (
    <div className="bl-invite">
      <span className="bl-invite-ic">
        <UsersIcon aria-hidden />
      </span>
      <h3>{t("aiBrand.compareTitle")}</h3>
      <p>{t("aiBrand.compareBody")}</p>
      <button
        type="button"
        className="o-btn o-btn-secondary o-sm"
        onClick={onAdd}
      >
        {t("aiBrand.addCompetitors")}
      </button>
    </div>
  );
}
