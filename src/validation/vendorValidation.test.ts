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
const validate = ajv.getSchema("Document#/definitions/Vendor");
assert.ok(validate);

const vendor = { ordId: "example:vendor:Example:", title: "Example Vendor" };

describe("Vendor identifiers", () => {
  it("accepts a namespace-aligned Vendor", () => {
    assert.ok(validate(vendor), JSON.stringify(validate.errors));
    assert.ok(
      validate({ ...vendor, vendorNamespaces: ["example"] }),
      JSON.stringify(validate.errors),
    );
  });

  it("accepts an authority-registered Vendor with or without vendor namespaces", () => {
    const authorityRegisteredVendor = {
      ordId: "example.partners:vendor:partner-123:",
      title: "Partner 123",
    };

    assert.ok(
      validate(authorityRegisteredVendor),
      JSON.stringify(validate.errors),
    );
    assert.ok(
      validate({
        ...authorityRegisteredVendor,
        vendorNamespaces: ["partner123", "partner456"],
      }),
      JSON.stringify(validate.errors),
    );
  });

  it("rejects a Vendor ID under a sub-context namespace", () => {
    assert.equal(
      validate({
        ...vendor,
        ordId: "example.partners.internal:vendor:partner-123:",
      }),
      false,
    );
    assert.ok(validate.errors?.some((error) => error.keyword === "pattern"));
  });

  it("accepts multiple vendor namespaces for a namespace-aligned Vendor", () => {
    assert.ok(
      validate({ ...vendor, vendorNamespaces: ["example", "partner123"] }),
      JSON.stringify(validate.errors),
    );
  });

  it("requires vendorNamespaces to be an array", () => {
    assert.equal(validate({ ...vendor, vendorNamespaces: "example" }), false);
    assert.ok(validate.errors?.some((error) => error.keyword === "type"));
  });

  it("requires every vendor namespace to use the top-level namespace syntax", () => {
    for (const namespace of [
      "example.partner",
      "",
      "Example",
      "example-partner",
    ]) {
      assert.equal(
        validate({ ...vendor, vendorNamespaces: ["example", namespace] }),
        false,
      );
      assert.ok(validate.errors?.some((error) => error.keyword === "pattern"));
    }
  });

  it("rejects non-string vendor namespace entries", () => {
    assert.equal(
      validate({ ...vendor, vendorNamespaces: ["example", 123] }),
      false,
    );
    assert.ok(validate.errors?.some((error) => error.keyword === "type"));
  });

  it("rejects empty vendor namespace declarations", () => {
    assert.equal(validate({ ...vendor, vendorNamespaces: [] }), false);
    assert.ok(validate.errors?.some((error) => error.keyword === "minItems"));
  });

  it("rejects duplicate vendor namespaces", () => {
    assert.equal(
      validate({ ...vendor, vendorNamespaces: ["example", "example"] }),
      false,
    );
    assert.ok(
      validate.errors?.some((error) => error.keyword === "uniqueItems"),
    );
  });

  it("rejects the replaced singular vendorNamespace property", () => {
    assert.equal(validate({ ...vendor, vendorNamespace: "example" }), false);
    assert.ok(
      validate.errors?.some(
        (error) => error.keyword === "additionalProperties",
      ),
    );
  });
});

describe("Vendor correlation IDs", () => {
  it("keeps correlationIds optional for existing vendors", () => {
    assert.ok(validate(vendor), JSON.stringify(validate.errors));
  });

  it("accepts multiple standardized CRM references with leading zeros", () => {
    assert.ok(
      validate({
        ...vendor,
        correlationIds: [
          "sap:crmCustomer:0098765432",
          "sap:crmCustomer:0012345678",
        ],
      }),
      JSON.stringify(validate.errors),
    );
  });

  it("accepts local identifiers beyond the old length and charset restrictions", () => {
    for (const correlationId of [
      `sap:crmCustomer:${"a".repeat(240)}`,
      "sap.cld:tenant:Tenant ID: äöü #1",
      "sap:crmCustomer:urn:example:0098765432",
    ]) {
      assert.ok(
        validate({ ...vendor, correlationIds: [correlationId] }),
        JSON.stringify(validate.errors),
      );
    }
  });

  it("limits the complete correlation ID to 4096 Unicode code points", () => {
    const prefix = "sap:crmCustomer:";
    for (const character of ["a", "😀"]) {
      const correlationId = prefix + character.repeat(4096 - prefix.length);
      assert.ok(
        validate({ ...vendor, correlationIds: [correlationId] }),
        JSON.stringify(validate.errors),
      );
      assert.equal(
        validate({ ...vendor, correlationIds: [correlationId + character] }),
        false,
      );
      assert.ok(
        validate.errors?.some((error) => error.keyword === "maxLength"),
      );
    }
  });

  it("applies the correlation ID syntax and rejects line breaks", () => {
    for (const correlationId of [
      "0098765432",
      "sap:crmCustomer:",
      "Sap:crmCustomer:0098765432",
      "sap:crm Customer:0098765432",
      "sap:crmCustomer:0098\n765432",
      "sap:crmCustomer:0098\r765432",
    ]) {
      assert.equal(
        validate({ ...vendor, correlationIds: [correlationId] }),
        false,
      );
      assert.ok(validate.errors?.some((error) => error.keyword === "pattern"));
    }
  });
});
