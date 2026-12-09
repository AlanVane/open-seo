import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
  DataGrid,
  fmtInt,
  type GridColumn,
  type GridSort,
  Favicon,
} from "@/client/components/optic";
import type { ReferringDomainRow } from "../backlinksPageTypes";
import { Authority, Count, SeenDate, SpamScore } from "./cells";
import { OpenLink } from "./shared";
import { useT } from "@/client/i18n/I18nProvider";
import { DEFAULT_BACKLINKS_SPAM_THRESHOLD } from "@/types/schemas/backlinks";

function siteUrl(domain: string) {
  return /^https?:\/\//.test(domain) ? domain : `https://${domain}`;
}

/** Referring domains: every site that links here, one row each. */
export function DomainsTable({
  rows,
  sort,
  onSort,
  onLookUp,
}: {
  rows: ReferringDomainRow[];
  sort: GridSort;
  onSort: (field: string) => void;
  onLookUp: (domain: string) => void;
}) {
  const t = useT();
  const columns: GridColumn<ReferringDomainRow>[] = [
    {
      id: "domain",
      header: t("bl.domain"),
      width: "minmax(140px, 2fr)",
      sortable: true,
      cell: (row) =>
        row.domain ? (
          <span className="bl-src">
            <Favicon domain={row.domain} />
            <span className="bl-src-text" title={row.domain}>
              <b>{row.domain}</b>
            </span>
          </span>
        ) : (
          <span className="o-nil">–</span>
        ),
    },
    {
      id: "backlinks",
      header: t("bl.backlinks"),
      width: "108px",
      align: "end",
      sortable: true,
      cell: (row) => <Count value={row.backlinks} />,
    },
    {
      id: "referringPages",
      header: t("bl.linkingPages"),
      width: "124px",
      align: "end",
      sortable: true,
      hideBelow: 820,
      cell: (row) => <Count value={row.referringPages} />,
    },
    {
      id: "rank",
      header: t("bl.domainAuthority"),
      help: t("bl.help.domainAuthority"),
      width: "136px",
      align: "end",
      sortable: true,
      hideBelow: 480,
      cell: (row) => (
        <Authority value={row.rank} label={t("bl.domainAuthority")} />
      ),
    },
    {
      id: "spamScore",
      header: t("bl.spam"),
      help: t("bl.help.domainSpam", {
        threshold: DEFAULT_BACKLINKS_SPAM_THRESHOLD,
      }),
      width: "72px",
      align: "end",
      sortable: true,
      hideBelow: 520,
      cell: (row) => <SpamScore value={row.spamScore} />,
    },
    {
      id: "firstSeen",
      header: t("bl.firstSeen"),
      help: t("bl.help.domainFirstSeen"),
      width: "104px",
      align: "end",
      sortable: true,
      hideBelow: 640,
      cell: (row) => <SeenDate value={row.firstSeen} />,
    },
    {
      id: "brokenBacklinks",
      header: t("bl.brokenLinks"),
      help: t("bl.help.domainBrokenLinks"),
      width: "116px",
      align: "end",
      sortable: true,
      hideBelow: 960,
      cell: (row) => (
        <Count
          value={row.brokenBacklinks}
          title={
            row.brokenPages
              ? t("bl.brokenLinksTo", {
                  links: fmtInt(row.brokenBacklinks),
                  pages: fmtInt(row.brokenPages),
                  noun: t(
                    row.brokenPages === 1
                      ? "bl.noun.page.one"
                      : "bl.noun.page.many",
                  ),
                })
              : undefined
          }
        />
      ),
    },
  ];

  return (
    <DataGrid
      actionsWidth="72px"
      label={t("bl.referringDomains")}
      columns={columns}
      rows={rows}
      getRowId={(row) => row.domain ?? ""}
      sort={sort}
      onSort={onSort}
      rowActions={(row) =>
        row.domain ? (
          <>
            <button
              type="button"
              className="o-btn o-btn-quiet o-sm o-icon-btn"
              aria-label={t("bl.lookUpSiteLinks", { domain: row.domain })}
              title={t("bl.lookUpSiteTitle")}
              tabIndex={-1}
              onClick={() => onLookUp(row.domain ?? "")}
            >
              <MagnifyingGlassIcon aria-hidden />
            </button>
            <OpenLink
              url={siteUrl(row.domain)}
              label={t("bl.openDomain", { domain: row.domain })}
            />
          </>
        ) : null
      }
    />
  );
}
