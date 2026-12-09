import type { ResearchScope } from "@/shared/researchScope";
import type { MessageKey } from "@/shared/i18n/messages";

export const SCOPE_LABELS: Record<ResearchScope, MessageKey> = {
  subdomains: "domain.scopeLabel.subdomains",
  domain: "domain.scopeLabel.domain",
  subfolder: "domain.scopeLabel.subfolder",
  exact_url: "domain.scopeLabel.exact_url",
};

export const SCOPE_DESCRIPTIONS: Record<ResearchScope, MessageKey> = {
  subdomains: "domain.scopeDescription.subdomains",
  domain: "domain.scopeDescription.domain",
  subfolder: "domain.scopeDescription.subfolder",
  exact_url: "domain.scopeDescription.exact_url",
};
