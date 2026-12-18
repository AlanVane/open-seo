import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("pull request workflows", () => {
  it("never create or tear down preview deployments with repository secrets", () => {
    for (const file of readdirSync(".github/workflows")) {
      if (!/\.ya?ml$/.test(file)) continue;
      const raw = readFileSync(`.github/workflows/${file}`, "utf8");
      if (!/\bpull_request(?:_target)?\b/.test(raw)) continue;
      expect(raw, file).not.toContain("deploy:preview");
      expect(raw, file).not.toContain("secrets.ENV_PREVIEW");
    }
  });
});
