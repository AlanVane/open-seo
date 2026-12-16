import { formatRelativeTime } from "@/client/lib/relative-time";
import { getClientT } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";
import type { ContextAuthor } from "@/types/schemas/projectContext";

const AUTHOR_KEYS: Record<ContextAuthor, MessageKey> = {
  user: "context.author.user",
  agent: "context.author.agent",
  mcp: "context.author.mcp",
};

/** "Updated by you · 2 hours ago": who last wrote a piece of context. */
export function provenance(by: ContextAuthor, at?: string): string {
  const t = getClientT();
  const author = t(AUTHOR_KEYS[by]);
  return at
    ? t("context.provenance.updatedBy", {
        author,
        when: formatRelativeTime(at),
      })
    : t("context.provenance.addedBy", { author });
}
