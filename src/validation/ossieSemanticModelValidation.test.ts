import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import Ajv from "ajv";
import addFormats from "ajv-formats";
import type { OrdDocument } from "../generated/spec/v1/types/Document";

const schema = JSON.parse(
  fs.readFileSync("src/generated/spec/v1/schemas/Document.schema.json", "utf8"),
);
const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);
const validate = ajv.compile<OrdDocument>(schema);
const example = JSON.parse(
  fs.readFileSync(
    "examples/documents/document-ossie-semantic-model.json",
    "utf8",
  ),
) as OrdDocument;

describe("Ossie core semantic models", () => {
  it("accepts the same model as API metadata and as an ontology Capability definition", () => {
    assert.ok(validate(example), JSON.stringify(validate.errors));
    const api = example.apiResources?.[0];
    const capability = example.capabilities?.[0];
    assert.ok(api?.resourceDefinitions);
    assert.ok(capability?.definitions);
    const apiModels = api.resourceDefinitions.filter(
      (entry) => entry.type === "ossie-semantic-model",
    );
    assert.deepEqual(apiModels, capability.definitions);
    assert.equal(api.resourceDefinitions[0].type, "openapi-v3");
  });

  it("describes the same logical fields as the API interface", () => {
    const model = JSON.parse(
      fs.readFileSync(
        "examples/definitions/workforce.ossie-semantic-model.json",
        "utf8",
      ),
    );
    const openApi = JSON.parse(
      fs.readFileSync("examples/definitions/workforce.openapi.json", "utf8"),
    );
    assert.deepEqual(
      model.datasets[0].fields
        .map((field: { name: string }) => field.name)
        .sort(),
      Object.keys(openApi.components.schemas.WorkforcePerson.properties).sort(),
    );
  });
});
