import type { Locale } from "../i18n";
import { en as authEn, zhCN as authZh } from "./messages/auth";
import { en as everyAppEn, zhCN as everyAppZh } from "./messages/every-app";
import {
  en as aiSearchBrandEn,
  zhCN as aiSearchBrandZh,
} from "./messages/ai-search-brand";
import {
  en as aiSearchPromptEn,
  zhCN as aiSearchPromptZh,
} from "./messages/ai-search-prompt";
import {
  en as aiVisibilityEn,
  zhCN as aiVisibilityZh,
} from "./messages/ai-visibility";
import {
  en as aiVisibilityTrackingEn,
  zhCN as aiVisibilityTrackingZh,
} from "./messages/ai-visibility-tracking";
import {
  en as aiVisibilityResearchEn,
  zhCN as aiVisibilityResearchZh,
} from "./messages/ai-visibility-research";
import { en as backlinksEn, zhCN as backlinksZh } from "./messages/backlinks";
import {
  en as integrationsProjectsEn,
  zhCN as integrationsProjectsZh,
} from "./messages/integrations-projects";
import {
  en as backlinksTablesEn,
  zhCN as backlinksTablesZh,
} from "./messages/backlinks-tables";
import {
  en as searchPerformanceEn,
  zhCN as searchPerformanceZh,
} from "./messages/search-performance";
import {
  en as agentSetupEn,
  zhCN as agentSetupZh,
} from "./messages/agent-setup";
import { en as commonEn, zhCN as commonZh } from "./messages/common";
import {
  en as pageTitlesEn,
  zhCN as pageTitlesZh,
} from "./messages/page-titles";
import { en as researchEn, zhCN as researchZh } from "./messages/research";
import { en as supportEn, zhCN as supportZh } from "./messages/support";
import { en as errorsEn, zhCN as errorsZh } from "./messages/errors";
import { en as sharedUiEn, zhCN as sharedUiZh } from "./messages/shared-ui";
import { en as dashboardEn, zhCN as dashboardZh } from "./messages/dashboard";
import {
  en as dashboardPanelsEn,
  zhCN as dashboardPanelsZh,
} from "./messages/dashboard-panels";
import {
  en as dashboardDataEn,
  zhCN as dashboardDataZh,
} from "./messages/dashboard-data";
import {
  en as dashboardPanels2En,
  zhCN as dashboardPanels2Zh,
} from "./messages/dashboard-panels-2";
import {
  en as dashboardTablesEn,
  zhCN as dashboardTablesZh,
} from "./messages/dashboard-tables";
import { en as domainEn, zhCN as domainZh } from "./messages/domain";
import {
  en as domainResultsEn,
  zhCN as domainResultsZh,
} from "./messages/domain-results";
import { en as keywordsEn, zhCN as keywordsZh } from "./messages/keywords";
import {
  en as keywordsResultsEn,
  zhCN as keywordsResultsZh,
} from "./messages/keywords-results";
import {
  en as rankTrackingEn,
  zhCN as rankTrackingZh,
} from "./messages/rank-tracking";
import {
  en as rankTrackingFormEn,
  zhCN as rankTrackingFormZh,
} from "./messages/rank-tracking-form";
import {
  en as rankTrackingDetailEn,
  zhCN as rankTrackingDetailZh,
} from "./messages/rank-tracking-detail";
import {
  en as rankTrackingKeywordsEn,
  zhCN as rankTrackingKeywordsZh,
} from "./messages/rank-tracking-keywords";
import {
  en as rankTrackingNoticesEn,
  zhCN as rankTrackingNoticesZh,
} from "./messages/rank-tracking-notices";
import {
  en as rankTrackingColumnsEn,
  zhCN as rankTrackingColumnsZh,
} from "./messages/rank-tracking-columns";
import { en as reportsEn, zhCN as reportsZh } from "./messages/reports";
import {
  en as reportsTemplatesEn,
  zhCN as reportsTemplatesZh,
} from "./messages/reports-templates";
import {
  en as reportsContextEn,
  zhCN as reportsContextZh,
} from "./messages/reports-context";
import { en as shareEn, zhCN as shareZh } from "./messages/share";
import {
  en as auditCommonEn,
  zhCN as auditCommonZh,
} from "./messages/audit-common";
import {
  en as auditResultsEn,
  zhCN as auditResultsZh,
} from "./messages/audit-results";
import {
  en as auditPagesEn,
  zhCN as auditPagesZh,
} from "./messages/audit-pages";
import {
  en as auditLighthouseEn,
  zhCN as auditLighthouseZh,
} from "./messages/audit-lighthouse";
import {
  en as auditLaunchEn,
  zhCN as auditLaunchZh,
} from "./messages/audit-launch";
import {
  en as auditRunningEn,
  zhCN as auditRunningZh,
} from "./messages/audit-running";
import {
  en as auditCrawlerEn,
  zhCN as auditCrawlerZh,
} from "./messages/audit-crawler";
import { en as embedsEn, zhCN as embedsZh } from "./messages/embeds";
import { en as helpEn, zhCN as helpZh } from "./messages/help";
import { en as teamEn, zhCN as teamZh } from "./messages/team";
import { en as samEn, zhCN as samZh } from "./messages/sam";
import {
  en as lighthouseEn,
  zhCN as lighthouseZh,
} from "./messages/lighthouse";
import {
  en as savedKeywordsEn,
  zhCN as savedKeywordsZh,
} from "./messages/saved-keywords";
import { en as billingEn, zhCN as billingZh } from "./messages/billing";
import {
  en as billingPageEn,
  zhCN as billingPageZh,
} from "./messages/billing-page";
import {
  en as billingPlansEn,
  zhCN as billingPlansZh,
} from "./messages/billing-plans";
import { en as localSeoEn, zhCN as localSeoZh } from "./messages/local-seo";
import { en as navEn, zhCN as navZh } from "./messages/nav";
import { en as projectsEn, zhCN as projectsZh } from "./messages/projects";
import {
  en as onboardingEn,
  zhCN as onboardingZh,
} from "./messages/onboarding";
import { en as settingsEn, zhCN as settingsZh } from "./messages/settings";
import {
  en as settingsExtraEn,
  zhCN as settingsExtraZh,
} from "./messages/settings-extra";
import { en as analyticsEn, zhCN as analyticsZh } from "./messages/analytics";
import {
  en as auditScheduleEn,
  zhCN as auditScheduleZh,
} from "./messages/audit-schedule";
import {
  en as localSeoScheduleEn,
  zhCN as localSeoScheduleZh,
} from "./messages/local-seo-schedule";
import {
  en as sharedUiExtraEn,
  zhCN as sharedUiExtraZh,
} from "./messages/shared-ui-extra";
import { en as wrappedEn, zhCN as wrappedZh } from "./messages/wrapped";

/**
 * English is the source catalog: every key lives here, and every other locale
 * must provide the same keys, so a missing translation is a type error.
 */
export const en = {
  ...agentSetupEn,
  ...commonEn,
  ...supportEn,
  ...pageTitlesEn,
  ...researchEn,
  ...errorsEn,
  ...sharedUiEn,
  ...navEn,
  ...settingsEn,
  ...settingsExtraEn,
  ...onboardingEn,
  ...projectsEn,
  ...dashboardEn,
  ...dashboardPanelsEn,
  ...dashboardDataEn,
  ...dashboardPanels2En,
  ...dashboardTablesEn,
  ...domainEn,
  ...domainResultsEn,
  ...keywordsEn,
  ...keywordsResultsEn,
  ...rankTrackingEn,
  ...rankTrackingFormEn,
  ...rankTrackingDetailEn,
  ...rankTrackingKeywordsEn,
  ...rankTrackingNoticesEn,
  ...rankTrackingColumnsEn,
  ...reportsEn,
  ...reportsTemplatesEn,
  ...reportsContextEn,
  ...shareEn,
  ...auditCommonEn,
  ...auditResultsEn,
  ...auditPagesEn,
  ...auditLighthouseEn,
  ...auditLaunchEn,
  ...auditRunningEn,
  ...auditCrawlerEn,
  ...embedsEn,
  ...helpEn,
  ...teamEn,
  ...samEn,
  ...lighthouseEn,
  ...savedKeywordsEn,
  ...billingEn,
  ...billingPageEn,
  ...billingPlansEn,
  ...localSeoEn,
  ...searchPerformanceEn,
  ...backlinksEn,
  ...integrationsProjectsEn,
  ...backlinksTablesEn,
  ...authEn,
  ...everyAppEn,
  ...aiSearchBrandEn,
  ...aiSearchPromptEn,
  ...aiVisibilityEn,
  ...aiVisibilityTrackingEn,
  ...aiVisibilityResearchEn,
  ...analyticsEn,
  ...auditScheduleEn,
  ...localSeoScheduleEn,
  ...sharedUiExtraEn,
  ...wrappedEn,
} as const;

export type MessageKey = keyof typeof en;

const zhCN: Record<MessageKey, string> = {
  ...agentSetupZh,
  ...commonZh,
  ...supportZh,
  ...pageTitlesZh,
  ...researchZh,
  ...errorsZh,
  ...sharedUiZh,
  ...navZh,
  ...settingsZh,
  ...settingsExtraZh,
  ...onboardingZh,
  ...projectsZh,
  ...dashboardZh,
  ...dashboardPanelsZh,
  ...dashboardDataZh,
  ...dashboardPanels2Zh,
  ...dashboardTablesZh,
  ...domainZh,
  ...domainResultsZh,
  ...keywordsZh,
  ...keywordsResultsZh,
  ...rankTrackingZh,
  ...rankTrackingFormZh,
  ...rankTrackingDetailZh,
  ...rankTrackingKeywordsZh,
  ...rankTrackingNoticesZh,
  ...rankTrackingColumnsZh,
  ...reportsZh,
  ...reportsTemplatesZh,
  ...reportsContextZh,
  ...shareZh,
  ...auditCommonZh,
  ...auditResultsZh,
  ...auditPagesZh,
  ...auditLighthouseZh,
  ...auditLaunchZh,
  ...auditRunningZh,
  ...auditCrawlerZh,
  ...embedsZh,
  ...helpZh,
  ...teamZh,
  ...samZh,
  ...lighthouseZh,
  ...savedKeywordsZh,
  ...billingZh,
  ...billingPageZh,
  ...billingPlansZh,
  ...localSeoZh,
  ...searchPerformanceZh,
  ...backlinksZh,
  ...integrationsProjectsZh,
  ...backlinksTablesZh,
  ...authZh,
  ...everyAppZh,
  ...aiSearchBrandZh,
  ...aiSearchPromptZh,
  ...aiVisibilityZh,
  ...aiVisibilityTrackingZh,
  ...aiVisibilityResearchZh,
  ...analyticsZh,
  ...auditScheduleZh,
  ...localSeoScheduleZh,
  ...sharedUiExtraZh,
  ...wrappedZh,
};

export const messages: Record<Locale, Record<MessageKey, string>> = {
  en,
  "zh-CN": zhCN,
};

/** Replaces `{name}` placeholders. Unknown placeholders are left untouched. */
export function translate(
  locale: Locale,
  key: MessageKey,
  params?: Record<string, string | number>,
): string {
  let text = messages[locale][key] ?? en[key];
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}
