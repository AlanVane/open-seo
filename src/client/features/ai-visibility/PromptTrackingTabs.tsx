import { useNavigate } from "@tanstack/react-router";
import { Seg } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

export const PROMPT_TRACKING_TABS: {
  value: "prompts" | "competitors" | "citations";
  labelKey: MessageKey;
}[] = [
  { value: "prompts", labelKey: "aiVis.tab.prompts" },
  { value: "competitors", labelKey: "aiVis.tab.competitors" },
  { value: "citations", labelKey: "aiVis.tab.citations" },
];
export type PromptTrackingTab = (typeof PROMPT_TRACKING_TABS)[number]["value"];

/**
 * Switches the tracking page's main panel between prompts, competitors and
 * citations. It sits where the panel's title would, and the view is kept in
 * the URL.
 */
export function ViewSwitch({
  projectId,
  tab,
  counts,
}: {
  projectId: string;
  tab: PromptTrackingTab;
  counts: Partial<Record<PromptTrackingTab, number>>;
}) {
  const t = useT();
  const navigate = useNavigate();
  return (
    <Seg
      label={t("aiVis.view")}
      value={tab}
      onChange={(next) =>
        void navigate({
          to: "/p/$projectId/ai-visibility",
          params: { projectId },
          // Like other tabbed pages, Back leaves the page.
          replace: true,
          search: { tab: next === "prompts" ? undefined : next },
        })
      }
      options={PROMPT_TRACKING_TABS.map((item) => ({
        value: item.value,
        label: (
          <>
            {t(item.labelKey)}
            {counts[item.value] != null ? (
              <span className="av-seg-count">{counts[item.value]}</span>
            ) : null}
          </>
        ),
      }))}
    />
  );
}
