import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { WarningIcon } from "@phosphor-icons/react";
import { Spinner } from "@/client/components/optic";
import { usesBetterAuthClient } from "@/lib/auth-mode";
import { useT } from "@/client/i18n/I18nProvider";
import {
  getWorkspaceMergeStatus,
  mergeLegacyWorkspaces,
} from "@/serverFunctions/workspace";

// Shown on self-hosted Cloudflare Access deployments that still have per-user
// workspaces from before the shared workspace existed. The server decides
// visibility (AUTH_MODE is a runtime var there); hosted builds skip the query
// entirely since the mode is known at build time.
export function WorkspaceMergeBanner() {
  const t = useT();
  const queryClient = useQueryClient();

  const statusQuery = useQuery({
    queryKey: ["workspaceMergeStatus"],
    queryFn: () => getWorkspaceMergeStatus(),
    enabled: !usesBetterAuthClient(),
  });

  const mergeMutation = useMutation({
    mutationFn: () => mergeLegacyWorkspaces(),
    onSuccess: ({ mergedWorkspaces }) => {
      toast.success(
        t(
          mergedWorkspaces === 1
            ? "dashboard.merge.successOne"
            : "dashboard.merge.successMany",
          { count: mergedWorkspaces },
        ),
      );
      // The merge changes projects, connections, and the banner's own status —
      // refetch everything rather than enumerating keys.
      void queryClient.invalidateQueries();
    },
  });

  if (!statusQuery.data || statusQuery.data.legacyWorkspaceCount === 0) {
    return null;
  }

  return (
    <section
      className="o-panel o-thick o-cast o-dash-merge"
      role="region"
      aria-label={t("dashboard.merge.aria")}
    >
      <span className="o-dash-merge-ic">
        <WarningIcon aria-hidden />
      </span>
      <div>
        <p>{t("dashboard.merge.body")}</p>
        <button
          type="button"
          className="o-btn o-btn-primary o-sm"
          disabled={mergeMutation.isPending}
          onClick={() => mergeMutation.mutate()}
        >
          {mergeMutation.isPending ? <Spinner size="xs" /> : null}
          {mergeMutation.isPending
            ? t("dashboard.merge.migrating")
            : t("dashboard.merge.migrate")}
        </button>
      </div>
    </section>
  );
}
