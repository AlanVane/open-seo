import { ArrowClockwiseIcon } from "@phosphor-icons/react";
import { Spinner } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import { GetCreditsButton } from "./InsufficientCreditsError";

// A top-up can happen in another tab. Keep an explicit way back without
// automatically spending credits when the balance or the active tab changes.
export function PaidSearchActions({
  outOfCredits,
  onRetry,
  retrying,
  label,
}: {
  outOfCredits: boolean;
  onRetry?: () => void;
  retrying?: boolean;
  label?: string;
}) {
  const t = useT();
  const actionLabel = label ?? t("sharedExtra.tryAgain");
  return (
    <>
      {outOfCredits ? <GetCreditsButton /> : null}
      {onRetry ? (
        <button
          type="button"
          className="o-btn o-btn-secondary o-sm"
          onClick={onRetry}
          disabled={retrying}
        >
          {retrying ? (
            <Spinner size="xs" />
          ) : (
            <ArrowClockwiseIcon aria-hidden />
          )}
          {actionLabel}
        </button>
      ) : null}
    </>
  );
}
