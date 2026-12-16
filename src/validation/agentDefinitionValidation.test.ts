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
const validate = ajv.getSchema("Document#/definitions/Agent");
assert.ok(validate);

const example = JSON.parse(
  fs.readFileSync("./examples/documents/document-agents.json", "utf8"),
);
const agent = example.agents[0];

describe("Agent definitions", () => {
  it("accepts complementary objectives and test-case definitions alongside an exposed A2A API", () => {
    assert.ok(
      validate({
        ...agent,
        definitions: [
          ...agent.definitions,
          {
            type: "example:agent-test-cases:v1",
            mediaType: "application/json",
            url: "/agents/fulfillment/test-cases.json",
            visibility: "internal",
          },
        ],
      }),
      JSON.stringify(validate.errors),
    );
    const api = example.apiResources.find(
      (resource: { ordId: string }) =>
        resource.ordId === agent.exposedApiResources[0].ordId,
    );
    assert.equal(api.apiProtocol, "a2a");
    assert.equal(api.resourceDefinitions[0].type, "a2a-agent-card");
  });

  it("keeps definitions optional for existing Agents", () => {
    const { definitions: _definitions, ...existingAgent } = agent;
    assert.ok(validate(existingAgent), JSON.stringify(validate.errors));
  });

  it("accepts custom Specification IDs beyond the objectives example", () => {
    assert.ok(
      validate({
        ...agent,
        definitions: [
          {
            type: "example:agent-evaluation:v2",
            mediaType: "application/json",
            url: "/agents/fulfillment/evaluation.json",
          },
        ],
      }),
      JSON.stringify(validate.errors),
    );
  });

  it("rejects unqualified definition types, including the API-only Agent Card token", () => {
    for (const type of [
      "agent-objectives",
      "a2a-agent-card",
      "example:agent-test-cases:1",
    ]) {
      assert.equal(
        validate({
          ...agent,
          definitions: [{ ...agent.definitions[0], type }],
        }),
        false,
        type,
      );
      assert.ok(validate.errors?.some((error) => error.keyword === "pattern"));
    }
  });
});
