import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpRightIcon,
  KeyIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { revalidateLogic } from "@tanstack/react-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  Btn,
  ConfirmAction,
  CopyButton,
  DataGrid,
  GlassDialog,
  type GridColumn,
  SectionMessage,
} from "@/client/components/optic";
import { useAppForm } from "@/client/components/form/useAppForm";
import { useOrganizations } from "@/client/features/settings/useOrganizations";
import { captureClientEvent } from "@/client/lib/posthog";
import { authClient } from "@/lib/auth-client";
import { GhostRows, LoadError, Section } from "./optic/layout";
import { useT } from "@/client/i18n/I18nProvider";

// Better Auth rejects longer names with INVALID_NAME_LENGTH.
const MAX_KEY_NAME_LENGTH = 32;

// Stamped server-side when the key is created (see the /api-key/create hook
// in lib/auth.ts). Older keys were backfilled; only keys whose user had no
// organization at the time have none.
const apiKeyMetadataSchema = z.looseObject({
  organizationId: z.string().optional(),
});

export function ApiKeySettings() {
  const t = useT();
  const createKeySchema = z.object({
    name: z.string().trim().min(1, t("settings.nameRequired")),
  });
  const queryClient = useQueryClient();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [revoking, setRevoking] = useState<{ id: string; name: string } | null>(
    null,
  );
  const {
    hasMultiple: showOrganization,
    activeOrganizationName,
    organizationName,
  } = useOrganizations();

  const mcpUrl =
    typeof window === "undefined"
      ? "https://app.openseo.so/mcp"
      : `${window.location.origin}/mcp`;

  const apiKeysQuery = useQuery({
    queryKey: ["apiKeys"],
    queryFn: async () => {
      const result = await authClient.apiKey.list();
      if (result.error) {
        throw new Error(
          result.error.message ?? t("settings.loadApiKeysFailed"),
        );
      }
      return result.data.apiKeys.map((key) => ({
        id: key.id,
        name: key.name,
        start: key.start,
        createdAt: new Date(key.createdAt),
        lastRequest: key.lastRequest ? new Date(key.lastRequest) : null,
        organizationId:
          apiKeyMetadataSchema.safeParse(key.metadata).data?.organizationId ??
          null,
      }));
    },
  });

  const createMutation = useMutation({
    mutationFn: async (keyName: string) => {
      const result = await authClient.apiKey.create({ name: keyName });
      if (result.error || !result.data?.key) {
        throw new Error(result.error?.message ?? t("settings.createKeyFailed"));
      }
      return result.data.key;
    },
    onSuccess: (key) => {
      setCreatedKey(key);
      captureClientEvent("mcp:api_key_created");
      void queryClient.invalidateQueries({ queryKey: ["apiKeys"] });
    },
  });

  const revokeMutation = useMutation({
    mutationFn: async (keyId: string) => {
      const result = await authClient.apiKey.delete({ keyId });
      if (result.error) {
        throw new Error(result.error.message ?? t("settings.revokeKeyFailed"));
      }
    },
    onSuccess: () => {
      captureClientEvent("mcp:api_key_revoked");
      toast.success(t("settings.apiKeyRevoked"));
      setRevoking(null);
      void queryClient.invalidateQueries({ queryKey: ["apiKeys"] });
    },
  });

  const form = useAppForm({
    defaultValues: { name: "" },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: createKeySchema },
    onSubmit: async ({ value }) => {
      await createMutation.mutateAsync(value.name.trim());
    },
  });

  const closeCreateModal = () => {
    setIsCreateOpen(false);
    setCreatedKey(null);
    form.reset();
  };

  type ApiKey = NonNullable<typeof apiKeysQuery.data>[number];
  const columns: GridColumn<ApiKey>[] = [
    {
      id: "name",
      header: t("settings.name"),
      width: "minmax(160px, 1fr)",
      cell: (key) => (
        <span className="o-ws-strong">
          {key.name || t("settings.unnamedKey")}
        </span>
      ),
    },
    {
      id: "key",
      header: t("settings.key"),
      width: "120px",
      cell: (key) => (
        <span className="o-ws-mono o-ws-muted" data-ph-mask>
          {key.start || "oseo_"}…
        </span>
      ),
    },
    ...(showOrganization
      ? [
          {
            id: "organization",
            header: t("settings.organization"),
            width: "minmax(120px, 0.8fr)",
            hideBelow: 640,
            cell: (key: ApiKey) => (
              <span className="o-ws-muted">
                {organizationName(key.organizationId) ?? "—"}
              </span>
            ),
          },
        ]
      : []),
    {
      id: "created",
      header: t("settings.created"),
      width: "110px",
      hideBelow: 560,
      cell: (key) => (
        <span className="o-ws-muted">{key.createdAt.toLocaleDateString()}</span>
      ),
    },
    {
      id: "lastUsed",
      header: t("settings.lastUsed"),
      width: "110px",
      cell: (key) => (
        <span className="o-ws-muted">
          {key.lastRequest
            ? key.lastRequest.toLocaleDateString()
            : t("settings.never")}
        </span>
      ),
    },
  ];

  return (
    <Section
      title={t("settings.apiKeys")}
      count={apiKeysQuery.data?.length || undefined}
      description={
        <>
          {t("settings.apiKeysDescription")}{" "}
          <a
            className="o-ws-link"
            href="https://openseo.so/docs/mcp"
            target="_blank"
            rel="noreferrer"
          >
            {t("settings.setupGuide")}
            <ArrowUpRightIcon aria-hidden />
          </a>
        </>
      }
      actions={
        <Btn
          size="sm"
          icon={<PlusIcon aria-hidden />}
          onClick={() => setIsCreateOpen(true)}
        >
          {t("settings.createApiKey")}
        </Btn>
      }
      flush
    >
      {apiKeysQuery.isPending ? (
        <GhostRows rows={2} label={t("settings.loadingApiKeys")} />
      ) : apiKeysQuery.data === undefined ? (
        <LoadError
          error={apiKeysQuery.error}
          fallback={t("settings.loadApiKeysError")}
          onRetry={() => void apiKeysQuery.refetch()}
          retrying={apiKeysQuery.isFetching}
        />
      ) : apiKeysQuery.data.length === 0 ? (
        <SectionMessage
          compact
          icon={KeyIcon}
          title={t("settings.noApiKeys")}
        />
      ) : (
        <DataGrid
          label={t("settings.apiKeys")}
          columns={columns}
          rows={apiKeysQuery.data}
          getRowId={(key) => key.id}
          actionsWidth="48px"
          rowActions={(key) => (
            <button
              type="button"
              className="o-btn o-btn-quiet o-sm o-icon-btn o-ws-quiet-danger"
              aria-label={t("settings.revokeName", {
                name: key.name || t("settings.apiKeys"),
              })}
              title={t("settings.revoke")}
              onClick={() =>
                setRevoking({
                  id: key.id,
                  name: key.name || t("settings.unnamedKey"),
                })
              }
            >
              <TrashIcon aria-hidden />
            </button>
          )}
        />
      )}

      {revoking ? (
        <ConfirmAction
          title={t("settings.revokeTitle", { name: revoking.name })}
          confirmLabel={t("settings.revokeKey")}
          pending={revokeMutation.isPending}
          onClose={() => setRevoking(null)}
          onConfirm={() => revokeMutation.mutate(revoking.id)}
        >
          {t("settings.revokeBody")}
        </ConfirmAction>
      ) : null}

      {isCreateOpen ? (
        createdKey ? (
          <GlassDialog
            title={t("settings.copyNewKey")}
            // The key is shown once, so only Done closes the reveal step.
            busy
            onClose={closeCreateModal}
            description={<>{t("settings.keyShownOnce", { url: mcpUrl })}</>}
          >
            <div className="o-ws-cmd">
              <pre data-ph-mask>
                <code>{createdKey}</code>
              </pre>
              <CopyButton
                value={createdKey}
                successMessage={t("settings.apiKeyCopied")}
                label={t("settings.copyApiKey")}
                variant="quiet"
                iconOnly
              />
            </div>
            <div className="o-dialog-actions">
              <Btn variant="primary" onClick={closeCreateModal}>
                {t("settings.done")}
              </Btn>
            </div>
          </GlassDialog>
        ) : (
          <GlassDialog
            title={t("settings.createKeyTitle")}
            description={
              showOrganization
                ? t("settings.keyWorksIn", {
                    organization: activeOrganizationName ?? "",
                  })
                : undefined
            }
            onClose={closeCreateModal}
            busy={createMutation.isPending}
            size="sm"
          >
            <form.AppForm>
              <form.Form>
                <form.AppField name="name">
                  {(field) => (
                    <field.TextField
                      label={t("settings.name")}
                      placeholder={t("settings.namePlaceholder")}
                      maxLength={MAX_KEY_NAME_LENGTH}
                      required
                      autoFocus
                    />
                  )}
                </form.AppField>
                <div className="o-dialog-actions">
                  <Btn variant="quiet" onClick={closeCreateModal}>
                    {t("common.cancel")}
                  </Btn>
                  <form.Subscribe selector={(state) => state.isSubmitting}>
                    {(isSubmitting) => (
                      <Btn
                        type="submit"
                        variant="primary"
                        pending={isSubmitting}
                      >
                        {t("settings.create")}
                      </Btn>
                    )}
                  </form.Subscribe>
                </div>
              </form.Form>
            </form.AppForm>
          </GlassDialog>
        )
      ) : null}
    </Section>
  );
}
