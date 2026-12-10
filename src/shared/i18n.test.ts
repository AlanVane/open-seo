import { describe, expect, it } from "vitest";
import {
  LOCALE_COOKIE,
  localeFromAcceptLanguage,
  normalizeLocale,
  readLocaleCookie,
  resolveRequestLocale,
} from "./i18n";
import { en, messages, translate } from "./i18n/messages";

describe("normalizeLocale", () => {
  it.each([
    ["zh", "zh-CN"],
    ["zh-CN", "zh-CN"],
    ["zh-TW", "zh-CN"],
    ["en", "en"],
    ["en-US", "en"],
    ["fr", null],
    ["", null],
  ])("maps %s to %s", (input, expected) => {
    expect(normalizeLocale(input)).toBe(expected);
  });
});

describe("localeFromAcceptLanguage", () => {
  it("picks the highest-weighted supported language", () => {
    expect(localeFromAcceptLanguage("zh-CN,zh;q=0.9,en;q=0.8")).toBe("zh-CN");
    expect(localeFromAcceptLanguage("fr-FR, en;q=0.5")).toBe("en");
  });

  it("ignores unsupported languages", () => {
    expect(localeFromAcceptLanguage("fr-FR, de;q=0.8")).toBeNull();
    expect(localeFromAcceptLanguage(null)).toBeNull();
  });
});

describe("resolveRequestLocale", () => {
  it("prefers the cookie, then the browser's languages", () => {
    expect(
      resolveRequestLocale(
        new Request("https://app.example.com", {
          headers: {
            cookie: "openseo_locale=zh-CN",
            "accept-language": "en-US,en;q=0.9",
          },
        }),
      ),
    ).toBe("zh-CN");
    expect(
      resolveRequestLocale(
        new Request("https://app.example.com", {
          headers: { "accept-language": "zh-TW,zh;q=0.9" },
        }),
      ),
    ).toBe("zh-CN");
    expect(resolveRequestLocale(new Request("https://app.example.com"))).toBe(
      "en",
    );
  });
});

describe("readLocaleCookie", () => {
  it("reads our cookie among others", () => {
    expect(
      readLocaleCookie(`theme=dark; ${LOCALE_COOKIE}=zh-CN; other=1`),
    ).toBe("zh-CN");
  });

  it("ignores unknown values", () => {
    expect(readLocaleCookie(`${LOCALE_COOKIE}=fr`)).toBeNull();
  });
});

describe("translate", () => {
  it("defines each message key in exactly one module", () => {
    const modules = import.meta.glob<{ en: Record<string, string> }>(
      "./messages/*.ts",
      { eager: true },
    );
    const owners = new Map<string, string>();
    for (const [path, module] of Object.entries(modules)) {
      for (const key of Object.keys(module.en)) {
        expect(owners.get(key), `${key} is also in ${owners.get(key)}`).toBe(
          undefined,
        );
        owners.set(key, path);
      }
    }
  });

  it("has every English key in every locale", () => {
    const englishKeys = Object.keys(en);
    for (const catalog of Object.values(messages)) {
      expect(Object.keys(catalog)).toHaveLength(englishKeys.length);
      for (const key of englishKeys) expect(catalog).toHaveProperty(key);
    }
  });

  it("switches language and fills placeholders", () => {
    expect(translate("en", "nav.dashboard")).toBe("Dashboard");
    expect(translate("zh-CN", "nav.dashboard")).toBe("仪表盘");
    expect(translate("zh-CN", "settings.distanceSaved", { unit: "公里" })).toBe(
      "距离单位已改为公里。",
    );
  });
});
