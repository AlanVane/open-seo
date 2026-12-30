import {
  ArchiveIcon,
  DotsThreeIcon,
  ChartBarIcon,
  PauseIcon,
  PencilSimpleIcon,
  PlayIcon,
} from "@phosphor-icons/react";
import { useT } from "@/client/i18n/I18nProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/client/components/ui/dropdown-menu";

/** The menu at the end of a prompt or topic row in the tracked prompts table. */
export function PromptActionsMenu({
  label,
  kind,
  paused,
  scheduled,
  pending,
  onEdit,
  onTogglePause,
  excludeFromMetrics,
  onToggleMetrics,
  onArchive,
}: {
  label: string;
  kind: "prompt" | "topic";
  paused: boolean;
  /** Pausing only skips scheduled runs, so it needs a schedule. */
  scheduled: boolean;
  pending: boolean;
  onEdit?: () => void;
  onTogglePause: () => void;
  excludeFromMetrics?: boolean;
  onToggleMetrics?: () => void;
  onArchive: () => void;
}) {
  const t = useT();
  const kindLabel = t(
    kind === "topic" ? "aiVis.kind.topic" : "aiVis.kind.prompt",
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet o-sm o-icon-btn"
            aria-label={label}
          />
        }
      >
        <DotsThreeIcon aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-44">
        {onEdit && (
          <DropdownMenuItem onClick={onEdit}>
            <PencilSimpleIcon />
            {t(kind === "topic" ? "aiVis.renameTopic" : "aiVis.editPrompt")}
          </DropdownMenuItem>
        )}
        {onToggleMetrics && (
          <DropdownMenuItem disabled={pending} onClick={onToggleMetrics}>
            <ChartBarIcon />
            {excludeFromMetrics ? "Include in metrics" : "Exclude from metrics"}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          disabled={pending || (!paused && !scheduled)}
          onClick={onTogglePause}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
          {t(paused ? "aiVis.resumeKind" : "aiVis.pauseKind", {
            kind: kindLabel,
          })}
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          disabled={pending}
          onClick={onArchive}
        >
          <ArchiveIcon />
          {t("aiVis.archiveKind", { kind: kindLabel })}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
