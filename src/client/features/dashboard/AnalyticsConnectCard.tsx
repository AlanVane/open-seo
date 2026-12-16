import { useState } from "react";
import { toast } from "sonner";
import { ChartLineIcon } from "@phosphor-icons/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Btn } from "@/client/components/optic";
import { AnalyticsProviderCard } from "@/client/features/analytics/AnalyticsProviderCard";
import { ANALYTICS_PROVIDERS } from "@/client/features/analytics/analyticsProviders";
import { googlePickerPending } from "@/client/features/integrations/useGooglePickerResume";
import { useT } from "@/client/i18n/I18nProvider";
import { captureClientEvent } from "@/client/lib/posthog";
import {
  ANALYTICS_PROVIDER_ORDER,
  AnalyticsProvider,
} from "@/shared/analytics";
import { dismissDashboardAnalyticsCard } from "@/serverFunctions/dashboard";
import { DashPanel } from "./parts";

/** Asks which analytics the site uses, then runs that provider's setup. */
export function AnalyticsConnectCard({ projectId }: { projectId: string }) {
  const t = useT();
  const queryClient = useQueryClient();
  // Back from Google's consent screen, the person already chose GA4: open
  // its property picker instead of asking again.
  const [chosen, setChosen] = useState<AnalyticsProvider | null>(() =>
    googlePickerPending("ga4", projectId)
      ? AnalyticsProvider.GoogleAnalytics
      : null,
  );
  const dismissMutation = useMutation({
    mutationFn: () => dismissDashboardAnalyticsCard({ data: { projectId } }),
    onSuccess: () => {
      toast.success(t("dashboard.ga4.dismissToast"), {
        description: t("dashboard.ga4.dismissToastBody"),
        duration: 10000,
      });
      void queryClient.invalidateQueries({
        queryKey: ["dashboardActivation", projectId],
      });
    },
  });

  if (chosen) {
    return (
      <div className="o-dash-connect">
        <AnalyticsProviderCard
          provider={chosen}
          projectId={projectId}
          onBack={() => setChosen(null)}
        />
      </div>
    );
  }
  return (
    <DashPanel
      id="traffic"
      title={t("dashboard.ga4.title")}
      icon={<ChartLineIcon className="size-4" aria-hidden />}
    >
      <div className="o-msg o-dash-fill">
        <h3>{t("analytics.chooseProviderTitle")}</h3>
        <p>{t("dashboard.ga4.connectBody")}</p>
        <div className="o-actions">
          {ANALYTICS_PROVIDER_ORDER.map((provider) => {
            const { name, Logo } = ANALYTICS_PROVIDERS[provider];
            return (
              <Btn
                key={provider}
                size="sm"
                icon={<Logo aria-hidden />}
                onClick={() => {
                  captureClientEvent("dashboard:analytics_provider_choose", {
                    provider,
                  });
                  setChosen(provider);
                }}
              >
                {name}
              </Btn>
            );
          })}
          <Btn
            variant="quiet"
            size="sm"
            pending={dismissMutation.isPending}
            onClick={() => {
              captureClientEvent("dashboard:analytics_dismiss");
              dismissMutation.mutate();
            }}
          >
            {t("common.dismiss")}
          </Btn>
        </div>
      </div>
    </DashPanel>
  );
}
