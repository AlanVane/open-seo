import type { ResearchScope } from "@/shared/researchScope";
import type { MessageKey } from "@/shared/i18n/messages";

export const SCOPE_LABELS: Record<ResearchScope, MessageKey> = {
  subdomains: "bl.scopeLabel.subdomains",
  domain: "bl.scopeLabel.domain",
  subfolder: "bl.scopeLabel.subfolder",
  exact_url: "bl.scopeLabel.exact_url",
};

export const SCOPE_DESCRIPTIONS: Record<ResearchScope, MessageKey> = {
  subdomains: "bl.scopeDescription.subdomains",
  domain: "bl.scopeDescription.domain",
  subfolder: "bl.scopeDescription.subfolder",
  exact_url: "bl.scopeDescription.exact_url",
};
