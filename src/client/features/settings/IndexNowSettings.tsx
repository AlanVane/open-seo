import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { Btn, btnClass, GlassDialog } from "@/client/components/optic";
import { IntegrationRow } from "@/client/features/integrations/IntegrationRow";
import {
  IndexNowSteps,
  isKeyFileProblem,
  isVerified,
  type KeyFileHost,
} from "@/client/features/settings/IndexNowSteps";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import {
  checkIndexNowKeyFiles,
  getIndexNowSetup,
  setUpIndexNow,
} from "@/serverFunctions/indexnow";
import { useT } from "@/client/i18n/I18nProvider";

/** The key file's state in one line, for the row. */
function keyFileSummary(hosts: KeyFileHost[] | undefined) {
  if (!hosts) return "Couldn't check your key file";
  if (hosts.some((host) => host.status === "missing"))
    return "Key file not found on your site";
  if (hosts.some((host) => isKeyFileProblem(host.status)))
    return "Key file isn't set up correctly";
  return isVerified(hosts) ? "Key file found" : "Couldn't check your key file";
}

const PITCH = "Tell Bing about new and updated pages as soon as you publish.";

const indexNowSetupKey = (projectId: string) => ["indexnow-setup", projectId];

/**
 * IndexNow tells Bing and the other participating engines which pages
 * changed. The site proves ownership by hosting the project's key file.
 */
export function IndexNowSettings({ projectId }: { projectId: string }) {
  const t = useT();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const setupQuery = useQuery({
    queryKey: indexNowSetupKey(projectId),
    queryFn: () => getIndexNowSetup({ data: { projectId } }),
    // Website edits elsewhere don't invalidate this, so refetch on each visit.
    staleTime: 0,
  });
  const setUpMutation = useMutation({
    mutationFn: () => setUpIndexNow({ data: { projectId } }),
    onSuccess: (setup) => {
      queryClient.setQueryData(indexNowSetupKey(projectId), setup);
      setOpen(true);
    },
  });

  const setup = setupQuery.data;
  const hasKey = Boolean(setup?.domain && setup.key);
  const keyFilesQuery = useQuery({
    queryKey: ["indexnow-key-files", projectId],
    queryFn: () => checkIndexNowKeyFiles({ data: { projectId } }),
    enabled: hasKey,
  });
  const hosts = keyFilesQuery.data?.hosts;

  const row = {
    id: "indexnow",
    logo: <PaperPlaneTiltIcon aria-hidden />,
    name: "IndexNow",
  };
  if (!setup)
    return (
      <IntegrationRow
        {...row}
        loading={setupQuery.isPending}
        problem={setupQuery.isError}
        detail={
          setupQuery.isError
            ? getStandardErrorMessage(
                setupQuery.error,
                t("settings.indexNowLoadError"),
              )
            : PITCH
        }
      >
        <Btn
          size="sm"
          pending={setupQuery.isFetching}
          onClick={() => void setupQuery.refetch()}
        >
          Retry
        </Btn>
      </IntegrationRow>
    );
  const { domain, key } = setup;
  if (!domain)
    return (
      <IntegrationRow {...row} detail={t("settings.addWebsiteFirst")}>
        <Link
          to="/p/$projectId/settings"
          params={{ projectId }}
          className={btnClass("secondary", "sm")}
        >
          {t("settings.generalSettings")}
        </Link>
      </IntegrationRow>
    );
  if (!key)
    return (
      <IntegrationRow {...row} detail={PITCH}>
        <Btn
          size="sm"
          pending={setUpMutation.isPending}
          onClick={() => setUpMutation.mutate()}
        >
          {t("settings.setUpIndexNow")}
        </Btn>
      </IntegrationRow>
    );

  const problem = Boolean(hosts?.some((host) => isKeyFileProblem(host.status)));
  return (
    <>
      <IntegrationRow
        {...row}
        loading={keyFilesQuery.isPending}
        problem={problem}
        detail={
          keyFilesQuery.isPending
            ? "Checking your key file…"
            : keyFileSummary(hosts)
        }
      >
        <Btn size="sm" onClick={() => setOpen(true)}>
          {problem ? "Finish setup" : "Submit pages"}
        </Btn>
      </IntegrationRow>
      {open ? (
        <GlassDialog
          title="IndexNow"
          description={t("settings.indexNowDescription")}
          size="lg"
          closeButton
          onClose={() => setOpen(false)}
        >
          <IndexNowSteps
            projectId={projectId}
            domain={domain}
            indexNowKey={key}
            hosts={hosts}
            isChecking={keyFilesQuery.isFetching}
            onCheck={() => void keyFilesQuery.refetch()}
          />
        </GlassDialog>
      ) : null}
    </>
  );
}
