import { z } from "zod";
import {
  HOSTED_PASSWORD_MAX_LENGTH,
  HOSTED_PASSWORD_MIN_LENGTH,
} from "@/lib/auth-options";
import type { MessageKey } from "@/shared/i18n/messages";

type Translate = (
  key: MessageKey,
  params?: Record<string, string | number>,
) => string;

export function createPasswordSchema(t: Translate) {
  return z
    .string()
    .min(
      HOSTED_PASSWORD_MIN_LENGTH,
      t("auth.errorPasswordMin", { count: HOSTED_PASSWORD_MIN_LENGTH }),
    )
    .max(
      HOSTED_PASSWORD_MAX_LENGTH,
      t("auth.errorPasswordMax", { count: HOSTED_PASSWORD_MAX_LENGTH }),
    );
}
