import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import { fmtInt, type GridColumn, Favicon } from "@/client/components/optic";
import { safeHttpUrl } from "@/shared/safe-url";
import {
  formatPlatformLabel,
  PLATFORM_SHORT_LABEL,
} from "@/client/features/ai-search/platformLabels";
import type { BrandLookupResult } from "@/types/schemas/ai-search";
import { ModelIcon } from "./marks";
import { getClientT } from "@/client/i18n/getClientT";

export type TopPageRow = BrandLookupResult["topPages"][number];
export type TopQueryRow = BrandLookupResult["topQueries"][number];
type Platform = TopPageRow["platform"];

function platformColumn<T extends { platform: Platform }>(): GridColumn<T> {
  const t = getClientT();
  return {
    id: "platform",
    header: t("aiBrand.platform"),
    width: "112px",
    hideBelow: 640,
    cell: (row) => (
      <span className="bl-platform" title={formatPlatformLabel(row.platform)}>
        <ModelIcon k={row.platform} />
        {PLATFORM_SHORT_LABEL[row.platform]}
      </span>
    ),
  };
}

function count(value: number | null) {
  return value == null ? <span className="o-nil">–</span> : fmtInt(value);
}

function urlPath(rawUrl: string): string {
  try {
    const url = new URL(rawUrl);
    const path = `${url.pathname}${url.search}`;
    return path === "/" ? "" : path;
  } catch {
    return "";
  }
}

function normalizeDomain(value: string): string {
  return value.replace(/^www\./i, "").toLowerCase();
}

/**
 * The lookup targets a domain with include_subdomains, so the target's own
 * pages can surface under any subdomain (docs.acme.com for acme.com): those
 * are marked as yours too.
 */
function isTargetDomain(domain: string, targetDomain: string): boolean {
  const candidate = normalizeDomain(domain);
  const target = normalizeDomain(targetDomain);
  return candidate === target || candidate.endsWith(`.${target}`);
}

/** A cited page: site first, then its path, linking out. */
function PageCell({
  row,
  targetDomain,
}: {
  row: TopPageRow;
  targetDomain: string | null;
}) {
  const t = getClientT();
  // Provider URLs are untrusted: only http(s) links become clickable.
  const href = safeHttpUrl(row.url);
  const domain = normalizeDomain(row.domain ?? "");
  const path = urlPath(row.url);
  const own =
    targetDomain != null &&
    row.domain != null &&
    isTargetDomain(row.domain, targetDomain);
  const body = (
    <>
      <span className="bl-page-top">
        <Favicon domain={domain} />
        <b>{domain || row.url}</b>
        {own ? <span className="bl-you">{t("aiBrand.you")}</span> : null}
        {href ? <ArrowSquareOutIcon className="bl-ext" aria-hidden /> : null}
      </span>
      {path ? <span className="bl-page-path">{path}</span> : null}
    </>
  );
  return href ? (
    <a
      className="bl-page"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={row.url}
    >
      {body}
    </a>
  ) : (
    <span className="bl-page" title={row.url}>
      {body}
    </span>
  );
}

const SHOWN_PROMPTS = 2;

/**
 * The sampled prompts whose answers cited this page, each one click from
 * Prompt Explorer. Two show; the rest open in place.
 */
function CitedForCell({
  keywords,
  projectId,
  brand,
}: {
  keywords: TopPageRow["keywords"];
  projectId: string;
  brand: string;
}) {
  const t = getClientT();
  const [open, setOpen] = useState(false);
  if (keywords.length === 0) return <span className="o-nil">–</span>;
  const shown = open ? keywords : keywords.slice(0, SHOWN_PROMPTS);
  const hidden = keywords.length - shown.length;
  return (
    <ul className="bl-cited">
      {shown.map((keyword) => (
        <li key={keyword.question}>
          <Link
            to="/p/$projectId/prompt-explorer"
            params={{ projectId }}
            search={{ q: keyword.question, hb: brand || undefined }}
            title={t("aiBrand.askInExplorer")}
          >
            {keyword.question}
          </Link>
          {keyword.aiSearchVolume != null ? (
            <span className="bl-cited-vol" title={t("aiBrand.volumeOfPrompt")}>
              {fmtInt(keyword.aiSearchVolume)}
            </span>
          ) : null}
        </li>
      ))}
      {hidden > 0 || open ? (
        <li>
          <button
            type="button"
            className="bl-more"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open
              ? t("aiBrand.showFewer")
              : t("aiBrand.more", { count: hidden })}
          </button>
        </li>
      ) : null}
    </ul>
  );
}

export function pageColumns({
  showPlatform,
  targetDomain,
  projectId,
  brand,
}: {
  showPlatform: boolean;
  targetDomain: string | null;
  projectId: string;
  brand: string;
}): GridColumn<TopPageRow>[] {
  const t = getClientT();
  return [
    {
      id: "url",
      header: t("aiBrand.citedPage"),
      width: "minmax(200px, 1.1fr)",
      help: t("aiBrand.help.citedPage"),
      cell: (row) => <PageCell row={row} targetDomain={targetDomain} />,
    },
    ...(showPlatform ? [platformColumn<TopPageRow>()] : []),
    {
      id: "keywords",
      header: t("aiBrand.citedFor"),
      width: "minmax(200px, 1fr)",
      help: t("aiBrand.help.citedFor"),
      hideBelow: 720,
      cell: (row) => (
        <CitedForCell
          keywords={row.keywords}
          projectId={projectId}
          brand={brand}
        />
      ),
    },
    {
      id: "mentions",
      header: t("aiBrand.mentions"),
      width: "100px",
      align: "end",
      sortable: true,
      help: t("aiBrand.help.mentions"),
      hideBelow: 520,
      cell: (row) => count(row.mentions),
    },
    {
      id: "capturedVolume",
      header: t("aiBrand.aiVolume"),
      width: "144px",
      align: "end",
      sortable: true,
      help: t("aiBrand.help.pageVolume"),
      cell: (row) => count(row.capturedVolume),
    },
  ];
}

export function queryColumns({
  showPlatform,
  projectId,
  brand,
}: {
  showPlatform: boolean;
  projectId: string;
  brand: string;
}): GridColumn<TopQueryRow>[] {
  const t = getClientT();
  return [
    {
      id: "question",
      header: t("aiBrand.prompt"),
      width: "minmax(220px, 1fr)",
      help: t("aiBrand.help.prompt"),
      cell: (row) => (
        <span className="bl-q">
          <Link
            className="bl-q-text"
            to="/p/$projectId/prompt-explorer"
            params={{ projectId }}
            search={{ q: row.question, hb: brand || undefined }}
            title={t("aiBrand.askInExplorer")}
          >
            {row.question}
          </Link>
          {row.brandsMentioned.length > 0 ? (
            <span className="bl-q-sub">
              {t("aiBrand.brandsNamed", {
                brands: row.brandsMentioned.slice(0, 5).join(", "),
              })}
            </span>
          ) : null}
        </span>
      ),
    },
    ...(showPlatform ? [platformColumn<TopQueryRow>()] : []),
    {
      id: "aiSearchVolume",
      header: t("aiBrand.aiVolume"),
      width: "144px",
      align: "end",
      sortable: true,
      help: t("aiBrand.help.promptVolume"),
      cell: (row) => count(row.aiSearchVolume),
    },
  ];
}
