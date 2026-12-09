import { useId, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CopyButton, Seg, Switch } from "@/client/components/optic";
import { organizationContextQueryOptions } from "@/client/features/team/organizationQueries";
import {
  LoadError,
  Row,
  Section,
} from "@/client/features/settings/optic/layout";
import { usesBetterAuthClient } from "@/lib/auth-mode";
import { hasOrgPermission } from "@/lib/org-permissions";
import { getEmbedLink, setEmbedLink } from "@/serverFunctions/embeds";
import { EmbedWidget, embedPath } from "@/shared/embeds";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

const OVERVIEW = "overview";

// The overview has every widget; the others are one widget each.
const VIEWS: {
  value: string;
  labelKey: MessageKey;
  widget?: EmbedWidget;
}[] = [
  { value: OVERVIEW, labelKey: "embeds.overview" },
  {
    value: EmbedWidget.Rankings,
    labelKey: "embeds.rankTracking",
    widget: EmbedWidget.Rankings,
  },
  {
    value: EmbedWidget.SearchConsole,
    labelKey: "embeds.searchConsole",
    widget: EmbedWidget.SearchConsole,
  },
];

/**
 * The project's embed link: live, read-only views another dashboard can
 * frame. One switch covers the project; the view picker builds each URL.
 * Owners and admins only, like the integrations it publishes.
 */
export function EmbedSettings({ projectId }: { projectId: string }) {
  const org = useQuery(organizationContextQueryOptions());
  if (
    !usesBetterAuthClient() ||
    !org.data ||
    !hasOrgPermission(org.data.role, { integration: ["manage"] })
  )
    return null;
  return <EmbedSettingsCard projectId={projectId} />;
}

function EmbedSettingsCard({ projectId }: { projectId: string }) {
  const t = useT();
  const queryClient = useQueryClient();
  const switchId = useId();
  const [view, setView] = useState(OVERVIEW);
  const queryKey = ["embed-link", projectId];
  const linkQuery = useQuery({
    queryKey,
    queryFn: () => getEmbedLink({ data: { projectId } }),
  });
  const mutation = useMutation({
    mutationFn: (enabled: boolean) =>
      setEmbedLink({ data: { projectId, enabled } }),
    onSuccess: (link) => queryClient.setQueryData(queryKey, link),
  });
  const token = linkQuery.data?.token;
  const widget = VIEWS.find((item) => item.value === view)?.widget;
  const url = token
    ? `${window.location.origin}${embedPath(token, widget)}`
    : null;

  return (
    <Section
      id="embed-links"
      title={t("embeds.title")}
      description={t("embeds.description")}
    >
      {linkQuery.isError ? (
        <LoadError
          error={linkQuery.error}
          fallback={t("embeds.loadError")}
          onRetry={() => void linkQuery.refetch()}
          retrying={linkQuery.isFetching}
        />
      ) : (
        <>
          <Row
            label={t("embeds.showLabel")}
            htmlFor={switchId}
            description={
              token ? t("embeds.offDescription") : t("embeds.onDescription")
            }
          >
            <Switch
              id={switchId}
              checked={mutation.isPending ? mutation.variables : Boolean(token)}
              disabled={!linkQuery.data || mutation.isPending}
              onCheckedChange={(checked) => mutation.mutate(checked)}
            />
          </Row>
          {url ? (
            <Row field label={t("embeds.link")}>
              <div className="o-ws-embed">
                <Seg
                  label={t("embeds.view")}
                  block
                  value={view}
                  onChange={setView}
                  options={VIEWS.map(({ value, labelKey }) => ({
                    value,
                    label: t(labelKey),
                  }))}
                />
                <div className="o-ws-copy-field">
                  <input
                    readOnly
                    value={url}
                    aria-label={t("embeds.linkAria")}
                    className="o-input o-ws-mono"
                    onFocus={(event) => event.currentTarget.select()}
                  />
                  <CopyButton
                    value={url}
                    successMessage={t("embeds.linkCopied")}
                    label={t("embeds.copyLink")}
                    variant="quiet"
                    iconOnly
                  />
                </div>
              </div>
            </Row>
          ) : null}
        </>
      )}
    </Section>
  );
}
