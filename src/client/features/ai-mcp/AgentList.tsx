import {
  ClaudeIcon,
  GrokIcon,
  HermesIcon,
  OpenAIIcon,
  OpenClawIcon,
} from "./AgentIcons";
import { useT } from "@/client/i18n/I18nProvider";

const AGENTS = [
  { name: "Claude Code", Icon: ClaudeIcon },
  { name: "ChatGPT", Icon: OpenAIIcon },
  { name: "Grok Bot", Icon: GrokIcon },
  { name: "Hermes", Icon: HermesIcon },
  { name: "OpenClaw", Icon: OpenClawIcon },
];

export function AgentList() {
  const t = useT();
  return (
    <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      {AGENTS.map(({ name, Icon }) => (
        <li
          key={name}
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Icon className="size-4" />
          {name}
        </li>
      ))}
      <li className="text-xs text-muted-foreground">
        {t("onboarding.agent.anyClient")}
      </li>
    </ul>
  );
}
