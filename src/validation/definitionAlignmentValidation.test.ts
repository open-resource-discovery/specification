import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const schema = JSON.parse(
  fs.readFileSync(
    "./src/generated/spec/v1/schemas/Document.schema.json",
    "utf8",
  ),
);
const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);
ajv.addSchema(schema, "Document");

const validateEntityType = ajv.getSchema("Document#/definitions/EntityType");
const validateEntityTypeDef = ajv.getSchema(
  "Document#/definitions/EntityTypeDefinition",
);
const validateApiResource = ajv.getSchema("Document#/definitions/ApiResource");
const validateAgent = ajv.getSchema("Document#/definitions/Agent");
assert.ok(validateEntityType);
assert.ok(validateEntityTypeDef);
assert.ok(validateApiResource);
assert.ok(validateAgent);

const entityTypeDoc = JSON.parse(
  fs.readFileSync("./examples/documents/document-entity-types.json", "utf8"),
);
const agentDoc = JSON.parse(
  fs.readFileSync("./examples/documents/document-agents.json", "utf8"),
);

const entityTypeBase = entityTypeDoc.entityTypes[0];
const entityTypeDefBase = {
  type: "sap-csn-interop-effective-v1",
  mediaType: "application/json",
  url: "/entityTypes/BusinessPartner/model.json",
  visibility: "private",
};

describe("Aligned resource definitions across resource types", () => {
  it("accepts EntityTypeDefinition with optional purpose using the shared Concept ID model", () => {
    for (const def of [
      entityTypeDefBase,
      { ...entityTypeDefBase, purpose: "ord:ai-enrichment" },
      { ...entityTypeDefBase, purpose: "ord:agent-security-permissions" },
      { ...entityTypeDefBase, purpose: "foo.bar:domain-glossary" },
    ]) {
      assert.ok(
        validateEntityTypeDef(def),
        JSON.stringify(validateEntityTypeDef.errors),
      );
    }
  });

  it("rejects invalid purpose values on EntityTypeDefinition", () => {
    for (const purpose of ["invalid-purpose", "", 123]) {
      assert.equal(
        validateEntityTypeDef({ ...entityTypeDefBase, purpose }),
        false,
        String(purpose),
      );
    }
  });

  it("accepts multiple serializations and complementary purposes on EntityType, ApiResource, and Agent", () => {
    assert.ok(
      validateEntityType({
        ...entityTypeBase,
        definitions: [
          entityTypeDefBase,
          {
            ...entityTypeDefBase,
            mediaType: "text/yaml",
            url: "/entityTypes/BusinessPartner/model.yaml",
          },
          {
            ...entityTypeDefBase,
            url: "/entityTypes/BusinessPartner/model.ai.json",
            purpose: "ord:ai-enrichment",
          },
        ],
      }),
      JSON.stringify(validateEntityType.errors),
    );

    const apiResource = agentDoc.apiResources[0];
    assert.ok(
      validateApiResource({
        ...apiResource,
        apiProtocol: "rest",
        resourceDefinitions: [
          {
            type: "openapi-v3",
            mediaType: "application/json",
            url: "/api/openapi.json",
          },
          {
            type: "openapi-v3",
            mediaType: "text/yaml",
            url: "/api/openapi.yaml",
          },
        ],
      }),
      JSON.stringify(validateApiResource.errors),
    );

    const agent = agentDoc.agents[0];
    assert.ok(
      validateAgent({
        ...agent,
        definitions: [
          ...agent.definitions,
          {
            ...agent.definitions[0],
            mediaType: "text/yaml",
            url: "/definitions/fulfillment-agent-objectives.yaml",
          },
          {
            ...agent.definitions[0],
            url: "/definitions/fulfillment-agent-objectives.ai.json",
            purpose: "ord:ai-enrichment",
          },
        ],
      }),
      JSON.stringify(validateAgent.errors),
    );
  });
});
