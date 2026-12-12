import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { KeyIcon } from "@phosphor-icons/react";
import { Btn, btnClass, Panel } from "@/client/components/optic";
import { QueryError } from "@/client/components/QueryState";
import { useSamAccess } from "@/client/features/sam/useSamAccess";
import { useT } from "@/client/i18n/I18nProvider";
import { GateFrame } from "@/client/features/projects/GateFrame";

/**
 * AI visibility setup researches the brand and suggests prompts through
 * OpenRouter, so a self-hosted install without a key would only fail after
 * the user starts research. Ask for the key first (hosted always has one).
 */
export function OpenRouterKeyGate({
  projectId,
  children,
}: {
  projectId: string;
  children: ReactNode;
}) {
  const t = useT();
  const access = useSamAccess(projectId);
  if (access.status === "ready") return children;
  if (access.status === "checking") return null;
  if (access.status === "error")
    return (
      <QueryError
        error={access.error}
        fallback={t("aiVis.openRouterCheck")}
        onRetry={access.onRetry}
        isRetrying={access.isRetrying}
      />
    );
  return (
    <GateFrame>
      <Panel labelledBy="openrouter-key-title">
        <div className="o-msg o-msg-page">
          <span className="o-ic o-warn">
            <KeyIcon aria-hidden />
          </span>
          <h3 id="openrouter-key-title">{t("aiVis.openRouterTitle")}</h3>
          <p>{t("aiVis.openRouterBody")}</p>
          <p>
            {t("aiVis.openRouterCreatePrefix")}{" "}
            <Link to="/help/openrouter-api-key">
              {t("aiVis.openRouterGuide")}
            </Link>{" "}
            {t("aiVis.openRouterCreateSuffix")}
          </p>
          <div className="o-actions">
            <Btn
              variant="primary"
              pending={access.isRefetching}
              onClick={access.onRetry}
            >
              {t("aiVis.confirmApiKey")}
            </Btn>
            <a
              href="https://openrouter.ai/settings/keys"
              target="_blank"
              rel="noreferrer"
              className={btnClass("secondary")}
            >
              {t("aiVis.openRouterKeys")}
            </a>
          </div>
        </div>
      </Panel>
    </GateFrame>
  );
}
