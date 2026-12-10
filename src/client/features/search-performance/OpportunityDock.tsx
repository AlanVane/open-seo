import { CopyIcon, FloppyDiskIcon } from "@phosphor-icons/react";
import { SelectionDock, Spinner } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import { copyQueries, useSaveQueriesAsKeywords } from "./actions";
import type { OpportunityRow } from "./SearchPerformanceColumns";
import { TrackRankingsMenu } from "./TrackRankingsMenu";

/** What to do with the opportunities you picked: copy, save, or track them. */
export function OpportunityDock({
  projectId,
  opportunities,
  picked,
  onPickedChange,
}: {
  projectId: string;
  opportunities: OpportunityRow[];
  picked: Set<string>;
  onPickedChange: (next: Set<string>) => void;
}) {
  const t = useT();
  const queries = [...picked];
  const clear = () => onPickedChange(new Set());
  const save = useSaveQueriesAsKeywords(projectId, clear);
  return (
    <SelectionDock
      count={picked.size}
      total={opportunities.length}
      noun={{
        one: t("sp.selectedQuery"),
        many: t("sp.selectedQueries"),
      }}
      onSelectAll={() =>
        onPickedChange(new Set(opportunities.map((row) => row.query)))
      }
      onClear={clear}
    >
      <button
        type="button"
        className="o-btn o-btn-quiet"
        onClick={() => void copyQueries(queries)}
      >
        <CopyIcon aria-hidden />
        <span className="o-t">{t("common.copy")}</span>
      </button>
      <button
        type="button"
        className="o-btn o-btn-quiet"
        disabled={save.isPending}
        onClick={() => save.mutate(queries)}
      >
        {save.isPending ? (
          <Spinner size="xs" />
        ) : (
          <FloppyDiskIcon aria-hidden />
        )}
        <span className="o-t">{t("sp.saveAsKeywords")}</span>
      </button>
      <TrackRankingsMenu
        projectId={projectId}
        queries={queries}
        onAdded={clear}
      />
    </SelectionDock>
  );
}
