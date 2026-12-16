import { useState, type ReactNode } from "react";
import { revalidateLogic } from "@tanstack/react-form";
import { z } from "zod";
import { useAppForm } from "@/client/components/form/useAppForm";
import { Btn } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { AnalyticsSetupProblem, UMAMI_CLOUD_HOST } from "@/shared/analytics";
import type { MessageKey } from "@/shared/i18n/messages";
import { connectUmami, listUmamiWebsites } from "@/serverFunctions/umami";

// Umami setup in two steps: Cloud or a self-hosted address and an API key,
// then the website that key can view.

enum Location {
  Cloud = "cloud",
  SelfHosted = "self_hosted",
}

const LOCATIONS: { value: Location; labelKey: MessageKey }[] = [
  { value: Location.Cloud, labelKey: "analytics.umamiCloud" },
  { value: Location.SelfHosted, labelKey: "analytics.selfHosted" },
];

// Behind an Every App gateway the gateway holds the key, so none is entered.
const credentialsSchema = (keyOnGateway: boolean, t: ReturnType<typeof useT>) =>
  z
    .object({
      location: z.enum(Location),
      host: z.string().trim(),
      apiKey: keyOnGateway
        ? z.string()
        : z
            .string()
            .trim()
            .regex(/^[\x21-\x7e]{10,500}$/, t("analytics.umamiKeyInvalid")),
    })
    .refine(
      (value) =>
        value.location !== Location.SelfHosted || value.host.length > 0,
      {
        path: ["host"],
        message: t("analytics.umamiAddressRequired"),
      },
    );

const PROBLEM_COPY: Record<AnalyticsSetupProblem, MessageKey> = {
  [AnalyticsSetupProblem.HostRejected]: "analytics.problem.hostRejected",
  [AnalyticsSetupProblem.SelfHostedUnavailable]:
    "analytics.problem.selfHostedUnavailable",
  [AnalyticsSetupProblem.KeyRejected]: "analytics.umami.keyRejected",
  [AnalyticsSetupProblem.PlanRequired]: "analytics.problem.planRequired",
  [AnalyticsSetupProblem.SiteNotFound]: "analytics.umami.siteNotFound",
  [AnalyticsSetupProblem.Unreachable]: "analytics.problem.unreachable",
};

export type UmamiLookup = {
  host: string;
  apiKey: string | null;
  websites: { id: string; name: string; domain: string | null }[];
};

export function UmamiCredentialsForm({
  projectId,
  keyOnGateway,
  onFound,
  secondaryAction,
}: {
  projectId: string;
  keyOnGateway: boolean;
  onFound: (lookup: UmamiLookup) => void;
  secondaryAction?: ReactNode;
}) {
  const t = useT();
  const [formError, setFormError] = useState<string | null>(null);
  const defaultValues: { location: Location; host: string; apiKey: string } = {
    location: Location.Cloud,
    host: "",
    apiKey: "",
  };
  const form = useAppForm({
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: credentialsSchema(keyOnGateway, t) },
    onSubmit: async ({ value }) => {
      setFormError(null);
      const credentials = {
        host:
          value.location === Location.SelfHosted
            ? value.host.trim()
            : UMAMI_CLOUD_HOST,
        apiKey: keyOnGateway ? null : value.apiKey.trim(),
      };
      const result = await listUmamiWebsites({
        data: { projectId, ...credentials },
      }).catch((error: unknown) => {
        setFormError(getStandardErrorMessage(error));
        return null;
      });
      if (!result) return;
      if (result.ok) {
        onFound({
          host: result.host,
          apiKey: credentials.apiKey,
          websites: result.websites,
        });
        return;
      }
      const message = t(PROBLEM_COPY[result.problem], {
        provider: "Umami",
      });
      if (result.problem === AnalyticsSetupProblem.HostRejected)
        form.setErrorMap({ onSubmit: { fields: { host: message } } });
      else if (result.problem === AnalyticsSetupProblem.KeyRejected)
        form.setErrorMap({ onSubmit: { fields: { apiKey: message } } });
      else setFormError(message);
    },
  });

  return (
    <form.AppForm>
      <form.Form className="o-an-form">
        <form.AppField name="location">
          {(field) => (
            <field.SelectField
              label={t("analytics.umamiInstance")}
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
                    label={t("analytics.umamiAddress")}
                    placeholder={t("analytics.umamiAddressPlaceholder")}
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
                label={t("analytics.apiKey")}
                type="password"
                autoComplete="off"
                description={t("analytics.umamiApiKeyHelp")}
              />
            )}
          </form.AppField>
        )}
        {formError ? (
          <p role="alert" className="o-ws-hint o-ws-error">
            {formError}
          </p>
        ) : null}
        <div className="o-an-form-actions">
          {secondaryAction}
          <form.SubmitButton>{t("analytics.findWebsites")}</form.SubmitButton>
        </div>
      </form.Form>
    </form.AppForm>
  );
}

export function UmamiWebsitePicker({
  projectId,
  lookup,
  onBack,
  onConnected,
}: {
  projectId: string;
  lookup: UmamiLookup;
  onBack: () => void;
  onConnected: () => void;
}) {
  const t = useT();
  const [formError, setFormError] = useState<string | null>(null);
  const items = lookup.websites.map((website) => ({
    value: website.id,
    label: website.domain
      ? `${website.name} (${website.domain})`
      : website.name,
  }));
  const form = useAppForm({
    defaultValues: { websiteId: items[0]?.value ?? "" },
    onSubmit: async ({ value }) => {
      setFormError(null);
      const result = await connectUmami({
        data: {
          projectId,
          host: lookup.host,
          apiKey: lookup.apiKey,
          websiteId: value.websiteId,
          // Umami keeps no time zone for a website; its dashboard reads days
          // in the viewer's.
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
      }).catch((error: unknown) => {
        setFormError(getStandardErrorMessage(error));
        return null;
      });
      if (!result) return;
      if (result.ok) onConnected();
      else setFormError(t(PROBLEM_COPY[result.problem], { provider: "Umami" }));
    },
  });

  if (items.length === 0) {
    return (
      <>
        <p className="o-ws-gcard-desc">{t("analytics.umamiNoWebsites")}</p>
        <div className="o-an-form-actions">
          <Btn onClick={onBack}>{t("common.back")}</Btn>
        </div>
      </>
    );
  }
  return (
    <form.AppForm>
      <form.Form className="o-an-form">
        <form.AppField name="websiteId">
          {(field) => (
            <field.SelectField
              label={t("analytics.umamiWebsite")}
              items={items}
            />
          )}
        </form.AppField>
        {formError ? (
          <p role="alert" className="o-ws-hint o-ws-error">
            {formError}
          </p>
        ) : null}
        <div className="o-an-form-actions">
          <Btn variant="quiet" onClick={onBack}>
            {t("common.back")}
          </Btn>
          <form.SubmitButton>{t("int.connect")}</form.SubmitButton>
        </div>
      </form.Form>
    </form.AppForm>
  );
}
