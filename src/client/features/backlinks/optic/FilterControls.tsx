import { useId, useState, type ReactNode } from "react";
import { MinusIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
  FilterChip,
  RangeFilter,
  FilterSheet,
  Seg,
  Switch,
} from "@/client/components/optic";
import { DEFAULT_BACKLINKS_SPAM_THRESHOLD } from "@/types/schemas/backlinks";
import { countFilterConditions } from "../backlinksFilterTypes";
import { filterChips, scaleProps, type FilterGroup } from "./filterGroups";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

/**
 * Applied filters as chips, and the Filter button that edits them in a sheet;
 * the caller places the two, so the button never moves as chips come and go.
 * The sheet edits a draft and applies when it closes, so the table never
 * changes under it. Only server-side filters have a condition budget.
 */
export function FilterControls<T extends Record<string, string>>({
  nounKey,
  groups,
  values,
  empty,
  limit,
  spamThreshold = DEFAULT_BACKLINKS_SPAM_THRESHOLD,
  spamHidden,
  onApply,
  children,
}: {
  /** What the rows are, for the sheet's title. */
  nounKey: MessageKey;
  groups: FilterGroup<T>[];
  /** The applied filters. */
  values: T;
  empty: T;
  /** The most conditions one request can carry, given the spam switch. */
  limit?: (spamHidden: boolean) => number;
  spamThreshold?: number;
  spamHidden?: boolean;
  onApply: (next: T, spamHidden: boolean) => void;
  /** Lays out the Filter button and the applied filters' chips. */
  children: (parts: { button: ReactNode; chips: ReactNode }) => ReactNode;
}) {
  const t = useT();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<T>(values);
  const [draftSpam, setDraftSpam] = useState(spamHidden ?? false);
  const chips = filterChips(groups, values, t);
  const used = countFilterConditions(draft);
  const max = limit?.(draftSpam);
  const over = max === undefined ? 0 : used - max;
  const changed =
    draftSpam !== (spamHidden ?? false) ||
    Object.keys(empty).some((key) => draft[key] !== values[key]);

  const openSheet = () => {
    setDraft(values);
    setDraftSpam(spamHidden ?? false);
    // Bring the table up under the search bar first, so the sheet opens below
    // its button with the table in view.
    document
      .querySelector(".o-results")
      ?.scrollIntoView({ block: "start", behavior: "instant" });
    setOpen(true);
  };
  // Closing applies the draft. Over the budget the request would fail, so the
  // sheet stays open and says what to remove.
  const close = () => {
    if (over > 0) return;
    if (changed) onApply(draft, draftSpam);
    setOpen(false);
  };
  const patch = (next: Record<string, string>) =>
    setDraft((current) => ({ ...current, ...next }));

  const spam =
    spamHidden === undefined ? null : (
      <ToggleRow
        id={id}
        label={t("bl.hideSpam")}
        help={t("bl.spamThreshold", { threshold: spamThreshold })}
        checked={draftSpam}
        onChange={setDraftSpam}
      />
    );
  const button = (
    <FilterSheet
      open={open}
      onOpen={openSheet}
      onClose={close}
      active={chips.length}
      className="o-area-backlinks bl-filter-pop"
    >
      <div className="o-pop-h">
        <b>{t("bl.filterTitle", { noun: t(nounKey) })}</b>
      </div>
      <div className="o-filter-body">
        {groups.map((group) => (
          <Group
            key={group.kind === "range" ? group.min : group.kind}
            group={group}
            draft={draft}
            patch={patch}
            spam={spam}
          />
        ))}
        {spam &&
        !groups.some(
          (group) => group.kind === "links" || group.kind === "follow",
        ) ? (
          <div className="o-fgroup">{spam}</div>
        ) : null}
      </div>
      <div className="o-filter-foot">
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          disabled={used === 0 && !draftSpam}
          onClick={() => {
            setDraft(empty);
            setDraftSpam(false);
          }}
        >
          {t("bl.clearAll")}
        </button>
        {max !== undefined ? <BudgetNote used={used} max={max} /> : <span />}
        <button
          type="button"
          className="o-btn o-btn-primary o-sm"
          disabled={over > 0}
          onClick={close}
        >
          {t(changed ? "bl.apply" : "bl.done")}
        </button>
      </div>
    </FilterSheet>
  );
  const chipList =
    spamHidden || chips.length > 0 ? (
      <>
        {spamHidden ? (
          <FilterChip
            value={t("bl.spamHidden")}
            onEdit={openSheet}
            onRemove={() => onApply(values, false)}
            removeLabel={t("bl.showSpamToo")}
          />
        ) : null}
        {chips.map((chip) => (
          <FilterChip
            key={chip.id}
            name={chip.name}
            value={chip.value}
            onEdit={openSheet}
            removeLabel={t("common.removeFilter", {
              name: (chip.name || chip.value).toLowerCase(),
            })}
            onRemove={() =>
              onApply(
                {
                  ...values,
                  ...Object.fromEntries(chip.keys.map((key) => [key, ""])),
                },
                spamHidden ?? false,
              )
            }
          />
        ))}
      </>
    ) : null;
  return children({ button, chips: chipList });
}

/**
 * The provider takes a limited number of filter conditions per request, and
 * each word and each range is one. Quiet until it matters.
 */
function BudgetNote({ used, max }: { used: number; max: number }) {
  const t = useT();
  const over = used - max;
  if (over > 0) {
    return (
      <span className="bl-budget bl-bad" role="status">
        {t("bl.budgetOver", { count: over, max })}
      </span>
    );
  }
  if (used > 0 && max - used <= 1) {
    return (
      <span className="bl-budget" role="status">
        {t(max - used === 0 ? "bl.budgetNone" : "bl.budgetOne")}
      </span>
    );
  }
  return <span className="bl-budget" />;
}

function Group<T extends Record<string, string>>({
  group,
  draft,
  patch,
  spam,
}: {
  group: FilterGroup<T>;
  draft: T;
  patch: (next: Record<string, string>) => void;
  spam: ReactNode;
}) {
  const t = useT();
  const id = useId();
  if (group.kind === "terms") {
    const set =
      draft[group.include].trim() !== "" || draft[group.exclude].trim() !== "";
    return (
      <div className="o-fgroup">
        <div className="o-fgroup-h">
          <b>{t(group.what)}</b>
          <span className="o-hint">{t("bl.separateCommas")}</span>
          {set ? (
            <button
              type="button"
              onClick={() =>
                patch({ [group.include]: "", [group.exclude]: "" })
              }
            >
              {t("common.clear")}
            </button>
          ) : null}
        </div>
        <div className="o-terms">
          <label>
            <span>{t("bl.containsAny")}</span>
            <span className="o-field">
              <MagnifyingGlassIcon aria-hidden />
              <input
                value={draft[group.include]}
                placeholder={t(group.includePlaceholder)}
                onChange={(event) =>
                  patch({ [group.include]: event.target.value })
                }
              />
            </span>
          </label>
          <label>
            <span>{t("bl.containsNone")}</span>
            <span className="o-field">
              <MinusIcon aria-hidden />
              <input
                value={draft[group.exclude]}
                placeholder={t(group.excludePlaceholder)}
                onChange={(event) =>
                  patch({ [group.exclude]: event.target.value })
                }
              />
            </span>
          </label>
        </div>
      </div>
    );
  }
  if (group.kind === "range") {
    return (
      <RangeFilter
        title={t(group.title)}
        {...scaleProps(group.scale)}
        min={draft[group.min]}
        max={draft[group.max]}
        presets={group.presets.map((preset) => ({
          ...preset,
          label: t(preset.label),
        }))}
        onChange={(min, max) => patch({ [group.min]: min, [group.max]: max })}
      />
    );
  }
  const linkType: string = draft[group.linkType] || "all";
  return (
    <div className="o-fgroup">
      <div className="o-fgroup-h">
        <b>{t("bl.whichLinksShort")}</b>
      </div>
      <Seg
        block
        label={t("bl.follow")}
        value={linkType}
        onChange={(value) =>
          patch({
            [group.linkType]: value === "all" ? "" : value,
          })
        }
        options={[
          { value: "all", label: t("bl.any") },
          { value: "dofollow", label: t("bl.follow") },
          { value: "nofollow", label: t("bl.nofollow") },
        ]}
      />
      <div className="bl-toggles">
        {spam}
        {group.kind === "links" ? (
          <>
            <ToggleRow
              id={`${id}-lost`}
              label={t("bl.hideLost")}
              help={t("bl.hideLostHelp")}
              checked={draft[group.hideLost] === "true"}
              onChange={(checked) =>
                patch({ [group.hideLost]: checked ? "true" : "" })
              }
            />
            <ToggleRow
              id={`${id}-broken`}
              label={t("bl.hideBroken")}
              help={t("bl.hideBrokenHelp")}
              checked={draft[group.hideBroken] === "true"}
              onChange={(checked) =>
                patch({ [group.hideBroken]: checked ? "true" : "" })
              }
            />
          </>
        ) : null}
      </div>
    </div>
  );
}

function ToggleRow({
  id,
  label,
  help,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  help: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="o-toggle-row">
      <span>
        <b id={`${id}-label`}>{label}</b>
        <small id={`${id}-help`}>{help}</small>
      </span>
      <Switch
        id={id}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-help`}
        checked={checked}
        onCheckedChange={onChange}
      />
    </div>
  );
}
