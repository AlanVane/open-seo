import { describe, expect, test } from "vitest";
import {
  formatReport,
  parseDocFileName,
  translationCoverage,
} from "../scripts/check-doc-translations.js";

describe("parseDocFileName", () => {
  test("treats a locale-suffixed file as a translation", () => {
    expect(parseDocFileName("mcp.zh-cn.mdx")).toEqual({
      slug: "mcp",
      locale: "zh-cn",
    });
    expect(parseDocFileName("index.zh-cn.md")).toEqual({
      slug: "index",
      locale: "zh-cn",
    });
  });

  test("treats other files as English sources", () => {
    expect(parseDocFileName("mcp.mdx")).toEqual({ slug: "mcp", locale: null });
    expect(parseDocFileName("setup.md")).toEqual({
      slug: "setup",
      locale: null,
    });
  });

  test("ignores non-content files", () => {
    expect(parseDocFileName("meta.json")).toBeNull();
  });
});

describe("translationCoverage", () => {
  test("pairs sources with their translations", () => {
    const coverage = translationCoverage([
      ["/docs/mcp.mdx", 200],
      ["/docs/mcp.zh-cn.mdx", 300],
      ["/docs/agent-setup.mdx", 200],
    ]);

    expect(coverage).toEqual([
      {
        slug: "agent-setup",
        path: "/docs/agent-setup.mdx",
        translatedLocales: [],
        staleLocales: [],
      },
      {
        slug: "mcp",
        path: "/docs/mcp.mdx",
        translatedLocales: ["zh-cn"],
        staleLocales: [],
      },
    ]);
  });

  test("flags translations older than their source as stale", () => {
    const coverage = translationCoverage([
      ["/docs/mcp.mdx", 400],
      ["/docs/mcp.zh-cn.mdx", 300],
    ]);

    expect(coverage[0].staleLocales).toEqual(["zh-cn"]);
  });
});

describe("formatReport", () => {
  test("summarizes coverage and lists gaps", () => {
    const report = formatReport(
      [
        {
          slug: "mcp",
          path: "/docs/mcp.mdx",
          translatedLocales: ["zh-cn"],
          staleLocales: [],
        },
        {
          slug: "billing",
          path: "/docs/billing.md",
          translatedLocales: [],
          staleLocales: [],
        },
      ],
      "zh-cn",
    );

    expect(report).toBe(
      [
        "Docs translation coverage (zh-cn): 1/2",
        "missing: /docs/billing.md",
      ].join("\n"),
    );
  });

  test("reports stale translations before missing ones", () => {
    const report = formatReport([
      {
        slug: "mcp",
        path: "/docs/mcp.mdx",
        translatedLocales: ["zh-cn"],
        staleLocales: ["zh-cn"],
      },
    ]);

    expect(report).toContain(
      "stale (source newer than translation): /docs/mcp.mdx",
    );
  });
});
