import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  WarningIcon,
  ArrowSquareOutIcon,
  InfoIcon,
} from "@phosphor-icons/react";
import { AppBanner } from "@/client/layout/AppBanner";
import { dataforseoHelpLinkOptions } from "@/client/navigation/items";
import { isEveryAppClientAuthMode } from "@/lib/auth-mode";
import { Btn, btnClass, GlassDialog } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

function SeoApiStatusBanners({
  shouldShowSeoApiWarning,
  seoApiKeyStatusError,
}: {
  shouldShowSeoApiWarning: boolean;
  seoApiKeyStatusError: boolean;
}) {
  const t = useT();
  const icon = <WarningIcon className="size-4 shrink-0" />;
  const helpLink = (
    <Link {...dataforseoHelpLinkOptions} className="o-ws-link">
      {t("ui.helpPage")}
    </Link>
  );
  const withHelp = (key: MessageKey) => {
    const [before, after] = t(key).split("{help}");
    return (
      <>
        {before}
        {helpLink}
        {after}
      </>
    );
  };
  return (
    <>
      {shouldShowSeoApiWarning ? (
        <AppBanner variant="warning" icon={icon}>
          {isEveryAppClientAuthMode() ? (
            <>{withHelp("ui.dataforseoMissingEveryApp")}</>
          ) : (
            <>{withHelp("ui.dataforseoSetupNeeded")}</>
          )}
        </AppBanner>
      ) : null}

      {seoApiKeyStatusError ? (
        <AppBanner variant="info" icon={icon}>
          {withHelp("ui.dataforseoVerifyFailed")}
        </AppBanner>
      ) : null}
    </>
  );
}

const DOCKER_MOVE_URL =
  "https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_DOCKER.md#move-from-the-old-docker-image";
const DOCKER_MOVE_DISMISSED_KEY = "openseo:docker-move-dismissed";

// The old single-container Docker image builds the app at startup with this
// flag set (deploy/docker/Dockerfile), so only its users see the notice.
function LegacyDockerBanner() {
  const t = useT();
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem(DOCKER_MOVE_DISMISSED_KEY) === "1",
  );
  if (import.meta.env.VITE_OPENSEO_LEGACY_DOCKER !== "true" || dismissed) {
    return null;
  }
  return (
    <AppBanner variant="info" icon={<InfoIcon className="size-4 shrink-0" />}>
      {t("ui.dockerNew")}{" "}
      <a
        href={DOCKER_MOVE_URL}
        target="_blank"
        rel="noreferrer"
        className="o-ws-link"
      >
        {t("ui.howToMove")}
      </a>{" "}
      ·{" "}
      <button
        type="button"
        className="o-ws-link"
        onClick={() => {
          localStorage.setItem(DOCKER_MOVE_DISMISSED_KEY, "1");
          setDismissed(true);
        }}
      >
        {t("common.dismiss")}
      </button>
    </AppBanner>
  );
}

function MissingSeoSetupModal({ onClose }: { onClose: () => void }) {
  const t = useT();
  const everyApp = isEveryAppClientAuthMode();
  return (
    <GlassDialog
      closeButton
      className="[--o-dialog-title-h:32px]"
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-warning/20 text-warning">
            <WarningIcon className="size-4" aria-hidden />
          </span>
          {t(everyApp ? "ui.dataforseoNotSetTitle" : "ui.oneQuickStep")}
        </span>
      }
      description={
        everyApp ? <>{t("ui.everyAppSetCommand")}</> : t("ui.addDataForSeoKey")
      }
      actions={
        <>
          <Btn variant="quiet" onClick={onClose}>
            {t("common.dismiss")}
          </Btn>
          <Link
            {...dataforseoHelpLinkOptions}
            onClick={onClose}
            className={btnClass("primary")}
          >
            {t("ui.openSetupGuide")}
            <ArrowSquareOutIcon aria-hidden />
          </Link>
        </>
      }
    />
  );
}

export { LegacyDockerBanner, MissingSeoSetupModal, SeoApiStatusBanners };
