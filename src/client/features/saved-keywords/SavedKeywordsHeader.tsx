import { useState } from "react";
import { ArrowClockwiseIcon, UploadSimpleIcon } from "@phosphor-icons/react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/client/components/ui/dialog";
import { fmtInt, Spinner } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * The page's own actions: bring in a list, or refresh every keyword's numbers
 * (paid, so it asks first).
 */
export function SavedKeywordsHeadActions({
  total,
  refreshing,
  onImport,
  onRefreshMetrics,
}: {
  /** Every saved keyword in the project; null while it loads. */
  total: number | null;
  refreshing: boolean;
  onImport: () => void;
  onRefreshMetrics: () => void;
}) {
  const t = useT();
  const [confirming, setConfirming] = useState(false);
  return (
    <>
      <button
        type="button"
        className="o-btn o-btn-quiet o-sm"
        onClick={onImport}
      >
        <UploadSimpleIcon aria-hidden />
        {t("saved.importAction")}
      </button>
      <button
        type="button"
        className="o-btn o-btn-quiet o-sm"
        title={
          refreshing ? t("saved.updatingStats") : t("saved.updateStatsTitle")
        }
        // Busy, not disabled: the spinner stays at full strength.
        aria-busy={refreshing}
        disabled={total === null}
        onClick={() => {
          if (!refreshing) setConfirming(true);
        }}
      >
        {refreshing ? (
          <Spinner size="xs" />
        ) : (
          <ArrowClockwiseIcon aria-hidden />
        )}
        {t("saved.updateStats")}
      </button>
      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent
          className="o-area-saved-keywords o-sk-dialog gap-0 p-0 sm:max-w-md"
          showCloseButton={false}
        >
          <div className="o-sk-dialog-head">
            <DialogTitle className="o-sk-dialog-title">
              {t("saved.updateTitle", {
                count: fmtInt(total ?? 0),
                noun: t(total === 1 ? "saved.keywordOne" : "saved.keywordMany"),
              })}
            </DialogTitle>
            <DialogDescription className="o-dialog-body">
              {t("saved.updateBody")}
            </DialogDescription>
          </div>
          <div className="o-dialog-actions o-sk-dialog-foot">
            <button
              type="button"
              className="o-btn o-btn-quiet"
              onClick={() => setConfirming(false)}
            >
              {t("common.cancel")}
            </button>
            <button
              type="button"
              className="o-btn o-btn-primary"
              onClick={() => {
                setConfirming(false);
                onRefreshMetrics();
              }}
            >
              {t("saved.updateStats")}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
