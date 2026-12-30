import { useT } from "@/client/i18n/I18nProvider";
import { getClientLocale } from "@/client/i18n/getClientT";
import { SCOPE_DESCRIPTIONS, SCOPE_LABELS } from "@/client/i18n/scopeLabels";
import { toMozScope, MOZ_RESEARCH_SCOPES } from "@/shared/dataProviders";
import { useEffect, useState } from "react";
import { useForm, useStore } from "@tanstack/react-form";
import {
  CheckIcon,
  CaretDownIcon,
  InfoIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react";
import { SCOPE_ICONS } from "@/client/features/domain/components/ScopePicker";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/client/components/ui/popover";
import {
  createFormValidationErrors,
  getFieldError,
  shouldValidateFieldOnChange,
} from "@/client/lib/forms";
import {
  defaultScopeForInput,
  parseBacklinksTarget,
  RESEARCH_SCOPES,
  RESEARCH_SCOPE_EXAMPLES,
  type ResearchScope,
} from "@/shared/researchScope";

type Draft = { target: string; scope: ResearchScope };

function validate(
  value: Draft,
  validateUntouched: boolean,
  validateFormat = false,
  t: ReturnType<typeof useT>,
) {
  if (!value.target.trim()) {
    if (!validateUntouched) return null;
    return createFormValidationErrors({
      fields: { target: t("bl.targetRequired") },
    });
  }
  if (validateFormat) {
    const parsed = parseBacklinksTarget(
      value.target,
      value.scope,
      getClientLocale(),
    );
    if (!parsed.ok) {
      return createFormValidationErrors({ fields: { target: parsed.message } });
    }
  }
  return null;
}

/**
 * The lookup bar: thick glass across the content, like the keyword search.
 * Domain or URL · scope · Search. The scope follows what is typed (a path
 * means a subfolder) until it's picked by hand.
 */
export function LookupBar({
  initialValues,
  moz,
  onSubmit,
  inputRef,
}: {
  moz?: boolean;
  initialValues: Draft;
  onSubmit: (values: Draft) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const t = useT();
  const [scopePicked, setScopePicked] = useState(false);
  const form = useForm({
    defaultValues: initialValues,
    validators: {
      onChange: ({ formApi, value }) =>
        validate(
          value,
          shouldValidateFieldOnChange(formApi, "target"),
          false,
          t,
        ),
      onSubmit: ({ value }) => validate(value, true, true, t),
    },
    onSubmit: ({ value }) =>
      onSubmit({ ...value, target: value.target.trim() }),
  });

  useEffect(() => {
    form.reset(initialValues);
    setScopePicked(false);
  }, [form, initialValues]);

  const draftTarget = useStore(form.store, (state) => state.values.target);
  const error = useStore(form.store, (state) =>
    getFieldError(state.fieldMeta.target?.errors ?? []),
  );

  return (
    <form
      noValidate
      role="search"
      aria-label={t("bl.lookupAria")}
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <div className="o-search o-lens" data-invalid={error ? "" : undefined}>
        <form.Field name="target">
          {(field) => (
            <label className="o-q">
              <MagnifyingGlassIcon aria-hidden />
              <input
                ref={inputRef}
                className="bl-q-input"
                value={field.state.value}
                placeholder={t("bl.targetPlaceholder")}
                aria-label={t("bl.targetAria")}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "bl-target-error" : undefined}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => {
                  field.handleChange(event.target.value);
                  if (
                    !scopePicked ||
                    (moz &&
                      form.state.values.scope === "subdomains" &&
                      toMozScope("subdomains", event.target.value) === "domain")
                  ) {
                    form.setFieldValue(
                      "scope",
                      moz
                        ? toMozScope(
                            defaultScopeForInput(event.target.value),
                            event.target.value,
                          )
                        : defaultScopeForInput(event.target.value),
                    );
                  }
                }}
              />
            </label>
          )}
        </form.Field>
        <div className="o-search-tools">
          <span className="o-vsep" aria-hidden />
          <form.Field name="scope">
            {(field) => (
              <ScopeMenu
                target={draftTarget}
                moz={moz}
                value={field.state.value}
                onChange={(scope) => {
                  setScopePicked(true);
                  field.handleChange(scope);
                }}
              />
            )}
          </form.Field>
          <button type="submit" className="o-btn o-btn-primary">
            {t("bl.search")}
          </button>
        </div>
      </div>
      {error ? (
        <p id="bl-target-error" role="alert" className="o-search-note o-bad">
          <InfoIcon aria-hidden />
          {error}
        </p>
      ) : null}
    </form>
  );
}

/** Which part of the site counts: the scope picker in the lookup bar. */
function ScopeMenu({
  target,
  moz,
  value,
  onChange,
}: {
  moz?: boolean;
  target: string;
  value: ResearchScope;
  onChange: (scope: ResearchScope) => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const Icon = SCOPE_ICONS[value];
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet bl-scope-btn"
            aria-label={t("bl.scopeAria", {
              scope: t(SCOPE_LABELS[value]),
            })}
          />
        }
      >
        <Icon aria-hidden />
        {t(SCOPE_LABELS[value])}
        <CaretDownIcon aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        className="o-pop o-area-backlinks bl-scope-pop gap-0"
      >
        <div className="o-pop-h">
          <b>{t("bl.whichLinks")}</b>
          <span>{t("bl.appliesNext")}</span>
        </div>
        <div
          className="o-radio-list"
          role="radiogroup"
          aria-label={t("bl.scopeGroupAria")}
        >
          {(moz ? MOZ_RESEARCH_SCOPES : RESEARCH_SCOPES).map((scope) => {
            if (
              moz &&
              scope === "subdomains" &&
              toMozScope(scope, target) !== scope
            )
              return null;
            const ItemIcon = SCOPE_ICONS[scope];
            return (
              <button
                key={scope}
                type="button"
                role="radio"
                className="o-radio bl-scope-opt"
                aria-checked={scope === value}
                onClick={() => {
                  onChange(scope);
                  setOpen(false);
                }}
              >
                <ItemIcon className="bl-scope-ic" aria-hidden />
                <span>
                  <b>{t(SCOPE_LABELS[scope])}</b>
                  <small>
                    {t(SCOPE_DESCRIPTIONS[scope])}
                    <span className="bl-example">
                      {RESEARCH_SCOPE_EXAMPLES[scope]}
                    </span>
                  </small>
                </span>
                <CheckIcon aria-hidden />
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
