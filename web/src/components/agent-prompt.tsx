import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { APP_ORIGIN } from "@/lib/app-url";
import type { SiteLocale } from "@/lib/site-i18n";
import { useSiteLocale } from "@/lib/use-site-locale";
import {
  agentUpdatePrompt,
  getAgentSetupPrompt,
} from "../../../src/client/features/ai-mcp/agentSetupPrompt";

const COPY: Record<SiteLocale, { setup: string; update: string }> = {
  en: { setup: "Setup prompt", update: "Update prompt" },
  "zh-cn": { setup: "设置提示词", update: "更新提示词" },
};

export function AgentPrompt({ kind }: { kind: "setup" | "update" }) {
  const copy = COPY[useSiteLocale()];
  const prompt =
    kind === "setup" ? getAgentSetupPrompt(APP_ORIGIN) : agentUpdatePrompt;

  return (
    <CodeBlock
      title={kind === "setup" ? copy.setup : copy.update}
      viewportProps={{ className: "max-h-64" }}
    >
      <Pre className="whitespace-pre-wrap px-4">
        <code>{prompt}</code>
      </Pre>
    </CodeBlock>
  );
}
