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
const validate = ajv.getSchema("Document#/definitions/Tombstone");
assert.ok(validate);

const tombstone = { removalDate: "2020-12-02T14:12:59Z" };
const identities = {
  ordId: "sap.foo:apiResource:astronomy:v1",
  groupId: "sap.foo:domain:sap.foo:DomainName",
  groupTypeId: "sap.foo:domain",
};

describe("Tombstone identity", () => {
  for (const [property, value] of Object.entries(identities)) {
    it(`accepts a tombstone with only ${property}`, () => {
      assert.ok(
        validate({ ...tombstone, [property]: value }),
        JSON.stringify(validate.errors),
      );
    });
  }

  it("rejects tombstones with no identity property", () => {
    assert.equal(validate({ ...tombstone }), false);
    assert.ok(validate.errors?.some((error) => error.keyword === "oneOf"));
  });

  it("rejects tombstones with multiple identity properties", () => {
    for (const identity of [
      { ordId: identities.ordId, groupId: identities.groupId },
      { ordId: identities.ordId, groupTypeId: identities.groupTypeId },
      { groupId: identities.groupId, groupTypeId: identities.groupTypeId },
      identities,
    ]) {
      assert.equal(
        validate({ ...tombstone, ...identity }),
        false,
        JSON.stringify(identity),
      );
      assert.ok(validate.errors?.some((error) => error.keyword === "oneOf"));
    }
  });
});
