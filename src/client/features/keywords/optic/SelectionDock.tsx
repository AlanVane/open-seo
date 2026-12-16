import { BookmarkSimpleIcon, CopyIcon } from "@phosphor-icons/react";
import type { KeywordResearchControllerState } from "@/client/features/keywords/page/types";
import {
  copyLines,
  ExportMenu,
  fmtInt,
  SelectionDock as Dock,
} from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

/** The selection bar for keyword ideas: save, export or copy what's selected. */
export function SelectionDock({
  controller,
}: {
  controller: KeywordResearchControllerState;
}) {
  const t = useT();
  const selected = controller.selectedKeywordRows;
  const count = selected.length;
  return (
    <Dock
      count={count}
      total={controller.filteredRows.length}
      noun={{
        one: t("keywords.selection.countOne"),
        many: t("keywords.selection.countMany"),
      }}
      onSelectAll={() =>
        controller.setSelectedRows(
          new Set(controller.filteredRows.map((row) => row.keyword)),
        )
      }
      onClear={() => controller.setSelectedRows(new Set())}
    >
      <button
        type="button"
        className="o-btn o-btn-quiet"
        onClick={controller.handleSaveKeywords}
      >
        <BookmarkSimpleIcon aria-hidden />
        <span className="o-t">{t("keywords.selection.save")}</span>
      </button>
      <ExportMenu
        trigger="dock"
        label={t("keywords.selection.export", {
          count: fmtInt(count),
          noun:
            count === 1
              ? t("keywords.selection.one")
              : t("keywords.selection.many"),
        })}
        onExport={controller.exportSelection}
      />
      <button
        type="button"
        className="o-btn o-btn-quiet"
        onClick={() => void copyLines(selected.map((row) => row.keyword))}
      >
        <CopyIcon aria-hidden />
        <span className="o-t">{t("keywords.selection.copy")}</span>
      </button>
    </Dock>
  );
}
