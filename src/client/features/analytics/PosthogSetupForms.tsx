import { useState, type ReactNode } from "react";
import { revalidateLogic } from "@tanstack/react-form";
import { z } from "zod";
import { SafeExternalLink } from "@/client/components/SafeExternalLink";
import { useAppForm } from "@/client/components/form/useAppForm";
import { Btn } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { PosthogCloudHost, AnalyticsSetupProblem } from "@/shared/analytics";
import type { MessageKey } from "@/shared/i18n/messages";
import { connectPosthog, listPosthogProjects } from "@/serverFunctions/posthog";

// PostHog setup in two steps: the region or address and a personal API key,
// then the project that key can read.

const SELF_HOSTED = "self_hosted";
type Region = PosthogCloudHost | typeof SELF_HOSTED;

const REGIONS: { value: Region; labelKey: MessageKey }[] = [
  { value: PosthogCloudHost.Us, labelKey: "analytics.region.us" },
  { value: PosthogCloudHost.Eu, labelKey: "analytics.region.eu" },
  { value: SELF_HOSTED, labelKey: "analytics.selfHosted" },
];

const API_KEY_PATTERN = /^phx_[A-Za-z0-9]{10,200}$/;

// Behind an Every App gateway the gateway holds the key, so none is entered.
const credentialsSchema = (keyOnGateway: boolean, t: ReturnType<typeof useT>) =>
  z
    .object({
      region: z.enum([PosthogCloudHost.Us, PosthogCloudHost.Eu, SELF_HOSTED]),
      host: z.string().trim(),
      apiKey: keyOnGateway
        ? z.string()
        : z
            .string()
            .trim()
            .regex(API_KEY_PATTERN, t("analytics.posthogKeyInvalid")),
    })
    .refine((value) => value.region !== SELF_HOSTED || value.host.length > 0, {
      path: ["host"],
      message: t("analytics.posthogAddressRequired"),
    });

const PROBLEM_COPY: Record<AnalyticsSetupProblem, MessageKey> = {
  [AnalyticsSetupProblem.HostRejected]: "analytics.problem.hostRejected",
  [AnalyticsSetupProblem.SelfHostedUnavailable]:
    "analytics.problem.selfHostedUnavailable",
  [AnalyticsSetupProblem.KeyRejected]: "analytics.posthog.keyRejected",
  [AnalyticsSetupProblem.PlanRequired]: "analytics.problem.planRequired",
  [AnalyticsSetupProblem.SiteNotFound]: "analytics.posthog.siteNotFound",
  [AnalyticsSetupProblem.Unreachable]: "analytics.problem.unreachable",
};

type Credentials = { host: string; apiKey: string | null };
export type Lookup = Credentials & {
  projects: { id: number; name: string }[];
};

/**
 * Connects one project to a PostHog project with a personal API key: enter
 * the region or address and key, pick a project, change it, or disconnect.
 */
export function CredentialsForm({
  projectId,
  keyOnGateway,
  onFound,
  secondaryAction,
}: {
  projectId: string;
  keyOnGateway: boolean;
  onFound: (lookup: Lookup) => void;
  secondaryAction?: ReactNode;
}) {
  const t = useT();
  const [formError, setFormError] = useState<string | null>(null);
  const defaultValues: { region: Region; host: string; apiKey: string } = {
    region: PosthogCloudHost.Us,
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
        host: value.region === SELF_HOSTED ? value.host.trim() : value.region,
        apiKey: keyOnGateway ? null : value.apiKey.trim(),
      };
      const result = await listPosthogProjects({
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
          projects: result.projects,
        });
        return;
      }
      const message = t(PROBLEM_COPY[result.problem], {
        provider: "PostHog",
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
        <form.AppField name="region">
          {(field) => (
            <field.SelectField
              label={t("analytics.posthogRegion")}
              items={(keyOnGateway
                ? REGIONS.filter((region) => region.value !== SELF_HOSTED)
                : REGIONS
              ).map((region) => ({
                value: region.value,
                label: t(region.labelKey),
              }))}
            />
          )}
        </form.AppField>
        <form.Subscribe selector={(state) => state.values.region}>
          {(region) => (
            <>
              {region === SELF_HOSTED ? (
                <form.AppField name="host">
                  {(field) => (
                    <field.TextField
                      label={t("analytics.posthogAddress")}
                      placeholder={t("analytics.posthogAddressPlaceholder")}
                      inputMode="url"
                      autoComplete="off"
                    />
                  )}
                </form.AppField>
              ) : null}
              {keyOnGateway ? null : (
                <form.AppField name="apiKey">
                  {(field) => (
                    <field.TextField
                      label={t("analytics.personalApiKey")}
                      type="password"
                      autoComplete="off"
                      placeholder={t("analytics.posthogKeyPlaceholder")}
                      description={
                        <>
                          {t("analytics.posthogKeyHelp")}{" "}
                          {region === SELF_HOSTED ? null : (
                            <SafeExternalLink
                              url={`${region}/settings/user-api-keys`}
                              label={t("analytics.posthogKeyCreate")}
                              className="o-ws-ext"
                            />
                          )}
                        </>
                      }
                    />
                  )}
                </form.AppField>
              )}
            </>
          )}
        </form.Subscribe>
        {formError ? (
          <p role="alert" className="o-ws-hint o-ws-error">
            {formError}
          </p>
        ) : null}
        <div className="o-an-form-actions">
          {secondaryAction}
          <form.SubmitButton>{t("analytics.findProjects")}</form.SubmitButton>
        </div>
      </form.Form>
    </form.AppForm>
  );
}

export function ProjectPicker({
  projectId,
  lookup,
  onBack,
  onConnected,
}: {
  projectId: string;
  lookup: Lookup;
  onBack: () => void;
  onConnected: () => void;
}) {
  const t = useT();
  const [formError, setFormError] = useState<string | null>(null);
  const items = lookup.projects.map((project) => ({
    value: String(project.id),
    label: project.name,
  }));
  const form = useAppForm({
    defaultValues: { posthogProjectId: items[0]?.value ?? "" },
    onSubmit: async ({ value }) => {
      setFormError(null);
      const result = await connectPosthog({
        data: {
          projectId,
          host: lookup.host,
          apiKey: lookup.apiKey,
          posthogProjectId: value.posthogProjectId,
        },
      }).catch((error: unknown) => {
        setFormError(getStandardErrorMessage(error));
        return null;
      });
      if (!result) return;
      if (result.ok) onConnected();
      else
        setFormError(t(PROBLEM_COPY[result.problem], { provider: "PostHog" }));
    },
  });

  if (items.length === 0) {
    return (
      <>
        <p className="o-ws-gcard-desc">{t("analytics.posthogNoProjects")}</p>
        <div className="o-an-form-actions">
          <Btn onClick={onBack}>{t("common.back")}</Btn>
        </div>
      </>
    );
  }
  return (
    <form.AppForm>
      <form.Form className="o-an-form">
        <form.AppField name="posthogProjectId">
          {(field) => (
            <field.SelectField
              label={t("analytics.posthogProject")}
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
