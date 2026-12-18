import assert from "node:assert/strict";
import {
  copyFileSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { generatePages } from "../build/policyOverlay/generatePages";
import { loadOverlays } from "../build/policyOverlay/loadOverlays";
import {
  policyFromSearch,
  policySearch,
} from "../components/PolicyOverlay/selection";

test("policy defaults preserve explicit URL choices", () => {
  assert.equal(policyFromSearch(""), null);
  assert.equal(policyFromSearch("?other=1", "sap-base-v1"), "sap-base-v1");
  for (const explicit of ["sap-core-v1", "none", "", "unknown"]) {
    assert.equal(
      policyFromSearch(`?policy=${explicit}`, "sap-base-v1"),
      explicit,
    );
  }
});

test("Beta policy status is validated and preserved on generated pages", () => {
  const dir = mkdtempSync(join(tmpdir(), "ord-beta-policy-"));
  try {
    copyFileSync(
      "spec-extension/policy-levels/policy-overlay.schema.json",
      join(dir, "policy-overlay.schema.json"),
    );
    writeFileSync(
      join(dir, "test-beta.overlay.yaml"),
      JSON.stringify({
        policyId: "test:beta:v1",
        slug: "test-beta",
        title: "Test Beta",
        shortTitle: "Test Beta",
        description: "Test policy",
        sidebarPosition: 1,
        status: "beta",
        summary: "Beta requirements.",
        rules: [],
      }),
    );
    const { overlays } = loadOverlays(dir);
    assert.equal(overlays[0].status, "beta");
    generatePages(overlays, dir);
    assert.match(
      readFileSync(join(dir, "test-beta.md"), "utf8"),
      /feature-status-beta/,
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("None remains shareable when a site has a policy default", () => {
  const search = policySearch("?other=1&policy=sap-core-v1", "", "sap-base-v1");
  assert.equal(search, "other=1&policy=none");
  assert.equal(policyFromSearch(search, "sap-base-v1"), "none");
  assert.equal(
    policySearch(search, "sap-core-v1", "sap-base-v1"),
    "other=1&policy=sap-core-v1",
  );
  assert.equal(policySearch(search, ""), "other=1");
});
