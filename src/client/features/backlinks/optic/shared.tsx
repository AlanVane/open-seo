import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import { safeHttpUrl } from "@/shared/safe-url";
import type { BacklinksTab } from "@/types/schemas/backlinks";
import type { MessageKey } from "@/shared/i18n/messages";

type Translate = (
  key: MessageKey,
  params?: Record<string, string | number>,
) => string;

/** What one row of each view is, for counts, exports and messages. */
const ROW_NOUN: Record<
  BacklinksTab | "allLinks",
  { one: MessageKey; many: MessageKey }
> = {
  backlinks: {
    one: "bl.noun.linkingDomain.one",
    many: "bl.noun.linkingDomain.many",
  },
  allLinks: { one: "bl.noun.link.one", many: "bl.noun.link.many" },
  domains: {
    one: "bl.noun.referringDomain.one",
    many: "bl.noun.referringDomain.many",
  },
  pages: { one: "bl.noun.page.one", many: "bl.noun.page.many" },
};

export function rowNoun(tab: BacklinksTab, allLinks: boolean, t: Translate) {
  const keys = ROW_NOUN[tab === "backlinks" && allLinks ? "allLinks" : tab];
  return { one: t(keys.one), many: t(keys.many) };
}

export function plural(count: number, noun: { one: string; many: string }) {
  return count === 1 ? noun.one : noun.many;
}

/** A quiet row button that opens a page from the provider's data, http(s) only. */
export function OpenLink({
  url,
  label,
}: {
  url: string | null;
  label: string;
}) {
  const safe = url ? safeHttpUrl(url) : null;
  if (!safe) return null;
  return (
    <a
      className="o-btn o-btn-quiet o-sm o-icon-btn"
      href={safe}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      tabIndex={-1}
    >
      <ArrowSquareOutIcon aria-hidden />
    </a>
  );
}
