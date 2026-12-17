import { getClientLocale } from "@/client/i18n/getClientT";
import type { Locale } from "@/shared/i18n";
import { translate } from "@/shared/i18n/messages";

export function getAgentStarterPrompt(
  domain: string | null,
  locale: Locale = getClientLocale(),
) {
  const site =
    domain ?? translate(locale, "onboarding.agent.starterSiteFallback");
  const question = translate(locale, "onboarding.agent.starterQuestion", {
    site,
  });
  const prompt = `${question}\n\n${translate(
    locale,
    "onboarding.agent.starterPromptInstruction",
  )}`;
  return { question, prompt };
}
