import { useT } from "@/client/i18n/I18nProvider";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/client/components/ui/tooltip";

/**
 * Marks a number that covers the whole domain under a URL scope, so a
 * page-scoped lookup never reads as if the number belonged to that page.
 */
export function DomainLevelBadge({ tooltip }: { tooltip: string }) {
  const t = useT();
  return (
    <Tooltip>
      <TooltipTrigger
        delay={150}
        render={<button type="button" className="bl-domain-tag" />}
      >
        {t("aiBrand.wholeDomain")}
      </TooltipTrigger>
      <TooltipContent className="max-w-72">{tooltip}</TooltipContent>
    </Tooltip>
  );
}
