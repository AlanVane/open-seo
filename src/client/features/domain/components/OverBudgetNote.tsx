import { WarningIcon } from "@phosphor-icons/react";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * Saved or linked filters that this scope can't send: the table shows
 * everything instead, and says why.
 */
export function OverBudgetNote({
  conditions,
  maxConditions,
}: {
  conditions: number;
  maxConditions: number;
}) {
  const t = useT();
  return (
    <p className="o-notice o-dom-budget-note" role="status">
      <WarningIcon aria-hidden />
      <span>
        {t("domain.overBudget.note", {
          conditions,
          max: maxConditions,
        })}
      </span>
    </p>
  );
}
