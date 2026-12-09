/* eslint-disable max-lines -- the issue list and its grouped-by-page view share one scroll state */
import { Fragment, useRef, useState, type KeyboardEvent } from "react";
import {
  WarningIcon,
  CaretDownIcon,
  CheckCircleIcon,
  TreeStructureIcon,
  ArrowClockwiseIcon,
} from "@phosphor-icons/react";
import { fmtInt, SectionMessage, Spinner } from "@/client/components/optic";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/client/components/ui/dropdown-menu";
import {
  displayPath,
  usePagesWithIssues,
  type AuditRef,
  type IssueGroup,
} from "@/client/features/audit/results/issueData";
import { IssueDetail } from "@/client/features/audit/results/IssueDetail";
import { PageDetailSlot } from "@/client/features/audit/results/PageDetail";
import {
  SEVERITIES,
  SEVERITY_META,
  SeverityLabel,
  SeverityTally,
  errorText,
} from "@/client/features/audit/display";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

export const PAGE_PREFIX = "page:";
const LIST_STEP = 100;

/**
 * Issues, two ways. By issue: every problem type, worst first, and what one
 * means, how to fix it, and where it is. By page: the pages with the most
 * serious problems first, and everything wrong with one page.
 */
export function IssuesView({
  auditRef,
  groups,
  issueCount,
  pageCount,
  canonicalHost,
  current,
  onCurrentChange,
}: {
  auditRef: AuditRef;
  groups: IssueGroup[];
  issueCount: number;
  pageCount: number;
  canonicalHost: string;
  /** An issue type, or `page:<url>`. */
  current: string | undefined;
  onCurrentChange: (next: string | undefined) => void;
}) {
  const t = useT();
  const byPage = current?.startsWith(PAGE_PREFIX) ?? false;

  if (groups.length === 0) {
    return (
      <SectionMessage
        icon={CheckCircleIcon}
        title={t("audit.issues.none")}
        divider
      />
    );
  }

  return (
    <div className="o-split">
      <div className="o-split-list">
        <div className="o-list-head">
          {byPage ? (
            <PageCount auditRef={auditRef} issueCount={issueCount} />
          ) : (
            <span className="o-list-count o-tnum">
              {t(
                groups.length === 1
                  ? "audit.issues.typeOne"
                  : "audit.issues.typeMany",
                { count: fmtInt(groups.length) },
              )}
            </span>
          )}
          <GroupByMenu
            value={byPage ? "page" : "issue"}
            onChange={(mode) =>
              onCurrentChange(mode === "page" ? PAGE_PREFIX : undefined)
            }
          />
        </div>
        {byPage ? (
          <PageList
            auditRef={auditRef}
            issueCount={issueCount}
            canonicalHost={canonicalHost}
            currentUrl={current?.slice(PAGE_PREFIX.length) || null}
            onSelect={(url) => onCurrentChange(PAGE_PREFIX + url)}
          />
        ) : (
          <IssueTypeList
            groups={groups}
            currentType={current ?? groups[0].issueType}
            pageCount={pageCount}
            onSelect={(issueType) => onCurrentChange(issueType)}
          />
        )}
      </div>
      <div className="o-split-detail" id="issue-detail">
        {byPage ? (
          <PageDetailSlot
            auditRef={auditRef}
            groups={groups}
            issueCount={issueCount}
            pageCount={pageCount}
            canonicalHost={canonicalHost}
            currentUrl={current?.slice(PAGE_PREFIX.length) || null}
            onShowIssue={(issueType) => onCurrentChange(issueType)}
          />
        ) : (
          <IssueDetail
            key={current ?? groups[0].issueType}
            auditRef={auditRef}
            group={
              groups.find((group) => group.issueType === current) ?? groups[0]
            }
            pageCount={pageCount}
            canonicalHost={canonicalHost}
            onShowPage={(url) => onCurrentChange(PAGE_PREFIX + url)}
          />
        )}
      </div>
    </div>
  );
}

type Grouping = "issue" | "page";
const GROUPINGS: { value: Grouping; labelKey: MessageKey }[] = [
  { value: "issue", labelKey: "audit.issues.groupIssue" },
  { value: "page", labelKey: "audit.issues.groupPage" },
];

/**
 * How the list is grouped: a view option, so a quiet menu in the list's
 * header rather than a second row of tabs under the results tabs.
 */
function GroupByMenu({
  value,
  onChange,
}: {
  value: Grouping;
  onChange: (value: Grouping) => void;
}) {
  const t = useT();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button type="button" className="o-btn o-btn-quiet o-sm o-groupby" />
        }
      >
        <span className="o-groupby-k">{t("audit.issues.groupBy")}</span>
        {(() => {
          const current = GROUPINGS.find((option) => option.value === value);
          return current ? t(current.labelKey) : null;
        })()}
        <CaretDownIcon aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="o-area-audit-pop o-groupby-menu"
      >
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next: Grouping) => onChange(next)}
        >
          {GROUPINGS.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {t(option.labelKey)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** "6 pages with issues", once the issues are grouped by page. */
function PageCount({
  auditRef,
  issueCount,
}: {
  auditRef: AuditRef;
  issueCount: number;
}) {
  const t = useT();
  const { pages } = usePagesWithIssues(auditRef, issueCount);
  if (!pages)
    return <span className="o-list-count">{t("audit.issues.pages")}</span>;
  return (
    <span className="o-list-count o-tnum">
      {t(
        pages.length === 1 ? "audit.issues.pageOne" : "audit.issues.pageMany",
        { count: fmtInt(pages.length) },
      )}
    </span>
  );
}

/** Up and down move through a list of row buttons, and open the row. */
function useRowKeys() {
  const ref = useRef<HTMLDivElement>(null);
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1, j: 1, k: -1 }[event.key];
    if (!step || !ref.current) return;
    const rows = [
      ...ref.current.querySelectorAll<HTMLButtonElement>("button.o-irow"),
    ];
    const index = rows.findIndex((row) => row === document.activeElement);
    const next = rows[Math.max(0, Math.min(rows.length - 1, index + step))];
    if (!next) return;
    event.preventDefault();
    next.focus();
    next.click();
  };
  return { ref, onKeyDown };
}

/** On one column, the detail sits under the list: bring it into view. */
function revealDetail() {
  const detail = document.getElementById("issue-detail");
  if (!detail) return;
  if (detail.offsetTop > (detail.parentElement?.offsetTop ?? 0) + 4) {
    detail.scrollIntoView({ block: "start", behavior: "smooth" });
  }
}

function IssueTypeList({
  groups,
  currentType,
  pageCount,
  onSelect,
}: {
  groups: IssueGroup[];
  currentType: string;
  pageCount: number;
  onSelect: (issueType: string) => void;
}) {
  const t = useT();
  const keys = useRowKeys();
  const sections = SEVERITIES.map((severity) => ({
    severity,
    groups: groups.filter((group) => group.severity === severity),
  })).filter((section) => section.groups.length > 0);

  return (
    <div
      ref={keys.ref}
      className="o-ilist"
      role="list"
      aria-label={t("audit.issues.listAria")}
      onKeyDown={keys.onKeyDown}
    >
      {sections.map((section) => (
        <Fragment key={section.severity}>
          <h3 className="o-isec">
            <SeverityLabel severity={section.severity}>
              {t(SEVERITY_META[section.severity].pluralKey)}
            </SeverityLabel>
            <span className="o-isec-n o-tnum">
              {t(
                section.groups.length === 1
                  ? "audit.issues.countOne"
                  : "audit.issues.countMany",
                { count: fmtInt(section.groups.length) },
              )}
            </span>
          </h3>
          {section.groups.map((group) => {
            const on = group.issueType === currentType;
            return (
              <button
                key={group.issueType}
                type="button"
                role="listitem"
                className="o-irow"
                aria-current={on ? "true" : undefined}
                onClick={() => {
                  onSelect(group.issueType);
                  revealDetail();
                }}
              >
                <i className="o-row-lens" aria-hidden />
                <span className="o-irow-t">{group.title}</span>
                <span
                  className="o-irow-n o-tnum"
                  title={t("audit.issues.rowTitle", {
                    count: fmtInt(group.count),
                    total: fmtInt(pageCount),
                  })}
                >
                  {fmtInt(group.count)}
                  <span className="o-sr"> {t("audit.issues.pagesSr")}</span>
                </span>
              </button>
            );
          })}
        </Fragment>
      ))}
    </div>
  );
}

function PageList({
  auditRef,
  issueCount,
  canonicalHost,
  currentUrl,
  onSelect,
}: {
  auditRef: AuditRef;
  issueCount: number;
  canonicalHost: string;
  currentUrl: string | null;
  onSelect: (url: string) => void;
}) {
  const t = useT();
  const keys = useRowKeys();
  const { query, pages, tooMany } = usePagesWithIssues(auditRef, issueCount);
  const [shown, setShown] = useState(LIST_STEP);

  if (tooMany) {
    return (
      <SectionMessage
        icon={TreeStructureIcon}
        title={t("audit.issues.tooManyTitle")}
        compact
      >
        {t("audit.issues.tooManyBody", { count: fmtInt(issueCount) })}
      </SectionMessage>
    );
  }
  if (query.isError) {
    return (
      <SectionMessage
        icon={WarningIcon}
        tone="bad"
        title={t("audit.issues.groupError")}
        compact
        actions={
          <button
            type="button"
            className="o-btn o-btn-secondary o-sm"
            onClick={() => void query.refetch()}
          >
            <ArrowClockwiseIcon aria-hidden />
            {t("common.retry")}
          </button>
        }
      >
        {errorText(query.error, t("common.error"))}
      </SectionMessage>
    );
  }
  if (!pages) {
    return (
      <div className="o-load-line" role="status">
        <Spinner />
        <span>{t("audit.issues.grouping", { count: fmtInt(issueCount) })}</span>
      </div>
    );
  }

  const active = currentUrl ?? pages[0]?.url;
  return (
    <div
      ref={keys.ref}
      className="o-ilist"
      role="list"
      aria-label={t("audit.issues.pagesAria")}
      onKeyDown={keys.onKeyDown}
    >
      {pages.slice(0, shown).map((page) => (
        <button
          key={page.url}
          type="button"
          role="listitem"
          className="o-irow"
          aria-current={page.url === active ? "true" : undefined}
          title={page.url}
          onClick={() => {
            onSelect(page.url);
            revealDetail();
          }}
        >
          <i className="o-row-lens" aria-hidden />
          <span className="o-irow-t o-irow-path">
            {displayPath(page.url, canonicalHost)}
          </span>
          <SeverityTally counts={page.counts} />
        </button>
      ))}
      {pages.length > shown ? (
        <div className="o-list-more">
          <button
            type="button"
            className="o-btn o-btn-quiet o-sm"
            onClick={() => setShown((count) => count + LIST_STEP)}
          >
            {t("audit.issues.showMore", {
              shown: fmtInt(Math.min(LIST_STEP, pages.length - shown)),
              remaining: fmtInt(pages.length - shown),
            })}
          </button>
        </div>
      ) : null}
    </div>
  );
}
