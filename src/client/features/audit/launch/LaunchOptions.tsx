/* eslint-disable max-lines -- the audit launch form keeps scope, pages, rendering and exclusions in one sheet */
import { useId, useState, type ReactNode } from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Link } from "@tanstack/react-router";
import { useStore } from "@tanstack/react-form";
import {
  CaretDownIcon,
  FolderOpenIcon,
  GlobeIcon,
  SlidersHorizontalIcon,
} from "@phosphor-icons/react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/client/components/ui/popover";
import { SelectContent, SelectItem } from "@/client/components/ui/select";
import { fmtInt, Switch } from "@/client/components/optic";
import {
  clampMaxPagesInput,
  MIN_PAGES,
} from "@/client/features/audit/launch/types";
import type { useAuditFields } from "@/client/features/audit/launch/useLaunchController";
import { getFieldError } from "@/client/lib/forms";
import {
  isEveryAppClientAuthMode,
  isHostedClientAuthMode,
} from "@/lib/auth-mode";
import {
  FREE_MAX_AUDIT_PAGES,
  PAID_MAX_AUDIT_PAGES,
} from "@/shared/audit-limits";
import { renderingEstimateText } from "@/shared/audit-rendering";
import { splitExcludePathsInput } from "@/shared/audit-exclude-paths";
import { AUDIT_CRAWL_SCOPES, type AuditCrawlScope } from "@/shared/audit-scope";
import { RESEARCH_SCOPE_EXAMPLES } from "@/shared/researchScope";
import { SCOPE_DESCRIPTIONS, SCOPE_LABELS } from "@/client/i18n/scopeLabels";
import { SUBSCRIBE_ROUTE } from "@/shared/billing";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientLocale } from "@/client/i18n/getClientT";

type Controller = ReturnType<typeof useAuditFields>;
type LaunchForm = Controller["launchForm"];

const AUDIT_SCOPE_ICONS: Record<AuditCrawlScope, typeof GlobeIcon> = {
  domain: GlobeIcon,
  subfolder: FolderOpenIcon,
};

const PAGE_PRESETS = [10, 50, 100, 500, 1000, 5000];

/** What part of the site an audit crawls, matching Domain Overview's scope menu. */
export function AuditScopePicker({ controller }: { controller: Controller }) {
  const t = useT();
  const { launchForm, setScope } = controller;
  const value = useStore(launchForm.store, (state) => state.values.scope);
  const Icon = AUDIT_SCOPE_ICONS[value];
  const scopeItems = AUDIT_CRAWL_SCOPES.map((scope) => ({
    value: scope,
    label: t(SCOPE_LABELS[scope]),
  }));

  return (
    <SelectPrimitive.Root
      items={scopeItems}
      value={value}
      onValueChange={(scope) => {
        if (scope != null) setScope(scope);
      }}
    >
      <SelectPrimitive.Trigger
        className="o-btn o-btn-quiet o-audit-scope"
        aria-label={t("audit.launch.scopeAria", {
          label: t(SCOPE_LABELS[value]),
        })}
        title={t(SCOPE_DESCRIPTIONS[value])}
      >
        <Icon aria-hidden />
        {t(SCOPE_LABELS[value])}
        <CaretDownIcon aria-hidden />
      </SelectPrimitive.Trigger>
      <SelectContent
        align="end"
        alignItemWithTrigger={false}
        sideOffset={10}
        className="o-area-audit-pop o-audit-scope-menu"
      >
        {AUDIT_CRAWL_SCOPES.map((scope) => {
          const ItemIcon = AUDIT_SCOPE_ICONS[scope];
          return (
            <SelectItem key={scope} value={scope}>
              <ItemIcon aria-hidden />
              <span className="o-audit-scope-text">
                <b>{t(SCOPE_LABELS[scope])}</b>
                <small>{t(SCOPE_DESCRIPTIONS[scope])}</small>
                <code>{RESEARCH_SCOPE_EXAMPLES[scope]}</code>
              </span>
            </SelectItem>
          );
        })}
      </SelectContent>
    </SelectPrimitive.Root>
  );
}

export function PagesPicker({ controller }: { controller: Controller }) {
  const t = useT();
  const { launchForm, maxPagesLimit, commitMaxPagesInput } = controller;
  const inputId = useId();
  const value = useStore(
    launchForm.store,
    (state) => state.values.maxPagesInput,
  );
  const pages = clampMaxPagesInput(value, maxPagesLimit);
  const presets = PAGE_PRESETS.filter((preset) => preset <= maxPagesLimit);
  if (maxPagesLimit === FREE_MAX_AUDIT_PAGES && !presets.includes(25)) {
    presets.splice(1, 0, 25);
  }

  return (
    <Popover
      onOpenChange={(open) => {
        if (!open) commitMaxPagesInput();
      }}
    >
      <PopoverTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet"
            aria-label={t("audit.launch.pagesAria", {
              count: fmtInt(pages),
            })}
          />
        }
      >
        <span className="o-tnum">{fmtInt(pages)}</span>
        <span className="o-muted">{t("audit.launch.pages")}</span>
        <CaretDownIcon aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        className="o-pop o-area-audit-pop gap-0"
      >
        <div className="o-pop-h">
          <b>{t("audit.launch.pagesTitle")}</b>
          <span>
            {t("audit.launch.pagesRange", {
              min: fmtInt(MIN_PAGES),
              max: fmtInt(maxPagesLimit),
            })}
          </span>
        </div>
        <div className="o-pages-field">
          <label className="o-field" htmlFor={inputId}>
            <input
              id={inputId}
              type="text"
              inputMode="numeric"
              aria-label={t("audit.launch.maxPages")}
              value={value}
              onChange={(event) => {
                const next = event.target.value;
                if (!/^\d*$/.test(next)) return;
                launchForm.setFieldValue("maxPagesInput", next);
                if (launchForm.state.errorMap.onSubmit) {
                  launchForm.setErrorMap({ onSubmit: undefined });
                }
              }}
              onBlur={commitMaxPagesInput}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  commitMaxPagesInput();
                }
              }}
            />
            <span className="o-unit">{t("audit.launch.pages")}</span>
          </label>
          <div
            className="o-presets"
            role="group"
            aria-label={t("audit.launch.commonSizes")}
          >
            {presets.map((preset) => (
              <button
                key={preset}
                type="button"
                className="o-preset o-tnum"
                aria-pressed={pages === preset}
                onClick={() =>
                  launchForm.setFieldValue("maxPagesInput", String(preset))
                }
              >
                {fmtInt(preset)}
              </button>
            ))}
          </div>
          {maxPagesLimit < PAID_MAX_AUDIT_PAGES ? (
            <p className="o-pop-hint">
              <Link to={SUBSCRIBE_ROUTE} search={{ upgrade: true }}>
                {t("audit.launch.upgradeBefore")}
              </Link>{" "}
              {t("audit.launch.upgradeAfter", {
                count: fmtInt(PAID_MAX_AUDIT_PAGES),
              })}
            </p>
          ) : null}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Lighthouse, rendering and skipped paths. Most audits use none of them. */
export function LaunchOptions({ controller }: { controller: Controller }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const values = useStore(controller.launchForm.store, (s) => s.values);
  const changedCount = [
    values.runLighthouse,
    values.renderJavaScript,
    splitExcludePathsInput(values.excludePathsInput).length > 0,
  ].filter(Boolean).length;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet"
            aria-label={
              changedCount > 0
                ? t("audit.launch.optionsOn", { count: changedCount })
                : t("audit.launch.optionsTitle")
            }
          />
        }
      >
        <SlidersHorizontalIcon aria-hidden />
        <span className="o-lbl">{t("audit.launch.options")}</span>
        {changedCount > 0 ? (
          <span className="o-badge">{changedCount}</span>
        ) : null}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        className="o-pop o-area-audit-pop o-options-pop gap-0"
      >
        <div className="o-pop-h">
          <b>{t("audit.launch.optionsTitle")}</b>
        </div>
        <AuditOptionFields controller={controller} />
      </PopoverContent>
    </Popover>
  );
}

export function AuditOptionFields({
  controller,
  canRunLighthouse = true,
}: {
  controller: Controller;
  canRunLighthouse?: boolean;
}) {
  const t = useT();
  const { launchForm } = controller;
  const id = useId();
  return (
    <>
      <launchForm.Field name="runLighthouse">
        {(field) => (
          <ToggleRow
            id={`${id}-lighthouse`}
            label={t("audit.launch.lighthouse")}
            disabled={!canRunLighthouse && !field.state.value}
            help={
              canRunLighthouse
                ? t("audit.launch.lighthouseHelp")
                : t("audit.launch.lighthouseConnect")
            }
            checked={field.state.value}
            onChange={field.handleChange}
          />
        )}
      </launchForm.Field>
      <launchForm.Field name="renderJavaScript">
        {(field) => (
          <ToggleRow
            id={`${id}-render`}
            label={t("audit.launch.render")}
            help={
              <RenderHelp
                canRender={controller.canRenderJavaScript}
                form={launchForm}
                maxPagesLimit={controller.maxPagesLimit}
              />
            }
            checked={field.state.value}
            disabled={!controller.canRenderJavaScript && !field.state.value}
            onChange={field.handleChange}
          />
        )}
      </launchForm.Field>
      <div className="o-pop-sep" />
      <ExcludePaths form={launchForm} />
    </>
  );
}
function RenderHelp({
  canRender,
  form,
  maxPagesLimit,
}: {
  canRender: boolean | undefined;
  form: LaunchForm;
  maxPagesLimit: number;
}) {
  const t = useT();
  const { renderJavaScript, maxPagesInput } = useStore(
    form.store,
    (state) => state.values,
  );
  if (canRender === false && isEveryAppClientAuthMode()) {
    return (
      <>
        {t("audit.launch.everyAppKey")}{" "}
        <code>pnpm everyapp secret set CONTEXT_API_KEY</code>.
      </>
    );
  }
  if (canRender === false) {
    return (
      <>
        {t("audit.launch.selfHostKey")} <code>CONTEXT_API_KEY</code>
        {t("audit.launch.selfHostAfter")}{" "}
        <a
          href="https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE_OPERATIONS.md#render-javascript-in-site-audits"
          target="_blank"
          rel="noreferrer"
        >
          {t("audit.launch.setupGuide")}
        </a>
      </>
    );
  }
  return (
    <>
      {t("audit.launch.renderHelp")}
      {renderJavaScript && isHostedClientAuthMode()
        ? ` ${renderingEstimateText(
            clampMaxPagesInput(maxPagesInput, maxPagesLimit),
            getClientLocale(),
          )}`
        : null}
    </>
  );
}

function ExcludePaths({ form }: { form: LaunchForm }) {
  const t = useT();
  const id = useId();
  return (
    <form.Field name="excludePathsInput">
      {(field) => {
        const error = getFieldError(field.state.meta.errors);
        return (
          <div className="o-exclude">
            <label className="o-pop-label" htmlFor={id}>
              {t("audit.launch.skipPaths")}
            </label>
            <textarea
              id={id}
              rows={3}
              className="o-textarea"
              placeholder={"/blog/\n/*/print"}
              spellCheck={false}
              aria-invalid={error ? true : undefined}
              aria-describedby={`${id}-hint`}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
            />
            {error ? (
              <p className="o-pop-hint o-bad" role="alert">
                {error}
              </p>
            ) : null}
            <p className="o-pop-hint" id={`${id}-hint`}>
              {t("audit.launch.skipHint")}
            </p>
          </div>
        );
      }}
    </form.Field>
  );
}

function ToggleRow({
  id,
  label,
  help,
  checked,
  disabled = false,
  onChange,
}: {
  id: string;
  label: string;
  help: ReactNode;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="o-toggle-row" data-disabled={disabled ? "" : undefined}>
      <span>
        <b id={`${id}-label`}>{label}</b>
        <small id={`${id}-help`}>{help}</small>
      </span>
      <Switch
        id={id}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-help`}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onChange}
      />
    </div>
  );
}
