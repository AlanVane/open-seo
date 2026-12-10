import {
  ArrowSquareOutIcon,
  ChatCenteredIcon,
  ArrowClockwiseIcon,
} from "@phosphor-icons/react";
import { Button } from "@/client/components/ui/button";
import { safeHttpUrl } from "@/shared/safe-url";
import type { SearchConsoleData } from "@/shared/mcp-contracts";
import type { WidgetHost } from "./host";
import { useT } from "@/client/i18n/I18nProvider";

export function SearchConsoleConnection({
  host,
  data,
}: {
  host: WidgetHost;
  data: SearchConsoleData;
}) {
  const t = useT();
  const input = host.snapshot!.context.arguments;
  const busy = host.busy;
  const conversation = host.conversation;
  const connectUrl = safeHttpUrl(data.connectUrl);
  const setupUrl = safeHttpUrl(data.setupDocsUrl);
  const connection = data.reason === "not_connected" || data.connectionRequired;
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div>
        <h1 className="text-xl font-semibold">
          {t(
            setupUrl
              ? "ui.widgetSetupTitle"
              : connection
                ? "ui.widgetConnectTitle"
                : "ui.widgetLoadFailedTitle",
          )}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {setupUrl
            ? t("ui.widgetSetupBody")
            : connection
              ? t("ui.widgetConnectBody")
              : host.snapshot?.text}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {(connectUrl || setupUrl) && (
          <Button
            disabled={busy}
            onClick={() => host.open((setupUrl ?? connectUrl)!)}
          >
            {t(
              setupUrl
                ? "ui.widgetSetupInstructions"
                : connection
                  ? "ui.widgetConnectInOpenseo"
                  : "ui.widgetCheckInOpenseo",
            )}
            <ArrowSquareOutIcon />
          </Button>
        )}
        <Button
          variant="outline"
          pending={busy}
          onClick={() => host.call(host.snapshot!.context)}
        >
          <ArrowClockwiseIcon />
          {t(connection ? "ui.widgetCheckConnection" : "ui.tryAgain")}
        </Button>
      </div>
      {conversation && (
        <div className="border-t border-border pt-4">
          <Button
            variant="outline"
            disabled={busy}
            onClick={() =>
              conversation.ask(
                "Help me research Google search results for this OpenSEO project. Ask me which keyword and market to use first.",
                { projectId: input.projectId },
              )
            }
          >
            <ChatCenteredIcon />
            {t("ui.widgetResearchKeyword")}
          </Button>
        </div>
      )}
    </section>
  );
}
