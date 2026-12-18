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
  fs.readFileSync("examples/documents/document-sql-api.json", "utf8"),
) as OrdDocument;

describe("SQL API protocol", () => {
  it("accepts a generic SQL interface with explicit connection details and SAP SQL metadata", () => {
    assert.ok(validate(example), JSON.stringify(validate.errors));
    const api = example.apiResources?.[0];
    assert.ok(api);
    assert.equal(api.apiProtocol, "sql");
    assert.equal(
      api.resourceDefinitions?.[0].type,
      "sap-sql-api-definition-v1",
    );
  });

  it("continues to accept the existing SAP SQL API protocol", () => {
    const document = structuredClone(example);
    const api = document.apiResources?.[0];
    assert.ok(api);
    api.apiProtocol = "sap-sql-api-v1";
    assert.ok(validate(document), JSON.stringify(validate.errors));
  });

  it("requires an unregistered SQL protocol variant to use a Specification ID", () => {
    const document = structuredClone(example);
    const api = document.apiResources?.[0];
    assert.ok(api);
    api.apiProtocol = "sql-v999";
    assert.equal(validate(document), false);
    api.apiProtocol = "example:sql-query-interface:v1";
    api.resourceDefinitions = [
      {
        type: "sap-csn-interop-effective-v1",
        mediaType: "application/json",
        url: "/models/inventory.csn.json",
      },
    ];
    assert.ok(validate(document), JSON.stringify(validate.errors));
  });
});
