import { Link } from "@tanstack/react-router";
import {
  ArrowSquareOutIcon,
  ShieldWarningIcon,
  WrenchIcon,
} from "@phosphor-icons/react";
import { Spinner } from "@/client/components/optic";
import { isEveryAppClientAuthMode } from "@/lib/auth-mode";
import { SamGate } from "./SamScreens";
import { useT } from "@/client/i18n/I18nProvider";

export function SamSetupGate({
  errorMessage,
  isRefetching,
  onRetry,
}: {
  errorMessage: string | null;
  isRefetching: boolean;
  onRetry: () => void;
}) {
  const t = useT();
  return (
    <SamGate
      icon={WrenchIcon}
      tone="warn"
      title={t("sam.setupTitle")}
      actions={
        <>
          <button
            type="button"
            className="o-btn o-btn-primary"
            disabled={isRefetching}
            onClick={onRetry}
          >
            {isRefetching ? <Spinner size="xs" /> : null}
            {t("sam.confirmKey")}
          </button>
          <a
            className="o-btn o-btn-secondary"
            href="https://openrouter.ai/settings/keys"
            target="_blank"
            rel="noreferrer"
          >
            {t("sam.openKeys")}
            <ArrowSquareOutIcon aria-hidden />
          </a>
        </>
      }
    >
      {isEveryAppClientAuthMode() ? (
        <p>
          {t("sam.everyAppBodyBefore")}{" "}
          <code>pnpm everyapp secret set OPENROUTER_API_KEY</code>
          {t("sam.everyAppBodyAfter")}
        </p>
      ) : (
        <p>
          {t("sam.selfHostBodyBefore")} <code>OPENROUTER_API_KEY</code>
          {t("sam.selfHostBodyAfter")}
        </p>
      )}
      <p className="o-sam-gate-note">
        {t("sam.guideBefore")}{" "}
        <Link to="/help/openrouter-api-key">{t("sam.guideLink")}</Link>
        {t("sam.guideAfter")}
      </p>
      {errorMessage ? (
        <div className="o-notice" role="alert">
          <ShieldWarningIcon aria-hidden />
          <span>{errorMessage}</span>
        </div>
      ) : null}
    </SamGate>
  );
}
