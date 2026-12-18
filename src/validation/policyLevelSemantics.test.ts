import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import type { PolicyLevelsData } from "../build/policyOverlay/types";

const data = JSON.parse(
  fs.readFileSync("./src/generated/policy-levels.json", "utf8"),
) as PolicyLevelsData;
const base = data.levels["sap:base:v1"];
const core = data.levels["sap:core:v1"];

describe("Effective policy requirements", () => {
  it("keeps the complete Base general requirements in Core", () => {
    for (const baseRule of base.generalRules) {
      const inherited = core.generalRules.find(
        (rule) => rule.id === baseRule.id,
      );
      assert.ok(inherited, `Core is missing Base rule ${baseRule.id}`);
      assert.equal(inherited.note, baseRule.note);
      assert.equal(inherited.inheritedFrom, base.policyId);
    }
  });

  it("places definition visibility on EntityTypeDefinition.visibility", () => {
    const ruleId = "entity-type.definition-visibility";
    assert.ok(
      core.noteRulesByAnchor["entity-type-definition_visibility"]?.some(
        (rule) => rule.id === ruleId,
      ),
    );
    assert.equal(
      core.noteRulesByAnchor["entity-type_visibility"]?.some(
        (rule) => rule.id === ruleId,
      ) ?? false,
      false,
    );
  });

  it("keeps Capability.definitions optional for conditional Arazzo guidance", () => {
    assert.equal(core.badgeByAnchor.capability_definitions, undefined);
    const recommendation = core.noteRulesByAnchor.capability_definitions.find(
      (rule) => rule.id === "capability.workflow-arazzo",
    );
    assert.ok(recommendation?.appliesWhen);
    assert.match(recommendation.note, /arazzo-v1/);
  });

  it("covers Agent definitions with the existing definition access policies", () => {
    const accessPolicies = (anchor: string) =>
      core.noteRulesByAnchor[anchor]
        .filter((rule) => rule.id.startsWith("access-strategies."))
        .map((rule) => rule.id)
        .sort();
    assert.deepEqual(
      accessPolicies("agent-definition_accessstrategies"),
      accessPolicies("capability-definition_accessstrategies"),
    );
    assert.equal(accessPolicies("agent-definition_accessstrategies").length, 2);
  });
});
