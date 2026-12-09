import { describe, expect, it } from "vitest";
import { AUDIT_ISSUE_TYPES, getIssueDescriptor } from "./audit-issues";
import { AUDIT_ISSUE_ZH } from "./audit-issues-zh";

describe("audit issue copy", () => {
  it("has Chinese copy for every issue type", () => {
    for (const issueType of Object.keys(AUDIT_ISSUE_TYPES)) {
      const zh = AUDIT_ISSUE_ZH[issueType];
      expect(zh?.title, issueType).toBeTruthy();
      expect(zh?.explanation, issueType).toBeTruthy();
      expect(zh?.howToFix, issueType).toBeTruthy();
    }
  });

  it("returns Chinese copy without changing the severity", () => {
    const descriptor = getIssueDescriptor("missing-title", "zh-CN");
    expect(descriptor?.title).toBe("缺少标题标签");
    expect(descriptor?.severity).toBe("critical");
    expect(getIssueDescriptor("missing-title")?.title).toBe(
      "Missing title tag",
    );
  });
});
