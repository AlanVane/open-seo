import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Step } from "@/client/features/every-app/Step";
import { Btn, CopyButton, GlassDialog } from "@/client/components/optic";
import { Note, Row } from "@/client/features/settings/optic/layout";
import { organizationContextQueryOptions } from "@/client/features/team/organizationQueries";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { hasOrgPermission } from "@/lib/org-permissions";
import { createEveryAppTransferCode } from "@/serverFunctions/everyAppTransfer";
import { version } from "../../../../package.json";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * The Import from self-hosted OpenSEO row in Settings → Every App, for owners
 * and admins: the transfer code a self-hosted OpenSEO pastes into its Move to
 * Every App dialog.
 */
export function ImportFromSelfHosted() {
  const t = useT();
  const { data: organization } = useQuery(organizationContextQueryOptions());
  const [open, setOpen] = useState(false);
  if (
    !organization ||
    !hasOrgPermission(organization.role, { organization: ["update"] })
  ) {
    return null;
  }
  return (
    <Row
      label={t("everyApp.importLabel")}
      description={t("everyApp.importDescription")}
    >
      <Btn size="sm" onClick={() => setOpen(true)}>
        {t("everyApp.import")}
      </Btn>
      {open ? <ImportDialog onClose={() => setOpen(false)} /> : null}
    </Row>
  );
}

function ImportDialog({ onClose }: { onClose: () => void }) {
  const t = useT();
  const createCode = useMutation({
    mutationFn: () => createEveryAppTransferCode(),
  });
  const code = createCode.data?.code;
  // The server makes no code while another move is still sending.
  const moveRunning = createCode.data === null;
  return (
    <GlassDialog
      title={t("everyApp.importLabel")}
      description={t("everyApp.importDialogDescription")}
      onClose={onClose}
    >
      <ol className="o-ws-steps">
        <Step title={t("everyApp.updateSelfHosted", { version })} />
        <Step title={t("everyApp.createCode")} done={Boolean(code)}>
          {code ? (
            <>
              <div className="o-ws-cmd">
                <pre data-ph-mask>
                  <code>{code}</code>
                </pre>
                <CopyButton
                  value={code}
                  successMessage={t("everyApp.transferCodeCopied")}
                  label={t("everyApp.copyTransferCode")}
                  variant="quiet"
                  iconOnly
                />
              </div>
              <p>{t("everyApp.worksOnce")}</p>
            </>
          ) : (
            <Btn
              size="sm"
              className="o-ws-fit"
              pending={createCode.isPending}
              onClick={() => createCode.mutate()}
            >
              {t("everyApp.createCodeButton")}
            </Btn>
          )}
          {moveRunning ? (
            <Note tone="bad">{t("everyApp.moveRunning")}</Note>
          ) : null}
          {createCode.isError ? (
            <Note tone="bad">{getStandardErrorMessage(createCode.error)}</Note>
          ) : null}
        </Step>
        <Step title={t("everyApp.pasteInSelfHosted")}>
          <p>{t("everyApp.settingsPath")}</p>
        </Step>
      </ol>
      <div className="o-dialog-actions">
        <Btn variant={code ? "primary" : "quiet"} onClick={onClose}>
          {t(code ? "everyApp.done" : "common.cancel")}
        </Btn>
      </div>
    </GlassDialog>
  );
}
