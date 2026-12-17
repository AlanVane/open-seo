import { useSiteLocale } from "@/lib/use-site-locale";

type RunSkillCalloutProps = {
  command: string;
};

const COPY = {
  en: "Run this skill in your agent",
  "zh-cn": "在你的智能体中运行这个技能",
} as const;

export function RunSkillCallout({ command }: RunSkillCalloutProps) {
  const locale = useSiteLocale();
  const slashCommand = command.startsWith("/") ? command : `/${command}`;

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card">
      <div className="flex items-center gap-1.5 border-b border-fd-border px-4 py-2">
        <span className="size-2 rounded-full bg-fd-muted-foreground/30" />
        <span className="size-2 rounded-full bg-fd-muted-foreground/30" />
        <span className="size-2 rounded-full bg-fd-muted-foreground/30" />
        <span className="ml-2 text-xs font-medium text-fd-muted-foreground">
          {COPY[locale]}
        </span>
      </div>
      <div className="flex items-center gap-3 p-4">
        <span className="font-mono text-sm text-fd-muted-foreground">&gt;</span>
        <code className="font-mono text-base font-semibold text-fd-foreground">
          {slashCommand}
        </code>
      </div>
    </div>
  );
}
