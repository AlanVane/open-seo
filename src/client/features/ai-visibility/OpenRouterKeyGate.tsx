import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { KeyIcon } from "@phosphor-icons/react";
import { Btn, btnClass, Panel } from "@/client/components/optic";
import { QueryError } from "@/client/components/QueryState";
import { useSamAccess } from "@/client/features/sam/useSamAccess";
import { useT } from "@/client/i18n/I18nProvider";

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
    <div className="grid min-h-[calc(100dvh-8rem)] place-items-center">
      <Panel as="div" className="o-setup">
        <span className="o-setup-ic o-warn">
          <KeyIcon aria-hidden />
        </span>
        <h2 className="o-setup-heading">{t("aiVis.openRouterTitle")}</h2>
        <p className="o-setup-lede">{t("aiVis.openRouterBody")}</p>
        <p className="o-setup-lede">
          {t("aiVis.openRouterCreatePrefix")}{" "}
          <Link to="/help/openrouter-api-key">
            {t("aiVis.openRouterGuide")}
          </Link>{" "}
          {t("aiVis.openRouterCreateSuffix")}
        </p>
        <div className="o-setup-actions mt-5">
          <Btn
            variant="primary"
            size="lg"
            pending={access.isRefetching}
            onClick={access.onRetry}
          >
            {t("aiVis.confirmApiKey")}
          </Btn>
          <a
            href="https://openrouter.ai/settings/keys"
            target="_blank"
            rel="noreferrer"
            className={btnClass("secondary", "lg")}
          >
            {t("aiVis.openRouterKeys")}
          </a>
        </div>
      </Panel>
    </div>
  );
}
