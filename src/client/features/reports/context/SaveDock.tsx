import { Spinner } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * Space under a long form for its save bar. It opens while there are unsaved
 * edits, so the bar is always in reach and never covers a field, and takes no
 * room otherwise. The same dock and bar as the selection dock.
 */
export function SaveDock({
  count,
  pending,
  onSave,
  onDiscard,
}: {
  /** Fields with unsaved edits. */
  count: number;
  pending: boolean;
  onSave: () => void;
  onDiscard: () => void;
}) {
  const t = useT();
  const open = count > 0 || pending;
  return (
    <div className="o-dock" data-selecting={open ? "" : undefined}>
      <div
        className="o-selbar o-lens o-thick o-cast o-cx-savebar"
        data-glass="bar"
        data-off={open ? undefined : ""}
        role="toolbar"
        aria-label={t("context.outline.unsaved")}
        aria-hidden={open ? undefined : true}
      >
        <span className="o-count" aria-live="polite">
          <i className="o-cx-dot" aria-hidden />
          <span>
            {pending ? (
              t("context.saveDock.saving")
            ) : (
              <>
                {t("context.saveDock.unsaved", {
                  count,
                  noun: t(
                    count === 1
                      ? "context.saveDock.changeOne"
                      : "context.saveDock.changeMany",
                  ),
                })}
              </>
            )}
          </span>
        </span>
        <span className="o-bar-sep" aria-hidden />
        <button
          type="button"
          className="o-btn o-btn-quiet"
          disabled={pending}
          tabIndex={open ? undefined : -1}
          onClick={onDiscard}
        >
          {t("context.saveDock.discard")}
        </button>
        <button
          type="button"
          className="o-btn o-btn-primary"
          disabled={pending}
          tabIndex={open ? undefined : -1}
          title={t("context.saveDock.saveTitle")}
          onClick={onSave}
        >
          {pending ? <Spinner size="xs" /> : null}
          {t("context.saveDock.save")}
        </button>
      </div>
    </div>
  );
}
