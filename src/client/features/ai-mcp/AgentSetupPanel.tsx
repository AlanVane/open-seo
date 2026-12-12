import type { ReactNode } from "react";
import { PackageIcon } from "@phosphor-icons/react";
import { CopyButton } from "@/client/components/optic";
import type { BtnVariant } from "@/client/components/optic/Button";
import { useT } from "@/client/i18n/I18nProvider";

export const AGENT_SETUP_DOCS_URL = "https://seodeck.dev/docs/agent-setup";

export function AgentSetupPanel({
  prompt,
  onCopy,
  copyVariant = "primary",
  actions,
  children,
}: {
  prompt: string;
  onCopy?: () => void;
  copyVariant?: BtnVariant;
  /** Buttons shown side by side under the copy button, e.g. one-click installs. */
  actions?: ReactNode;
  /** Shown under the copy button, e.g. what to do after copying. */
  children?: ReactNode;
}) {
  const t = useT();
  // Sits straight on the onboarding card: one surface, no box inside it.
  return (
    <>
      <div className="o-ob-plugin">
        <div className="o-ob-plugin-head">
          <span className="o-ob-plugin-ic">
            <PackageIcon aria-hidden />
          </span>
          <div>
            <p className="o-ob-plugin-name">{t("onboarding.agent.plugin")}</p>
            <p className="o-ob-plugin-meta">{t("onboarding.agent.meta")}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <CopyButton
            variant={copyVariant}
            size="lg"
            className="w-full"
            value={prompt}
            label={t("onboarding.agent.copyPrompt")}
            successMessage={t("onboarding.agent.copied")}
            onCopy={onCopy}
          />
          {actions ? (
            <div className="o-ob-plugin-actions">{actions}</div>
          ) : null}
        </div>
        {children}
      </div>
    </>
  );
}
