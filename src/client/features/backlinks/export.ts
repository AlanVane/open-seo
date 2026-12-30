import { getClientT } from "@/client/i18n/getClientT";
import type { CsvValue } from "@/client/lib/csv";
import type {
  BacklinksSearchState,
  BacklinksTabRows,
} from "./backlinksPageTypes";
import type {
  MozLinkRow,
  MozLinkingDomainRow,
  MozTopPageRow,
} from "@/server/features/backlinks/services/mozBacklinksSchema";
import { sourceHost } from "./moz/mozLinkRows";

export type BacklinksExport = { headers: string[]; rows: CsvValue[][] };

/** Builds the export table for the active tab, matching the on-screen table. */
export function buildBacklinksTabExport(args: {
  tab: BacklinksSearchState["tab"];
  rows: BacklinksTabRows;
}): BacklinksExport {
  const { tab, rows } = args;
  const t = getClientT();

  if (tab === "backlinks") {
    return {
      headers: [
        t("bl.export.domain"),
        t("bl.export.sourceUrl"),
        t("bl.export.targetUrl"),
        t("bl.export.anchor"),
        t("bl.export.type"),
        t("bl.export.dofollow"),
        t("bl.export.relAttributes"),
        t("bl.export.domainRank"),
        t("bl.export.sourcePageRank"),
        t("bl.export.targetRank"),
        t("bl.export.spamScore"),
        t("bl.export.firstSeen"),
        t("bl.export.lastSeen"),
        t("bl.export.lost"),
        t("bl.export.broken"),
        t("bl.export.linksCount"),
      ],
      rows: rows.backlinks.map((row) => [
        row.domainFrom,
        row.urlFrom,
        row.urlTo,
        row.anchor,
        row.itemType,
        row.isDofollow,
        row.relAttributes.join(", "),
        row.domainFromRank,
        row.pageFromRank,
        row.rank,
        row.spamScore,
        row.firstSeen,
        row.lastSeen,
        row.isLost,
        row.isBroken,
        row.linksCount,
      ]),
    };
  }

  if (tab === "domains") {
    return {
      headers: [
        t("bl.export.domain"),
        t("bl.export.backlinks"),
        t("bl.export.referringPages"),
        t("bl.export.rank"),
        t("bl.export.spamScore"),
        t("bl.export.firstSeen"),
        t("bl.export.brokenBacklinks"),
        t("bl.export.brokenPages"),
      ],
      rows: rows.referringDomains.map((row) => [
        row.domain,
        row.backlinks,
        row.referringPages,
        row.rank,
        row.spamScore,
        row.firstSeen,
        row.brokenBacklinks,
        row.brokenPages,
      ]),
    };
  }

  return {
    headers: [
      t("bl.export.page"),
      t("bl.export.backlinks"),
      t("bl.export.referringDomains"),
      t("bl.export.rank"),
      t("bl.export.brokenBacklinks"),
    ],
    rows: rows.topPages.map((row) => [
      row.page,
      row.backlinks,
      row.referringDomains,
      row.rank,
      row.brokenBacklinks,
    ]),
  };
}

/** Only the loaded, filtered rows, with the same grouping as the table. */
export function buildMozTabExport(
  tab: BacklinksSearchState["tab"],
  links: MozLinkRow[],
  domains: MozLinkingDomainRow[],
  pages: MozTopPageRow[],
): BacklinksExport {
  if (tab === "backlinks")
    return {
      headers: [
        "Domain",
        "Source URL",
        "Target URL",
        "Anchor",
        "Nofollow",
        "Redirect",
        "Domain Authority",
        "Page Authority",
        "Spam Score (%)",
        "First Seen",
        "Last Seen",
        "Lost At",
      ],
      rows: links.map((row) => [
        sourceHost(row),
        row.sourceUrl,
        row.targetUrl,
        row.anchorText,
        row.nofollow,
        row.redirect,
        row.sourceDomainAuthority,
        row.sourcePageAuthority,
        row.sourceSpamScore,
        row.firstSeen,
        row.lastSeen,
        row.lostAt,
      ]),
    };
  if (tab === "domains")
    return {
      headers: [
        "Domain",
        "Linking Pages",
        "Domain Authority",
        "Spam Score (%)",
        "Lost Pages",
      ],
      rows: domains.map((row) => [
        row.domain,
        row.linkingPages,
        row.domainAuthority,
        row.spamScore,
        row.lostPages,
      ]),
    };
  return {
    headers: [
      "Page",
      "External Linking Pages",
      "Referring Domains",
      "Page Authority",
      "Status",
    ],
    rows: pages.map((row) => [
      row.page,
      row.externalLinks,
      row.linkingDomains,
      row.pageAuthority,
      row.httpCode,
    ]),
  };
}

export function buildBacklinksTabFilename(
  tab: BacklinksSearchState["tab"],
  target: string,
) {
  const tabPrefix =
    tab === "backlinks"
      ? "backlinks"
      : tab === "domains"
        ? "referring-domains"
        : "top-pages";
  const normalizedTarget = target
    .toLowerCase()
    .trim()
    .replace(/https?:\/\//g, "")
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

  return `backlinks-${tabPrefix}${normalizedTarget ? `-${normalizedTarget}` : ""}`;
}
