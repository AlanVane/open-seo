import { Link } from "@tanstack/react-router";
import { SparkleIcon } from "@phosphor-icons/react";
import { SamGate } from "./SamScreens";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * Shown on the chat route until the user opts into Sam. Sam is the OpenSEO
 * MCP plus skills wrapped in an in-app chat; the agents people already use
 * run that same toolset with a more mature harness, so the primary action
 * points there and Sam is the explicit fallback.
 */
export function SamBetaGate({ onContinue }: { onContinue: () => void }) {
  const t = useT();
  return (
    <SamGate
      icon={SparkleIcon}
      title={t("sam.betaTitle")}
      actions={
        <>
          <Link className="o-btn o-btn-primary" to="/ai">
            {t("sam.setupAgent")}
          </Link>
          <button
            type="button"
            className="o-btn o-btn-quiet"
            onClick={onContinue}
          >
            {t("sam.useAnyway")}
          </button>
        </>
      }
    >
      <p>{t("sam.betaBody")}</p>
      <p>{t("sam.betaBody2")}</p>
    </SamGate>
  );
}
