import type { KeywordIntent } from "@/types/keywords";
import type { MessageKey } from "@/shared/i18n/messages";
import { useT } from "@/client/i18n/I18nProvider";
import { cssVars } from "./format";

/* SEO metric displays shared by every page that shows keywords. */

type Band = { labelKey: MessageKey; color: string; text: string };

/** Organic ranking difficulty, 0–100, in four bands. */
export function difficultyBand(value: number | null | undefined): Band | null {
  if (value == null) return null;
  if (value < 30)
    return {
      labelKey: "keywords.difficulty.easy",
      color: "var(--o-kd-1)",
      text: "var(--o-kd-1-text)",
    };
  if (value < 50)
    return {
      labelKey: "keywords.difficulty.medium",
      color: "var(--o-kd-2)",
      text: "var(--o-kd-2-text)",
    };
  if (value < 70)
    return {
      labelKey: "keywords.difficulty.hard",
      color: "var(--o-kd-3)",
      text: "var(--o-kd-3-text)",
    };
  return {
    labelKey: "keywords.difficulty.veryHard",
    color: "var(--o-kd-4)",
    text: "var(--o-kd-4-text)",
  };
}

/** Paid-search competition, 0–1. */
export function competitionLabel(value: number | null | undefined) {
  if (value == null) return null;
  if (value < 0.34) return "keywords.competition.low";
  if (value < 0.67) return "keywords.competition.medium";
  return "keywords.competition.high";
}

export const INTENT_LABEL_KEYS: Record<KeywordIntent, MessageKey> = {
  informational: "keywords.intent.informational",
  commercial: "keywords.intent.commercial",
  transactional: "keywords.intent.transactional",
  navigational: "keywords.intent.navigational",
  unknown: "keywords.intent.unknown",
};

export function intentColor(intent: KeywordIntent) {
  return `var(--o-intent-${intent})`;
}

export function IntentLabel({ intent }: { intent: KeywordIntent }) {
  const t = useT();
  return (
    <span className="o-intent">
      <i className="o-dot" style={cssVars({ "--c": intentColor(intent) })} />
      <span className="truncate">{t(INTENT_LABEL_KEYS[intent])}</span>
    </span>
  );
}

export function Difficulty({ value }: { value: number | null }) {
  const t = useT();
  const band = difficultyBand(value);
  if (value == null || !band) return <span className="o-nil">–</span>;
  return (
    <span
      className="o-kd"
      title={t("keywords.difficulty.toRank", {
        label: t(band.labelKey),
      })}
    >
      <span className="o-mini" aria-hidden>
        <i
          style={{ width: `${Math.max(4, value)}%`, background: band.color }}
        />
      </span>
      <span className="o-n o-tnum">{value}</span>
    </span>
  );
}
