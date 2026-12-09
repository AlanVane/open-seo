import { useT } from "@/client/i18n/I18nProvider";
import {
  ArrowsDownUpIcon,
  ChartLineIcon,
  TargetIcon,
} from "@phosphor-icons/react";
import { GoogleConnectionCard } from "@/client/features/integrations/GoogleConnectionCard";
import type { MessageKey } from "@/shared/i18n/messages";

const FEATURES: {
  icon: typeof ChartLineIcon;
  titleKey: MessageKey;
  textKey: MessageKey;
}[] = [
  {
    icon: ChartLineIcon,
    titleKey: "sp.connect.performance",
    textKey: "sp.connect.performanceBody",
  },
  {
    icon: ArrowsDownUpIcon,
    titleKey: "sp.connect.moved",
    textKey: "sp.connect.movedBody",
  },
  {
    icon: TargetIcon,
    titleKey: "sp.connect.opportunities",
    textKey: "sp.connect.opportunitiesBody",
  },
];

/**
 * Before Search Console is connected: the connection, centred (link a Google
 * account, then choose a property), over what this page will show.
 */
export function ConnectSearchConsole({ projectId }: { projectId: string }) {
  const t = useT();
  return (
    <GoogleConnectionCard
      provider="gsc"
      projectId={projectId}
      start
      footer={
        <ul className="sp-start-features" aria-label={t("sp.connect.aria")}>
          {FEATURES.map(({ icon: Icon, titleKey, textKey }) => (
            <li key={titleKey}>
              <Icon aria-hidden />
              <b>{t(titleKey)}</b>
              <span>{t(textKey)}</span>
            </li>
          ))}
        </ul>
      }
    />
  );
}
