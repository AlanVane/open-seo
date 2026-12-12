import { useQuery } from "@tanstack/react-query";
import { useId, useRef, useState } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Btn, GlassDialog, Seg } from "@/client/components/optic";
import { organizationContextQueryOptions } from "@/client/features/team/organizationQueries";
import { CommandBlock } from "@/client/features/help/SecretHelpPage";
import { Step } from "@/client/features/every-app/Step";
import { Note, Row, Section } from "@/client/features/settings/optic/layout";
import { hasOrgPermission } from "@/lib/org-permissions";
import {
  MovePhase,
  runMove,
  type MoveState,
} from "@/client/features/every-app/runEveryAppMove";
import { parseTransferCode } from "@/shared/every-app-transfer";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

enum GatewayPath {
  SetUp = "set-up",
  Existing = "existing",
}

/** Settings → Move to Every App, on self-hosted installs, for owners. */
export function MoveToEveryAppSettings() {
  const t = useT();
  const { data: organization, isPending } = useQuery(
    organizationContextQueryOptions(),
  );
  const [open, setOpen] = useState(false);
  // Self-hosted installs nearly always run as the owner, so the section holds
  // its place while the role loads instead of pushing the page down after.
  if (
    !isPending &&
    (!organization ||
      !hasOrgPermission(organization.role, { organization: ["delete"] }))
  ) {
    return null;
  }
  return (
    <Section title={t("everyApp.title")}>
      <Row
        label={t("everyApp.moveTitle")}
        description={
          <>
            {t("everyApp.moveDescription")}{" "}
            <a
              className="o-ws-link"
              href="https://everyapp.com/docs/apps/openseo"
              target="_blank"
              rel="noreferrer"
            >
              {t("everyApp.about")}
              <ArrowUpRightIcon aria-hidden />
            </a>
          </>
        }
      >
        <Btn size="sm" disabled={isPending} onClick={() => setOpen(true)}>
          {t("everyApp.moveTitle")}
        </Btn>
      </Row>
      {open ? <MoveDialog onClose={() => setOpen(false)} /> : null}
    </Section>
  );
}

function MoveDialog({ onClose }: { onClose: () => void }) {
  const t = useT();
  const [path, setPath] = useState(GatewayPath.SetUp);
  const [state, setState] = useState<MoveState>({ status: "idle" });
  const stopped = useRef(false);
  const moving = state.status === "moving";

  const close = () => {
    stopped.current = true;
    onClose();
  };

  return (
    <GlassDialog
      title={t("everyApp.moveTitle")}
      description={t("everyApp.moveDialogDescription")}
      // A click outside or Escape mustn't stop a move halfway.
      busy={moving}
      onClose={close}
      size="lg"
    >
      {state.status === "moving" ? (
        <MoveProgress state={state} />
      ) : state.status === "done" ? (
        <MoveDone origin={state.origin} />
      ) : (
        <>
          <div className="o-ws-fields">
            <p>{t("everyApp.gatewayQuestion")}</p>
            <Seg
              label={t("everyApp.gateway")}
              block
              value={path}
              onChange={setPath}
              options={[
                {
                  value: GatewayPath.SetUp,
                  label: t("everyApp.setUpGateway"),
                },
                {
                  value: GatewayPath.Existing,
                  label: t("everyApp.haveGateway"),
                },
              ]}
            />
          </div>
          {path === GatewayPath.SetUp ? (
            <GatewaySetupSteps onReady={() => setPath(GatewayPath.Existing)} />
          ) : (
            <MoveSteps
              failure={state.status === "failed" ? state.message : null}
              onMove={(code) => {
                stopped.current = false;
                void runMove(code, setState, stopped);
              }}
            />
          )}
        </>
      )}
      <div className="o-dialog-actions">
        <Btn
          variant={state.status === "done" ? "primary" : "quiet"}
          onClick={close}
        >
          {t(
            state.status === "done"
              ? "everyApp.done"
              : moving
                ? "everyApp.stop"
                : "common.cancel",
          )}
        </Btn>
      </div>
    </GlassDialog>
  );
}

function GatewaySetupSteps({ onReady }: { onReady: () => void }) {
  const t = useT();
  return (
    <ol className="o-ws-steps">
      <Step title={t("everyApp.getEveryApp")}>
        <CommandBlock command="npm install -g everyapp@latest" />
      </Step>
      <Step title={t("everyApp.createGateway")}>
        <CommandBlock command="everyapp setup" />
        <p>{t("everyApp.needsPaid")}</p>
      </Step>
      <Step title={t("everyApp.comeBack")}>
        <Btn size="sm" className="o-ws-fit" onClick={onReady}>
          {t("everyApp.gatewayReady")}
        </Btn>
      </Step>
    </ol>
  );
}

function MoveSteps({
  failure,
  onMove,
}: {
  failure: string | null;
  onMove: (code: string) => void;
}) {
  const t = useT();
  const inputId = useId();
  const [code, setCode] = useState("");
  const codeIsValid = parseTransferCode(code) !== null;

  return (
    <ol className="o-ws-steps">
      <Step title={t("everyApp.installOnGateway")}>
        <CommandBlock command="everyapp install https://github.com/every-app/open-seo" />
      </Step>
      <Step title={t("everyApp.makeCode")}>
        <p>{t("everyApp.makeCodeBody")}</p>
      </Step>
      <Step title={<label htmlFor={inputId}>{t("everyApp.pasteCode")}</label>}>
        <form
          className="o-ws-inline-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (codeIsValid) onMove(code);
          }}
        >
          <input
            id={inputId}
            className="o-input"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="https://openseo.yourdomain.com#…"
            autoComplete="off"
            spellCheck={false}
            data-ph-mask
          />
          <Btn type="submit" variant="primary" disabled={!codeIsValid}>
            {t("everyApp.moveMyData")}
          </Btn>
        </form>
        {failure ? <Note tone="bad">{failure}</Note> : null}
      </Step>
    </ol>
  );
}

const PHASE_LABELS: Record<MovePhase, MessageKey> = {
  [MovePhase.Data]: "everyApp.phase.data",
  [MovePhase.Chats]: "everyApp.phase.chats",
  [MovePhase.Files]: "everyApp.phase.files",
};

function MoveProgress({
  state,
}: {
  state: Extract<MoveState, { status: "moving" }>;
}) {
  const t = useT();
  const files = state.phase === MovePhase.Files;
  const share = files
    ? null
    : Math.min(state.done / Math.max(state.total, 1), 1) * 100;
  return (
    <div className="o-ws-progress-block">
      <div className="o-ws-progress-head">
        <span>{t(PHASE_LABELS[state.phase])}</span>
        {files ? (
          <span className="o-ws-faint o-tnum">
            {t("everyApp.filesCount", {
              count: state.done.toLocaleString(),
            })}
          </span>
        ) : null}
      </div>
      <div
        className="o-ws-meter"
        role="progressbar"
        aria-label={t(PHASE_LABELS[state.phase])}
        aria-valuemin={0}
        aria-valuemax={files ? undefined : 100}
        aria-valuenow={share ?? undefined}
        data-indeterminate={files ? "" : undefined}
      >
        <i style={share == null ? undefined : { width: `${share}%` }} />
      </div>
      <p className="o-ws-faint">{t("everyApp.keepOpen")}</p>
    </div>
  );
}

function MoveDone({ origin }: { origin: string }) {
  const t = useT();
  return (
    <div className="o-ws-fields">
      <Note tone="ok">{t("everyApp.success")}</Note>
      <ul className="o-ws-bullets">
        <li>{t("everyApp.reconnectGoogle")}</li>
        <li>{t("everyApp.oldInstall")}</li>
      </ul>
      <a className="o-ws-link" href={origin} target="_blank" rel="noreferrer">
        {t("everyApp.openGateway")}
        <ArrowUpRightIcon aria-hidden />
      </a>
    </div>
  );
}
