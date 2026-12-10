import { useRef, useState, type ReactNode } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { LinkIcon } from "@phosphor-icons/react";
import { cssVars, Pager, Panel, Seg } from "@/client/components/optic";
import { getAiVisibilitySources } from "@/serverFunctions/ai-visibility";
import {
  AI_ENGINE_LABELS,
  type AiEngine,
  type AiTrackerState,
} from "@/shared/ai-visibility";
import { SourceRow, Th } from "./CitationRow";
import { EngineFilter } from "./EngineFilter";
import { EngineMark, useWidth } from "./marks";
import { AiQueryError, aiVisibilityKey } from "./shared";
import { useT } from "@/client/i18n/I18nProvider";

const PAGE = 25;

type Ownership = "all" | "own" | "competitor" | "other";

/** The Citations view: the pages and sites AI answers cite, most cited first. */
export function CitationsView({
  projectId,
  state,
  runId,
  collecting,
  views,
}: {
  projectId: string;
  state: AiTrackerState;
  runId: string | undefined;
  collecting: boolean;
  views: ReactNode;
}) {
  const t = useT();
  const [groupBy, setGroupBy] = useState<"url" | "domain">("url");
  const [ownership, setOwnership] = useState<Ownership>("all");
  const [selected, setSelected] = useState<AiEngine[] | null>(null);
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string | null>(null);
  const engines = selected ?? state.engines;
  // Narrow panels drop the per-model counts, then the owner and prompts.
  const boxRef = useRef<HTMLDivElement>(null);
  const width = useWidth(boxRef);
  const columns = {
    models: width >= 880 ? state.engines : [],
    owner: width >= 600,
    prompts: width >= 500,
  };
  const cursor = page > 1 ? String((page - 1) * PAGE) : undefined;
  const query = useQuery({
    queryKey: [
      ...aiVisibilityKey(projectId),
      "sources",
      runId,
      groupBy,
      ownership,
      engines,
      cursor,
    ],
    queryFn: () =>
      getAiVisibilitySources({
        data: {
          projectId,
          runId,
          groupBy,
          branded: "all",
          ownership,
          engines,
          cursor,
        },
      }),
    enabled: Boolean(runId),
    // A new page or filter keeps the table in place until it arrives.
    placeholderData: keepPreviousData,
  });
  const reset = () => {
    setPage(1);
    setExpanded(null);
  };
  const data = query.data;
  const pageCount = data ? Math.ceil(data.totalCount / PAGE) : 1;
  const tracks = [
    "28px",
    "minmax(0, 1fr)",
    columns.owner ? "112px" : null,
    "80px",
    columns.prompts ? "76px" : null,
    ...columns.models.map(() => "48px"),
  ]
    .filter(Boolean)
    .join(" ");

  let body: ReactNode;
  if (!runId) {
    body = (
      <div className="o-msg o-msg-divider">
        <span className="o-ic">
          <LinkIcon aria-hidden />
        </span>
        <h3>{t("aiVis.noCitationsYet")}</h3>
        <p>{t("aiVis.runPromptsCitations")}</p>
      </div>
    );
  } else if (query.isError && !data) {
    body = (
      <div className="av-strip">
        <AiQueryError
          error={query.error}
          retry={() => void query.refetch()}
          retrying={query.isFetching}
        />
      </div>
    );
  } else if (!data) {
    body = (
      <div
        className="o-tbl o-skeleton"
        aria-hidden
        style={cssVars({ "--cols": tracks })}
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="o-row av-srow">
            <span className="o-cell" />
            <span className="o-cell">
              <span
                className="o-ghost"
                style={{ width: `${68 - index * 5}%` }}
              />
            </span>
          </div>
        ))}
      </div>
    );
  } else if (!data.rows.length) {
    body = (
      <div className="o-msg o-msg-divider o-compact">
        <h3>
          {collecting ? t("aiVis.collecting") : t("aiVis.noCitationsMatch")}
        </h3>
        <p>
          {collecting
            ? t("aiVis.citedPagesAppear")
            : t("aiVis.tryAnotherOwner")}
        </p>
      </div>
    );
  } else {
    body = (
      <div
        className="o-tbl av-stbl"
        role="table"
        aria-label={t(
          groupBy === "domain"
            ? "aiVis.citedSitesAria"
            : "aiVis.citedPagesAria",
        )}
        aria-busy={query.isFetching}
        style={cssVars({ "--cols": tracks })}
      >
        <div className="o-thead" role="row">
          <span role="columnheader">
            <span className="o-sr">{t("aiVis.expand")}</span>
          </span>
          <Th>{t(groupBy === "domain" ? "aiVis.site" : "aiVis.citedPage")}</Th>
          {columns.owner ? <Th>{t("aiVis.owner")}</Th> : null}
          <Th end>{t("aiVis.answers")}</Th>
          {columns.prompts ? <Th end>{t("aiVis.prompts")}</Th> : null}
          {columns.models.map((engine) => (
            <Th
              key={engine}
              end
              help={t("aiVis.answersFrom", {
                engine: AI_ENGINE_LABELS[engine],
              })}
            >
              <EngineMark engine={engine} />
              <span className="o-sr">{AI_ENGINE_LABELS[engine]}</span>
            </Th>
          ))}
        </div>
        <div className="o-tbody" role="rowgroup">
          {data.rows.map((row) => (
            <SourceRow
              key={row.key}
              projectId={projectId}
              row={row}
              prompts={state.prompts.filter((prompt) =>
                row.promptIds.includes(prompt.id),
              )}
              engines={columns.models}
              owner={columns.owner}
              promptCount={columns.prompts}
              selectedEngines={engines}
              expanded={expanded === row.key}
              onToggle={() =>
                setExpanded(expanded === row.key ? null : row.key)
              }
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <Panel className="o-results av-view" labelledBy="av-view-title">
      <header className="o-res-head">
        <h2 className="o-sr" id="av-view-title">
          {t("aiVis.tab.citations")}
        </h2>
        {views}
      </header>
      {runId ? (
        <div className="av-toolbar">
          <Seg
            label={t("aiVis.groupCitations")}
            value={groupBy}
            onChange={(value) => {
              setGroupBy(value);
              reset();
            }}
            options={[
              { value: "url", label: t("aiVis.pages") },
              { value: "domain", label: t("aiVis.sites") },
            ]}
          />
          <Seg
            label={t("aiVis.owner")}
            value={ownership}
            onChange={(value) => {
              setOwnership(value);
              reset();
            }}
            options={[
              { value: "all", label: t("aiVis.allOwners") },
              { value: "own", label: t("aiVis.yours") },
              { value: "competitor", label: t("aiVis.competitors") },
              { value: "other", label: t("aiVis.thirdParty") },
            ]}
          />
          {state.engines.length > 1 ? (
            <EngineFilter
              label={t("aiVis.filterModels")}
              engines={state.engines}
              value={engines}
              onChange={(next) => {
                setSelected(next);
                reset();
              }}
            />
          ) : null}
        </div>
      ) : null}
      {query.isError && data ? (
        <div className="av-strip">
          <AiQueryError
            error={query.error}
            retry={() => void query.refetch()}
            retrying={query.isFetching}
          />
        </div>
      ) : null}
      <div ref={boxRef}>{body}</div>
      {data && data.totalCount > 0 ? (
        <footer className="o-res-foot">
          <span>
            {t("aiVis.footRange", {
              from: (page - 1) * PAGE + 1,
              to: Math.min(page * PAGE, data.totalCount),
              total: data.totalCount,
              noun: t(groupBy === "domain" ? "aiVis.sites" : "aiVis.pages"),
            })}
          </span>
          <Pager
            page={page}
            pageCount={pageCount}
            onPage={(next) => {
              setPage(next);
              setExpanded(null);
            }}
          />
        </footer>
      ) : null}
    </Panel>
  );
}
