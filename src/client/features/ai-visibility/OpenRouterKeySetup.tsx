import { Link } from "@tanstack/react-router";
import { KeyIcon } from "@phosphor-icons/react";
import { Btn, btnClass, Panel } from "@/client/components/optic";
import { GateFrame } from "@/client/features/projects/GateFrame";
import { useT } from "@/client/i18n/I18nProvider";

export function OpenRouterKeySetup({
  onConfirm,
  pending,
}: {
  onConfirm: () => void;
  pending: boolean;
}) {
  const t = useT();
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
            <Btn variant="primary" pending={pending} onClick={onConfirm}>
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
