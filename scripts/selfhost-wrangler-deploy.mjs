#!/usr/bin/env node
// Deploy the self-host Wrangler fallback with the audit Workflow's Paid-plan
// limits when the account accepts them, and with the plan's defaults when it
// does not.
//
// Workers Paid accepts cpu_ms 300000 / subrequests 1000000. Workers Free
// rejects them (it caps subrequests at 50), so the same probe Alchemy uses
// decides: upload a throwaway Worker with the limits, and if Cloudflare
// refuses it, upload it again without limits. A failed no-limits upload is a
// real deploy problem, not a plan difference, so it fails the deploy.
//
//   node scripts/selfhost-wrangler-deploy.mjs             deploy both workers
//   node scripts/selfhost-wrangler-deploy.mjs --probe-only print paid/free and exit
import { spawnSync } from "node:child_process";
import {
  mkdtempSync,
  readFileSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { applyEdits, modify, parse } from "jsonc-parser";

const ROOT = process.cwd();
const AUDIT_CONFIG = "wrangler.selfhost-audit.jsonc";
const APP_CONFIG = "wrangler.selfhost.jsonc";
const GENERATED_FREE_CONFIG = {
  [AUDIT_CONFIG]: ".wrangler.selfhost-audit.no-limits.generated.jsonc",
  [APP_CONFIG]: ".wrangler.selfhost.no-limits.generated.jsonc",
};
const PROBE_NAME = "open-seo-selfhost-plan-check";
const PAID_LIMITS = { cpu_ms: 300_000, subrequests: 1_000_000 };
const probeOnly = process.argv.includes("--probe-only");

function readJsonc(file) {
  const errors = [];
  const value = parse(readFileSync(file, "utf8"), errors, {
    allowTrailingComma: true,
  });
  if (errors.length > 0) {
    throw new Error(`${file} is not valid JSONC (${errors.length} errors)`);
  }
  return value;
}

function wrangler(args, { inherit = false } = {}) {
  const command = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
  const result = spawnSync(command, ["exec", "wrangler", ...args], {
    cwd: ROOT,
    encoding: "utf8",
    stdio: inherit ? "inherit" : "pipe",
  });
  if (result.error) throw result.error;
  return result;
}

function tail(text, lines = 12) {
  return String(text ?? "")
    .trim()
    .split("\n")
    .slice(-lines)
    .join("\n");
}

function probe(limits) {
  const dir = mkdtempSync(path.join(tmpdir(), "open-seo-plan-check-"));
  const configPath = path.join(dir, "wrangler.jsonc");
  const audit = readJsonc(path.join(ROOT, AUDIT_CONFIG));
  writeFileSync(
    path.join(dir, "probe.js"),
    "export default { fetch: () => new Response(null, { status: 404 }) };\n",
  );
  writeFileSync(
    configPath,
    JSON.stringify(
      {
        name: PROBE_NAME,
        main: "./probe.js",
        compatibility_date: audit.compatibility_date,
        compatibility_flags: audit.compatibility_flags,
        workers_dev: false,
        ...(limits ? { limits } : {}),
      },
      null,
      2,
    ),
  );

  const deploy = wrangler(["deploy", "-c", configPath]);
  const created = deploy.status === 0;
  if (created) {
    const removed = wrangler(["delete", "-c", configPath, "--force"]);
    if (removed.status !== 0) {
      console.warn(
        `warning: could not delete the ${PROBE_NAME} probe Worker:\n${tail(removed.stderr)}`,
      );
    }
  }
  rmSync(dir, { recursive: true, force: true });
  return { created, stderr: deploy.stderr, stdout: deploy.stdout };
}

function detectPlan() {
  const paid = probe(PAID_LIMITS);
  if (paid.created) return true;

  const free = probe(undefined);
  if (free.created) return false;

  console.error("Could not determine the Workers plan.");
  console.error(`\nProbe with limits failed:\n${tail(paid.stderr)}`);
  console.error(`\nProbe without limits failed:\n${tail(free.stderr)}`);
  process.exit(1);
}

function removeGenerated(file) {
  try {
    unlinkSync(file);
  } catch {
    // Already gone, or never written.
  }
}

function deployConfig(config, paid) {
  if (paid) {
    return wrangler(["deploy", "-c", config, "--keep-vars"], {
      inherit: true,
    }).status;
  }

  const generated = GENERATED_FREE_CONFIG[config];
  const source = readFileSync(path.join(ROOT, config), "utf8");
  const edits = modify(source, ["limits"], undefined, {
    formattingOptions: { insertSpaces: true, tabSize: 2 },
  });
  writeFileSync(path.join(ROOT, generated), applyEdits(source, edits));
  try {
    return wrangler(["deploy", "-c", generated, "--keep-vars"], {
      inherit: true,
    }).status;
  } finally {
    removeGenerated(path.join(ROOT, generated));
  }
}

const paid = detectPlan();
if (probeOnly) {
  console.log(paid ? "paid" : "free");
  process.exit(0);
}
if (paid) {
  console.log(
    "Workers Paid detected: Workflows get 300s CPU and 1,000,000 subrequests.",
  );
} else {
  console.log(
    "Workers Free detected: deploying with plan defaults. Site audits and AI visibility need Workers Paid (docs/SELF_HOSTING_CLOUDFLARE.md).",
  );
}

const auditStatus = deployConfig(AUDIT_CONFIG, paid);
if (auditStatus !== 0) process.exit(auditStatus ?? 1);

const appStatus = deployConfig(APP_CONFIG, paid);
process.exit(appStatus ?? 1);
