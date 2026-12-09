import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  WarningIcon,
  CaretRightIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import {
  ConfirmAction,
  PageFrame,
  PageHead,
  SectionMessage,
  Spinner,
} from "@/client/components/optic";
import {
  deleteLocalTracker,
  listLocalTrackers,
} from "@/serverFunctions/local-seo";
import { localAreaLabel } from "@/shared/local-seo";
import { LOCAL_AREAS, localAreaOf } from "./localAreas";
import { GridGlyph, rankBand } from "./LocalParts";
import { useDistanceUnit } from "./useDistanceUnit";
import { useT } from "@/client/i18n/I18nProvider";

type Tracker = Awaited<ReturnType<typeof listLocalTrackers>>[number];

/** The tracked businesses, or how to start when there are none. */
export function LocalTrackerList({
  projectId,
  onAdd,
}: {
  projectId: string;
  onAdd: () => void;
}) {
  const t = useT();
  const query = useQuery({
    queryKey: ["localSeo", projectId, "trackers"],
    queryFn: () => listLocalTrackers({ data: { projectId } }),
  });
  const [deleteTarget, setDeleteTarget] = useState<Tracker | null>(null);
  const firstVisit = query.isSuccess && query.data.length === 0;

  return (
    <PageFrame
      head={
        <PageHead
          title={t("ls.title")}
          description={t("ls.description")}
          actions={
            firstVisit ? null : (
              <button
                type="button"
                className="o-btn o-btn-primary"
                onClick={onAdd}
              >
                <PlusIcon aria-hidden />
                {t("ls.addBusiness")}
              </button>
            )
          }
        />
      }
    >
      {firstVisit ? (
        <StartPanel onAdd={onAdd} />
      ) : (
        <section
          className="o-panel o-thick o-cast"
          aria-labelledby="ls-list-title"
        >
          <header className="o-res-head">
            <h2 className="o-panel-title" id="ls-list-title">
              {t("ls.trackedBusinesses")}
              {query.data ? (
                <span className="o-count">{query.data.length}</span>
              ) : null}
            </h2>
          </header>
          {query.isPending ? (
            <ListGhost />
          ) : query.isError ? (
            <SectionMessage
              icon={WarningIcon}
              tone="bad"
              title={t("ls.loadError")}
              divider
              actions={
                <button
                  type="button"
                  className="o-btn o-btn-secondary o-sm"
                  disabled={query.isFetching}
                  onClick={() => void query.refetch()}
                >
                  {query.isFetching ? <Spinner size="xs" /> : null}
                  {t("common.retry")}
                </button>
              }
            >
              {getStandardErrorMessage(query.error, t("common.error"))}
            </SectionMessage>
          ) : (
            <ul className="o-ls-list">
              {query.data.map((tracker) => (
                <TrackerRow
                  key={tracker.id}
                  projectId={projectId}
                  tracker={tracker}
                  onDelete={() => setDeleteTarget(tracker)}
                />
              ))}
            </ul>
          )}
        </section>
      )}
      {deleteTarget ? (
        <DeleteDialog
          projectId={projectId}
          tracker={deleteTarget}
          onClose={() => setDeleteTarget(null)}
        />
      ) : null}
    </PageFrame>
  );
}

function TrackerRow({
  projectId,
  tracker,
  onDelete,
}: {
  projectId: string;
  tracker: Tracker;
  onDelete: () => void;
}) {
  const t = useT();
  const unit = useDistanceUnit();
  const area = localAreaOf(tracker);
  return (
    <li className="o-ls-biz">
      <Link
        to="/p/$projectId/local-seo/$trackerId"
        params={{ projectId, trackerId: tracker.id }}
        search={{}}
        className="o-ls-biz-link"
        aria-label={t("ls.openAria", { name: tracker.title })}
      >
        <span className="o-ls-biz-art">
          <GridGlyph size={tracker.gridSize} />
        </span>
        <span className="o-ls-biz-main">
          <b title={tracker.title}>{tracker.title}</b>
          <small>{tracker.address ?? t("ls.noAddress")}</small>
        </span>
        <span className="o-ls-biz-area">
          {area ? <b>{t(LOCAL_AREAS[area].nameKey)}</b> : null}
          <small>{localAreaLabel(tracker, unit)}</small>
        </span>
        {/* Room for the delete button, which can't sit inside the link. */}
        <span aria-hidden />
        <CaretRightIcon className="o-ls-chev" aria-hidden />
      </Link>
      <button
        type="button"
        className="o-btn o-btn-quiet o-sm o-icon-btn o-ls-biz-del"
        aria-label={t("ls.deleteAria", { name: tracker.title })}
        title={t("ls.deleteBusiness")}
        onClick={onDelete}
      >
        <TrashIcon aria-hidden />
      </button>
    </li>
  );
}

function ListGhost() {
  const t = useT();
  return (
    <ul className="o-ls-list" aria-busy aria-label={t("ls.loadingBusinesses")}>
      {[180, 240, 150].map((width) => (
        <li key={width} className="o-ls-biz o-ls-biz-ghost">
          <span className="o-ls-biz-link">
            <span className="o-ls-biz-art">
              <span className="o-ghost" style={{ width: 20, height: 20 }} />
            </span>
            <span className="o-ls-biz-main">
              <span className="o-ghost" style={{ width, height: 10 }} />
              <span
                className="o-ghost"
                style={{ width: width + 60, height: 8, marginTop: 8 }}
              />
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

// A made-up check, drawn the way the real map draws ranks.
const SAMPLE_RANKS = [
  9,
  6,
  5,
  7,
  12,
  6,
  3,
  2,
  4,
  8,
  4,
  2,
  1,
  2,
  6,
  7,
  3,
  2,
  3,
  9,
  14,
  8,
  6,
  11,
  null,
];

function StartPanel({ onAdd }: { onAdd: () => void }) {
  const t = useT();
  return (
    <section
      className="o-panel o-thick o-cast o-ls-start"
      aria-labelledby="ls-start-title"
    >
      <div className="o-ls-start-art" aria-hidden>
        <div className="o-ls-sample">
          {SAMPLE_RANKS.map((rank, index) => (
            <i key={index} data-band={rankBand(rank)}>
              {rank ?? "–"}
            </i>
          ))}
        </div>
      </div>
      <div className="o-ls-start-head">
        <h2 id="ls-start-title">{t("ls.startTitle")}</h2>
        <button type="button" className="o-btn o-btn-primary" onClick={onAdd}>
          <PlusIcon aria-hidden />
          {t("ls.addBusiness")}
        </button>
      </div>
      <ol className="o-ls-steps">
        <li>
          <b>{t("ls.step1Title")}</b>
          <small>{t("ls.step1Body")}</small>
        </li>
        <li>
          <b>{t("ls.step2Title")}</b>
          <small>{t("ls.step2Body")}</small>
        </li>
        <li>
          <b>{t("ls.step3Title")}</b>
          <small>{t("ls.step3Body")}</small>
        </li>
      </ol>
    </section>
  );
}

function DeleteDialog({
  projectId,
  tracker,
  onClose,
}: {
  projectId: string;
  tracker: Tracker;
  onClose: () => void;
}) {
  const t = useT();
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: () =>
      deleteLocalTracker({ data: { projectId, trackerId: tracker.id } }),
    onSuccess: async ({ deleted }) => {
      if (!deleted) {
        toast.error(t("ls.deleteWait"));
        return;
      }
      // Drop the detail entry too, or a later visit to that URL renders the
      // deleted business from cache before the refetch fails.
      queryClient.removeQueries({
        queryKey: ["localSeo", projectId, "tracker", tracker.id],
      });
      await queryClient.invalidateQueries({
        queryKey: ["localSeo", projectId, "trackers"],
      });
      onClose();
      toast.success(t("ls.deleted"));
    },
  });
  return (
    <ConfirmAction
      title={t("ls.deleteTitle", { name: tracker.title })}
      confirmLabel={t("ls.deleteBusiness")}
      pending={remove.isPending}
      onClose={onClose}
      onConfirm={() => remove.mutate()}
    >
      {t("ls.deleteBody")}
    </ConfirmAction>
  );
}
