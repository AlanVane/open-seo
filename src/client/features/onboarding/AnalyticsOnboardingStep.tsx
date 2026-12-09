import { useMutation } from "@tanstack/react-query";
import { ArrowRightIcon } from "@phosphor-icons/react";
import * as React from "react";
import { toast } from "sonner";
import { Btn, Switch } from "@/client/components/optic";
import {
  updatePrivacyChoices,
  usePrivacyChoices,
} from "@/client/components/PrivacyChoices";
import { WizardFooter } from "@/client/features/onboarding/WizardFooter";
import { useSession } from "@/lib/auth-client";
import { setProductUpdatesOptIn } from "@/serverFunctions/product-updates";
import type { PrivacyChoices } from "@/shared/privacy-choices";
import { PRIVACY_URL } from "@/shared/terms";
import { useT } from "@/client/i18n/I18nProvider";

/** Onboarding step for usage analytics and product-update emails. Each switch
 *  starts from the current choice, which is the region default until the user
 *  picks. Continue saves both. */
export function AnalyticsOnboardingStep({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: () => void;
}) {
  const t = useT();
  const choices = usePrivacyChoices();
  const { data: session, refetch } = useSession();
  // Unset until the user flips a switch.
  const [analytics, setAnalytics] = React.useState<boolean>();
  const [productUpdates, setProductUpdates] = React.useState<boolean>();

  const save = useMutation({
    // The email choice is only sent when the switch was flipped: signup
    // already applied the region default.
    mutationFn: async (next: {
      privacy: PrivacyChoices;
      productUpdates: boolean | undefined;
    }) => {
      await Promise.all([
        updatePrivacyChoices(next.privacy, true),
        next.productUpdates === undefined
          ? null
          : setProductUpdatesOptIn({ data: { optIn: next.productUpdates } }),
      ]);
      // The session is served from a signed cookie cache, so bypass it for
      // Settings to show the saved email choice.
      await refetch({ query: { disableCookieCache: true } });
    },
    // A failed email sync shouldn't trap anyone in onboarding.
    onError: () => toast.error(t("onboarding.analytics.saveError")),
    onSettled: onNext,
  });

  if (!choices) return null;
  const analyticsOn = analytics ?? choices.analytics;
  const productUpdatesOn =
    productUpdates ?? session?.user.productUpdatesOptIn === true;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="o-ob-title">{t("onboarding.analytics.title")}</h1>
        <p className="o-ob-lede">
          {t("onboarding.analytics.ledePrefix")}{" "}
          <a href={PRIVACY_URL} target="_blank" rel="noreferrer">
            {t("onboarding.analytics.privacy")}
          </a>
          .
        </p>
      </div>
      <div className="o-ob-setting">
        <div>
          <p className="o-ob-setting-label">
            {t("onboarding.analytics.usage")}
          </p>
          <p className="o-ob-setting-desc">
            {t("onboarding.analytics.usageDescription")}
          </p>
        </div>
        <Switch
          checked={analyticsOn}
          onCheckedChange={setAnalytics}
          aria-label={t("onboarding.analytics.usageAria")}
        />
      </div>
      <div className="o-ob-setting">
        <div>
          <p className="o-ob-setting-label">
            {t("onboarding.analytics.productUpdates")}
          </p>
          <p className="o-ob-setting-desc">
            {t("onboarding.analytics.productUpdatesDescription")}
          </p>
        </div>
        <Switch
          checked={productUpdatesOn}
          onCheckedChange={setProductUpdates}
          aria-label={t("onboarding.analytics.productUpdatesAria")}
        />
      </div>
      <WizardFooter
        onBack={onBack}
        continueAction={
          <Btn
            variant="primary"
            pending={save.isPending}
            onClick={() =>
              save.mutate({
                privacy: { ...choices, analytics: analyticsOn },
                productUpdates,
              })
            }
          >
            {t("common.continue")}
            <ArrowRightIcon aria-hidden />
          </Btn>
        }
      />
    </div>
  );
}
