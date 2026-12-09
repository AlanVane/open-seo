import { useQuery } from "@tanstack/react-query";
import { SparkleIcon } from "@phosphor-icons/react";
import { Panel, PanelHead } from "@/client/components/optic";
import { projectsQueryOptions } from "@/client/features/projects/projectQueries";
import type { ProjectContextData } from "@/client/features/projects/project-context/shared";
import { isDefaultProjectName } from "@/shared/ai-visibility";
import {
  PROJECT_CONTEXT_SECTION_KEYS,
  PROSE_MAX_CHARS,
  type ProjectContextSectionKey,
} from "@/types/schemas/projectContext";
import { Field, TextArea, TextInput } from "../fields";
import { provenance } from "./provenance";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

/** The brand name and the four prose sections: what a draft can hold. */
export type BusinessKey = "brand" | ProjectContextSectionKey;
export type BusinessDrafts = Partial<Record<BusinessKey, string>>;

const BRAND_MAX_CHARS = 120;

const SECTION_LABEL_KEYS: Record<ProjectContextSectionKey, MessageKey> = {
  business_overview: "context.section.businessOverview",
  current_goal: "context.section.currentGoal",
  positioning: "context.section.positioning",
  writing_preferences: "context.section.writingPreferences",
};

const SECTION_PLACEHOLDER_KEYS: Record<ProjectContextSectionKey, MessageKey> = {
  business_overview: "context.placeholder.businessOverview",
  current_goal: "context.placeholder.currentGoal",
  positioning: "context.placeholder.positioning",
  writing_preferences: "context.placeholder.writingPreferences",
};

/** What is stored for each field, trimmed server-side. */
export function storedBusiness(
  context: ProjectContextData,
): Record<BusinessKey, string> {
  const stored = new Map(
    context.sections.map((section) => [section.key, section.content]),
  );
  return {
    brand: context.brandName ?? "",
    business_overview: stored.get("business_overview") ?? "",
    current_goal: stored.get("current_goal") ?? "",
    positioning: stored.get("positioning") ?? "",
    writing_preferences: stored.get("writing_preferences") ?? "",
  };
}

/**
 * The brand name and the prose an agent reads before it works. Every field is
 * always editable; edits are drafts until the dock under the page saves them,
 * so the page can be read and corrected top to bottom without a save button
 * per field.
 */
export function BusinessPanel({
  projectId,
  context,
  drafts,
  onDraft,
}: {
  projectId: string;
  context: ProjectContextData;
  drafts: BusinessDrafts;
  onDraft: (key: BusinessKey, value: string) => void;
}) {
  const t = useT();
  const projects = useQuery(projectsQueryOptions());
  const project = projects.data?.find((row) => row.id === projectId);
  const usesDomain = !!project && isDefaultProjectName(project.name);
  const stored = storedBusiness(context);
  const sections = new Map(
    context.sections.map((section) => [section.key, section]),
  );
  const valueOf = (key: BusinessKey) => drafts[key] ?? stored[key];
  const unsaved = (key: BusinessKey) => valueOf(key).trim() !== stored[key];
  const nothingYet =
    !stored.brand &&
    context.missingSections.length === PROJECT_CONTEXT_SECTION_KEYS.length;
  const brand = valueOf("brand");

  return (
    <Panel className="o-cx-panel" labelledBy="cx-business-title">
      <div id="cx-business" className="o-cx-anchor" />
      <PanelHead id="cx-business-title" title={t("context.businessTitle")} />
      <div className="o-cx-fields">
        {nothingYet ? (
          <div className="o-cx-notice">
            <SparkleIcon aria-hidden />
            <p>
              <b>{t("context.nothingYetTitle")}</b>{" "}
              {t("context.nothingYetBody")}
            </p>
          </div>
        ) : null}

        <div id="brand" className="o-cx-field">
          <Field
            id="context-brand-name"
            label={t("context.brandName")}
            meta={unsaved("brand") ? <Unsaved /> : null}
            hint={t("context.brandHint")}
            count={{ value: brand.length, max: BRAND_MAX_CHARS }}
          >
            <TextInput
              id="context-brand-name"
              value={brand}
              maxLength={BRAND_MAX_CHARS}
              placeholder={
                usesDomain ? (project.domain ?? "") : (project?.name ?? "")
              }
              aria-describedby="context-brand-name-hint"
              onChange={(event) => onDraft("brand", event.target.value)}
            />
          </Field>
        </div>

        {PROJECT_CONTEXT_SECTION_KEYS.map((key) => {
          const section = sections.get(key);
          const value = valueOf(key);
          return (
            <div key={key} id={key} className="o-cx-field">
              <Field
                id={`context-${key}`}
                label={t(SECTION_LABEL_KEYS[key])}
                meta={
                  unsaved(key) ? (
                    <Unsaved />
                  ) : section ? (
                    provenance(section.updatedBy, section.updatedAt)
                  ) : null
                }
                count={{ value: value.length, max: PROSE_MAX_CHARS }}
              >
                <TextArea
                  id={`context-${key}`}
                  value={value}
                  rows={3}
                  maxLength={PROSE_MAX_CHARS}
                  placeholder={t(SECTION_PLACEHOLDER_KEYS[key])}
                  onChange={(event) => onDraft(key, event.target.value)}
                />
              </Field>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function Unsaved() {
  const t = useT();
  return (
    <span className="o-cx-unsaved">
      <i aria-hidden />
      {t("context.unsaved")}
    </span>
  );
}
