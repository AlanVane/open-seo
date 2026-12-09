import { WarningIcon } from "@phosphor-icons/react";
import { ConfirmAction, fmtInt } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

/** Confirms deleting the selected keywords; a failure shows inside it. */
export function DeleteSavedKeywordsModal({
  selectedCount,
  isPending,
  error,
  onClose,
  onConfirm,
}: {
  selectedCount: number;
  isPending: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useT();
  const noun = t(
    selectedCount === 1 ? "saved.keywordOne" : "saved.keywordMany",
  );
  return (
    <ConfirmAction
      title={t("saved.deleteTitle", {
        count: fmtInt(selectedCount),
        noun,
      })}
      confirmLabel={t("saved.deleteConfirm", {
        count: fmtInt(selectedCount),
        noun,
      })}
      pending={isPending}
      onClose={onClose}
      onConfirm={onConfirm}
      extra={
        error ? (
          <div className="o-error-strip" role="alert">
            <WarningIcon aria-hidden />
            <span>{error}</span>
          </div>
        ) : null
      }
    >
      {t(selectedCount === 1 ? "saved.deleteBodyOne" : "saved.deleteBodyMany")}
    </ConfirmAction>
  );
}
