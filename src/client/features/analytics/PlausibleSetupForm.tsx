import { useState } from "react";
import { revalidateLogic } from "@tanstack/react-form";
import { z } from "zod";
import { TimeZoneCombobox } from "@/client/components/TimeZoneCombobox";
import { useAppForm } from "@/client/components/form/useAppForm";
import { Field, FieldLabel } from "@/client/components/ui/field";
import type { ApiKeySetupProps } from "@/client/features/analytics/ApiKeyConnectionCard";
import { useT } from "@/client/i18n/I18nProvider";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import {
  AnalyticsSetupProblem,
  PLAUSIBLE_CLOUD_HOST,
} from "@/shared/analytics";
import type { MessageKey } from "@/shared/i18n/messages";
import { connectPlausible } from "@/serverFunctions/plausible";

// Plausible setup in one step: Plausible's Stats API names a site by its
// domain and can't list sites on Community Edition, so the member types it,
// with the site's time zone, which the Stats API doesn't return.

enum Location {
  Cloud = "cloud",
  SelfHosted = "self_hosted",
}

const LOCATIONS: { value: Location; labelKey: MessageKey }[] = [
  { value: Location.Cloud, labelKey: "analytics.plausibleCloud" },
  {
    value: Location.SelfHosted,
    labelKey: "analytics.plausibleCommunityEdition",
  },
];

// Behind an Every App gateway the gateway holds the key, so none is entered.
const setupSchema = (keyOnGateway: boolean, t: ReturnType<typeof useT>) =>
  z
    .object({
      location: z.enum(Location),
      host: z.string().trim(),
      apiKey: keyOnGateway
        ? z.string()
        : z
            .string()
            .trim()
            .regex(/^[\x21-\x7e]{10,500}$/, t("analytics.plausibleKeyInvalid")),
      siteDomain: z
        .string()
        .trim()
        .regex(
          /^[-./_:\p{L}\d]{1,253}$/u,
          t("analytics.plausibleDomainInvalid"),
        ),
      timeZone: z.string().min(1),
    })
    .refine(
      (value) =>
        value.location !== Location.SelfHosted || value.host.length > 0,
      {
        path: ["host"],
        message: t("analytics.plausibleAddressRequired"),
      },
    );

const PROBLEM_COPY: Record<AnalyticsSetupProblem, MessageKey> = {
  [AnalyticsSetupProblem.HostRejected]: "analytics.problem.hostRejected",
  [AnalyticsSetupProblem.SelfHostedUnavailable]:
    "analytics.problem.selfHostedUnavailable",
  // Plausible answers the same way for a wrong key and a site it can't read.
  [AnalyticsSetupProblem.KeyRejected]: "analytics.plausible.keyRejected",
  [AnalyticsSetupProblem.PlanRequired]: "analytics.plausible.planRequired",
  [AnalyticsSetupProblem.SiteNotFound]: "analytics.plausible.siteNotFound",
  [AnalyticsSetupProblem.Unreachable]: "analytics.problem.unreachable",
};

export function PlausibleSetupForm({
  projectId,
  keyOnGateway,
  secondaryAction,
  onConnected,
}: ApiKeySetupProps) {
  const t = useT();
  const [formError, setFormError] = useState<string | null>(null);
  const defaultValues: {
    location: Location;
    host: string;
    apiKey: string;
    siteDomain: string;
    timeZone: string;
  } = {
    location: Location.Cloud,
    host: "",
    apiKey: "",
    siteDomain: "",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
  const form = useAppForm({
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: setupSchema(keyOnGateway, t) },
    onSubmit: async ({ value }) => {
      setFormError(null);
      const result = await connectPlausible({
        data: {
          projectId,
          host:
            value.location === Location.SelfHosted
              ? value.host.trim()
              : PLAUSIBLE_CLOUD_HOST,
          apiKey: keyOnGateway ? null : value.apiKey.trim(),
          siteDomain: value.siteDomain.trim(),
          timeZone: value.timeZone,
        },
      }).catch((error: unknown) => {
        setFormError(getStandardErrorMessage(error));
        return null;
      });
      if (!result) return;
      if (result.ok) {
        onConnected();
        return;
      }
      const message = t(PROBLEM_COPY[result.problem], {
        provider: "Plausible",
      });
      if (result.problem === AnalyticsSetupProblem.HostRejected)
        form.setErrorMap({ onSubmit: { fields: { host: message } } });
      else setFormError(message);
    },
  });

  return (
    <form.AppForm>
      <form.Form className="o-an-form">
        <form.AppField name="location">
          {(field) => (
            <field.SelectField
              label={t("analytics.plausibleInstance")}
              items={LOCATIONS.map((location) => ({
                value: location.value,
                label: t(location.labelKey),
              }))}
            />
          )}
        </form.AppField>
        <form.Subscribe selector={(state) => state.values.location}>
          {(location) =>
            location === Location.SelfHosted ? (
              <form.AppField name="host">
                {(field) => (
                  <field.TextField
                    label={t("analytics.plausibleAddress")}
                    placeholder={t("analytics.plausibleAddressPlaceholder")}
                    inputMode="url"
                    autoComplete="off"
                  />
                )}
              </form.AppField>
            ) : null
          }
        </form.Subscribe>
        {keyOnGateway ? null : (
          <form.AppField name="apiKey">
            {(field) => (
              <field.TextField
                label={t("analytics.plausibleApiKey")}
                type="password"
                autoComplete="off"
                description={t("analytics.plausibleApiKeyHelp")}
              />
            )}
          </form.AppField>
        )}
        <form.AppField name="siteDomain">
          {(field) => (
            <field.TextField
              label={t("analytics.siteDomain")}
              placeholder={t("analytics.exampleDomainPlaceholder")}
              autoComplete="off"
              description={t("analytics.siteDomainHelp")}
            />
          )}
        </form.AppField>
        <form.AppField name="timeZone">
          {(field) => (
            <Field>
              <FieldLabel htmlFor="plausible-time-zone">
                {t("analytics.siteTimeZone")}
              </FieldLabel>
              <TimeZoneCombobox
                id="plausible-time-zone"
                value={field.state.value}
                onChange={field.handleChange}
              />
            </Field>
          )}
        </form.AppField>
        {formError ? (
          <p role="alert" className="o-ws-hint o-ws-error">
            {formError}
          </p>
        ) : null}
        <div className="o-an-form-actions">
          {secondaryAction}
          <form.SubmitButton>{t("int.connect")}</form.SubmitButton>
        </div>
      </form.Form>
    </form.AppForm>
  );
}
