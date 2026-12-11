import { describe, expect, test } from "vitest";
import { docsAlternates, docsPathForLocale } from "@/lib/docs-i18n";
import { hreflangForLocale, htmlLangFromPath } from "@/lib/site-i18n";

describe("docsPathForLocale", () => {
  test("keeps English paths unprefixed", () => {
    expect(docsPathForLocale(["mcp"], "en")).toBe("/docs/mcp");
    expect(docsPathForLocale(["skills", "setup"], "en")).toBe(
      "/docs/skills/setup",
    );
  });

  test("prefixes translated locales", () => {
    expect(docsPathForLocale(["mcp"], "zh-cn")).toBe("/zh-cn/docs/mcp");
  });

  test("maps the docs index to the locale root", () => {
    expect(docsPathForLocale([], "en")).toBe("/docs");
    expect(docsPathForLocale([], "zh-cn")).toBe("/zh-cn/docs");
  });
});

describe("hreflangForLocale", () => {
  test("maps zh-cn to BCP 47 zh-CN", () => {
    expect(hreflangForLocale("zh-cn")).toBe("zh-CN");
    expect(hreflangForLocale("en")).toBe("en");
  });
});

describe("docsAlternates", () => {
  test("lists x-default, English, and every translated locale by default", () => {
    expect(docsAlternates(["mcp"])).toEqual([
      { locale: "x-default", path: "/docs/mcp" },
      { locale: "en", path: "/docs/mcp" },
      { locale: "zh-CN", path: "/zh-cn/docs/mcp" },
    ]);
  });

  test("without translations the cluster stays English-only", () => {
    expect(docsAlternates(["mcp"], [])).toEqual([
      { locale: "x-default", path: "/docs/mcp" },
      { locale: "en", path: "/docs/mcp" },
    ]);
  });
});

describe("htmlLangFromPath", () => {
  test("detects localized path prefixes", () => {
    expect(htmlLangFromPath("/zh-cn/docs/mcp")).toBe("zh-CN");
    expect(htmlLangFromPath("/zh-cn")).toBe("zh-CN");
  });

  test("defaults to English for unprefixed and unrelated paths", () => {
    expect(htmlLangFromPath("/docs/mcp")).toBe("en");
    expect(htmlLangFromPath("/")).toBe("en");
    expect(htmlLangFromPath("/zh-cnfoo")).toBe("en");
  });
});
