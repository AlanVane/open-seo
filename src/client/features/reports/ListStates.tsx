import { Link } from "@tanstack/react-router";
import {
  CopyIcon,
  LayoutIcon,
  ChatCenteredTextIcon,
  PlugIcon,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { copyText } from "@/client/lib/clipboard";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

/** Prompts that make an agent write and save a report. */
const PROMPTS: { text: MessageKey; note: MessageKey }[] = [
  {
    text: "reports.start.promptAudit",
    note: "reports.start.noteAudit",
  },
  {
    text: "reports.start.promptCompetitor",
    note: "reports.start.noteCompetitor",
  },
  {
    text: "reports.start.promptKeywords",
    note: "reports.start.noteKeywords",
  },
];

/** No reports yet: how they get here, and the prompts that make one. */
export function ReportsStart({ projectId }: { projectId: string }) {
  const t = useT();
  const copy = async (text: string) => {
    try {
      await copyText(text);
      toast.success(t("reports.promptCopied"));
    } catch {
      toast.error(t("common.copyError"));
    }
  };
  return (
    <div className="o-start o-rp-start">
      <section className="o-panel o-thick o-cast" aria-labelledby="ask-title">
        <div className="o-sub-head">
          <h2 className="o-sub-title o-rp-sub" id="ask-title">
            <ChatCenteredTextIcon aria-hidden />
            {t("reports.startTitle")}
          </h2>
        </div>
        <ul className="o-tiles">
          {PROMPTS.map((prompt) => (
            <li key={prompt.text}>
              <button
                type="button"
                className="o-tile o-rp-prompt"
                title={t("reports.copyPromptTitle")}
                onClick={() => void copy(t(prompt.text))}
              >
                <ChatCenteredTextIcon aria-hidden />
                <span className="o-tile-main">
                  <b>{t(prompt.text)}</b>
                  <small>{t(prompt.note)}</small>
                </span>
                <CopyIcon className="o-rp-copy" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section
        className="o-panel o-thick o-cast o-rp-connect"
        aria-labelledby="connect-title"
      >
        <div className="o-sub-head">
          <h2 className="o-sub-title o-rp-sub" id="connect-title">
            <PlugIcon aria-hidden />
            {t("reports.connectTitle")}
          </h2>
        </div>
        <p className="o-rp-lede">{t("reports.connectBody")}</p>
        <div className="o-rp-actions">
          <Link className="o-btn o-btn-primary" to="/ai">
            {t("reports.setupAgent")}
          </Link>
        </div>
        <div className="o-rp-aside">
          <h3 className="o-sub-title o-rp-sub">
            <LayoutIcon aria-hidden />
            {t("reports.templatesTitle")}
          </h3>
          <p className="o-rp-lede">{t("reports.templatesBody")}</p>
          <div className="o-rp-actions">
            <Link
              className="o-btn o-btn-secondary o-sm"
              to="/p/$projectId/reports/templates"
              params={{ projectId }}
            >
              {t("reports.createTemplate")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
