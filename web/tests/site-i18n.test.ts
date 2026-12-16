import { describe, expect, test } from "vitest";
import { isTranslatedPage, localeHref } from "@/lib/site-i18n";

// The marketing header offers a language switch on pages that have a
// translation. A switch to a page that only exists in English would swap the
// URL and show the same page, so the switch is only offered when the page
// really exists in the other language.

describe("localeHref", () => {
  test("moves an English page into the translated locale", () => {
    expect(localeHref("/", "zh-cn")).toBe("/zh-cn");
    expect(localeHref("/pricing", "zh-cn")).toBe("/zh-cn/pricing");
    expect(localeHref("/docs/mcp", "zh-cn")).toBe("/zh-cn/docs/mcp");
  });

  test("moves a translated page back to its English URL", () => {
    expect(localeHref("/zh-cn", "en")).toBe("/");
    expect(localeHref("/zh-cn/pricing", "en")).toBe("/pricing");
  });

  test("has no switch for a page that only exists in English", () => {
    expect(localeHref("/privacy", "zh-cn")).toBeUndefined();
    expect(localeHref("/privacy", "en")).toBeUndefined();
    expect(localeHref("/zh-cnfoo", "zh-cn")).toBeUndefined();
  });
});

describe("isTranslatedPage", () => {
  test("counts a page inside a translated tree as translated", () => {
    expect(isTranslatedPage("/library")).toBe(true);
    expect(isTranslatedPage("/library/keyword-research")).toBe(true);
    expect(isTranslatedPage("/library/ai-visibility/aeo-playbook")).toBe(false);
    expect(isTranslatedPage("/blogs/a-post")).toBe(true);
    expect(isTranslatedPage("/blog")).toBe(false);
  });
});
