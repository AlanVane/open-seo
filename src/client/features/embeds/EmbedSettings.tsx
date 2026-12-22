import { useState, useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CopyButton, Switch } from "@/client/components/optic";
import { organizationContextQueryOptions } from "@/client/features/team/organizationQueries";
import {
  LoadError,
  Row,
  Section,
} from "@/client/features/settings/optic/layout";
import { usesBetterAuthClient } from "@/lib/auth-mode";
import { hasOrgPermission } from "@/lib/org-permissions";
import { getEmbedLink, setEmbedLink } from "@/serverFunctions/embeds";
import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import { enabledWidgets, EmbedWidget, embedPath } from "@/shared/embeds";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

/**
 * The project's embed link: live, read-only views another dashboard can
 * frame. One switch covers the project; the picker builds each URL.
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
  const widgets = token ? enabledWidgets(token) : [];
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
            description={t("embeds.offDescription")}
          >
            <Switch
              id={switchId}
              checked={mutation.isPending ? mutation.variables : Boolean(token)}
              disabled={linkQuery.isPending || mutation.isPending}
              onCheckedChange={(checked) => mutation.mutate(checked)}
            />
          </Row>
          {token && <EmbedLinkPicker token={token} widgets={widgets} />}
          {mutation.isError && (
            <LoadError
              error={mutation.error}
              fallback={t("embeds.updateError")}
              onRetry={() => mutation.mutate(mutation.variables)}
              retrying={mutation.isPending}
            />
          )}
        </>
      )}
    </Section>
  );
}

const EMBED_LABEL_KEYS: Record<EmbedWidget, MessageKey> = {
  [EmbedWidget.Rankings]: "embeds.rankTracking",
  [EmbedWidget.SearchConsole]: "embeds.searchConsole",
  [EmbedWidget.SavedKeywords]: "embeds.savedKeywords",
  [EmbedWidget.PromptTracking]: "embeds.promptTracking",
};

function EmbedLinkPicker({
  token,
  widgets,
}: {
  token: string;
  widgets: EmbedWidget[];
}) {
  const t = useT();
  const overview = { label: t("embeds.overview"), value: embedPath(token) };
  const choices = [
    overview,
    ...widgets.flatMap((widget) => {
      const value = embedPath(token, widget);
      if (widget === EmbedWidget.SearchConsole)
        return [
          { label: t("embeds.searchConsoleAll"), value },
          {
            label: t("embeds.searchConsoleAi"),
            value: value + "?scope=generativeAi",
          },
        ];
      return [{ label: t(EMBED_LABEL_KEYS[widget]), value }];
    }),
  ];
  const [selected, setSelected] = useState(overview.value);
  const view = choices.find((item) => item.value === selected) ?? overview;
  const url = window.location.origin + view.value;
  return (
    <Row field label={t("embeds.link")}>
      <div className="o-ws-embed">
        <Select
          items={choices}
          value={view.value}
          onValueChange={(value) => value && setSelected(value)}
        >
          <SelectTrigger aria-label={t("embeds.report")} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent side="top" alignItemWithTrigger={false}>
            {choices.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="o-ws-copy-field">
          <input
            readOnly
            value={url}
            aria-label={t("embeds.linkAria")}
            className="o-input o-ws-mono"
            onFocus={(event) => event.currentTarget.select()}
          />
          <CopyButton
            key={url}
            value={url}
            label={t("embeds.copyLink")}
            variant="quiet"
            iconOnly
          />
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="o-btn o-btn-quiet o-sm o-icon-btn"
            aria-label={t("embeds.preview", { label: view.label })}
            title={t("embeds.preview", { label: view.label })}
          >
            <ArrowSquareOutIcon aria-hidden />
          </a>
        </div>
      </div>
    </Row>
  );
}
