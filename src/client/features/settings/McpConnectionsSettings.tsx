import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TerminalWindowIcon, PlugsIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  ConfirmAction,
  DataGrid,
  type GridColumn,
  SectionMessage,
} from "@/client/components/optic";
import { useOrganizations } from "@/client/features/settings/useOrganizations";
import { captureClientEvent } from "@/client/lib/posthog";
import {
  listMcpConnections,
  revokeMcpConnection,
} from "@/serverFunctions/mcp-connections";
import { GhostRows, LoadError, Section } from "./optic/layout";
import { useT } from "@/client/i18n/I18nProvider";

type McpConnection = Awaited<ReturnType<typeof listMcpConnections>>[number];

export function McpConnectionsSettings() {
  const t = useT();
  const queryClient = useQueryClient();
  const [disconnecting, setDisconnecting] = useState<McpConnection | null>(
    null,
  );
  const { hasMultiple: showOrganization, organizationName } =
    useOrganizations();

  const connectionsQuery = useQuery({
    queryKey: ["mcpConnections"],
    queryFn: () => listMcpConnections(),
  });

  const disconnectMutation = useMutation({
    mutationFn: (connection: McpConnection) =>
      revokeMcpConnection({
        data:
          connection.kind === "oauth"
            ? { kind: "oauth", grantId: connection.id }
            : {
                kind: "stripe",
                organizationId: connection.organizationId,
                stripeAccountId: connection.stripeAccountId,
              },
      }),
    onSuccess: (_, connection) => {
      captureClientEvent("mcp:connection_revoked", { kind: connection.kind });
      toast.success(t("settings.agentDisconnected"));
      setDisconnecting(null);
      void queryClient.invalidateQueries({ queryKey: ["mcpConnections"] });
    },
  });

  const columns: GridColumn<McpConnection>[] = [
    {
      id: "client",
      header: t("settings.client"),
      width: "minmax(180px, 1fr)",
      cell: (connection) => (
        <span className="o-ws-strong">{connection.clientName}</span>
      ),
    },
    ...(showOrganization
      ? [
          {
            id: "organization",
            header: t("settings.organization"),
            width: "minmax(140px, 0.8fr)",
            hideBelow: 560,
            cell: (connection: McpConnection) => (
              <span className="o-ws-muted">
                {organizationName(connection.organizationId) ?? "—"}
              </span>
            ),
          },
        ]
      : []),
    {
      id: "connected",
      header: t("settings.connected"),
      width: "120px",
      cell: (connection) => (
        <span className="o-ws-muted">
          {new Date(connection.createdAt).toLocaleDateString()}
        </span>
      ),
    },
  ];

  return (
    <Section
      title={t("settings.connectedAgents")}
      count={connectionsQuery.data?.length || undefined}
      description={t("settings.connectedAgentsDescription")}
      flush
    >
      {connectionsQuery.isPending ? (
        <GhostRows rows={2} label={t("settings.loadingAgents")} />
      ) : connectionsQuery.data === undefined ? (
        <LoadError
          error={connectionsQuery.error}
          fallback={t("settings.loadAgentsError")}
          onRetry={() => void connectionsQuery.refetch()}
          retrying={connectionsQuery.isFetching}
        />
      ) : connectionsQuery.data.length === 0 ? (
        <SectionMessage
          compact
          icon={TerminalWindowIcon}
          title={t("settings.noAgents")}
        >
          {t("settings.agentsAppear")}
        </SectionMessage>
      ) : (
        <DataGrid
          label={t("settings.connectedAgents")}
          columns={columns}
          rows={connectionsQuery.data}
          getRowId={(connection) => connection.id}
          actionsWidth="48px"
          rowActions={(connection) => (
            <button
              type="button"
              className="o-btn o-btn-quiet o-sm o-icon-btn o-ws-quiet-danger"
              aria-label={t("settings.disconnectName", {
                name: connection.clientName,
              })}
              title={t("settings.disconnect")}
              onClick={() => setDisconnecting(connection)}
            >
              <PlugsIcon aria-hidden />
            </button>
          )}
        />
      )}

      {disconnecting ? (
        <ConfirmAction
          title={t("settings.disconnectTitle", {
            name: disconnecting.clientName,
          })}
          confirmLabel={t("settings.disconnect")}
          pending={disconnectMutation.isPending}
          onClose={() => setDisconnecting(null)}
          onConfirm={() => disconnectMutation.mutate(disconnecting)}
        >
          {t(
            disconnecting.kind === "oauth"
              ? "settings.disconnectOauth"
              : "settings.disconnectStripe",
          )}
        </ConfirmAction>
      ) : null}
    </Section>
  );
}
