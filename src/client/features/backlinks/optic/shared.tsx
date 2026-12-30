import { copyLines } from "@/client/components/optic";
import {
  ArrowSquareOutIcon,
  MagnifyingGlassIcon,
  CopyIcon,
} from "@phosphor-icons/react";
import { safeHttpUrl } from "@/shared/safe-url";
import type { BacklinksTab } from "@/types/schemas/backlinks";
import type { MessageKey } from "@/shared/i18n/messages";
import { useT } from "@/client/i18n/I18nProvider";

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

const ROW_NOUN_FALLBACK: Record<
  BacklinksTab | "allLinks",
  { one: string; many: string }
> = {
  backlinks: { one: "linking domain", many: "linking domains" },
  allLinks: { one: "link", many: "links" },
  domains: { one: "referring domain", many: "referring domains" },
  pages: { one: "page", many: "pages" },
};

export function rowNoun(tab: BacklinksTab, allLinks: boolean, t?: Translate) {
  const key = tab === "backlinks" && allLinks ? "allLinks" : tab;
  const keys = ROW_NOUN[key];
  return t ? { one: t(keys.one), many: t(keys.many) } : ROW_NOUN_FALLBACK[key];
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

export function LookUpButton({
  domain,
  onLookUp,
}: {
  domain: string;
  onLookUp: (domain: string) => void;
}) {
  const t = useT();
  return (
    <button
      type="button"
      className="o-btn o-btn-quiet o-sm o-icon-btn"
      aria-label={t("bl.lookUpSiteLinks", { domain })}
      title={t("bl.lookUpSiteTitle")}
      tabIndex={-1}
      onClick={() => onLookUp(domain)}
    >
      <MagnifyingGlassIcon aria-hidden />
    </button>
  );
}

export function PageActions({ page }: { page: string }) {
  const t = useT();
  return (
    <>
      <button
        type="button"
        className="o-btn o-btn-quiet o-sm o-icon-btn"
        aria-label={t("bl.copyUrl")}
        title={t("bl.copyUrl")}
        tabIndex={-1}
        onClick={() =>
          void copyLines([page], {
            one: t("bl.noun.url.one"),
            many: t("bl.noun.url.many"),
          })
        }
      >
        <CopyIcon aria-hidden />
      </button>
      <OpenLink url={page} label={t("bl.openPage")} />
    </>
  );
}
