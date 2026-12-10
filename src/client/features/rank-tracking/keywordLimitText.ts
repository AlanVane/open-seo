import { getClientT } from "@/client/i18n/getClientT";
import {
  MAX_KEYWORDS_PER_CONFIG,
  PRO_KEYWORDS_PER_CONFIG,
} from "@/shared/rank-tracking";

const count = (value: number) => value.toLocaleString();

/** What to say when a tracker is full, in the reader's language. */
export function keywordLimitText(limit: number) {
  const t = getClientT();
  const reached = t("ui.keywordLimitReached", { limit: count(limit) });
  if (limit < PRO_KEYWORDS_PER_CONFIG)
    return `${reached} ${t("ui.keywordLimitPro", {
      pro: count(PRO_KEYWORDS_PER_CONFIG),
      max: count(MAX_KEYWORDS_PER_CONFIG),
    })}`;
  if (limit < MAX_KEYWORDS_PER_CONFIG)
    return `${reached} ${t("ui.keywordLimitMax", {
      max: count(MAX_KEYWORDS_PER_CONFIG),
    })}`;
  return reached;
}
