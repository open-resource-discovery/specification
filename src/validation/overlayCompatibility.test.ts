import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);
for (const name of ["Document", "OrdOverlay"]) {
  ajv.addSchema(
    JSON.parse(
      fs.readFileSync(
        `./src/generated/spec/v1/schemas/${name}.schema.json`,
        "utf8",
      ),
    ),
    name,
  );
}
const validateResource = ajv.getSchema("Document#/definitions/Overlay");
const validateFile = ajv.getSchema("OrdOverlay");
assert.ok(validateResource);
assert.ok(validateFile);

const overlay = {
  ordId: "sap.foo:overlay:astronomy:v1",
  version: "1.0.0",
  releaseStatus: "active",
  visibility: "public",
};
const definition = {
  type: "ord:overlay:v1",
  mediaType: "application/json",
  url: "/overlay.json",
};
const target = {
  ordId: "sap.foo:apiResource:astronomy:v1",
  resourceDefinition: {
    type: "openapi-v3",
    mediaType: "application/json",
    visibility: "public",
  },
};

describe("Overlay publication contract", () => {
  it("limits target correlation IDs to 4096 characters including their prefix", () => {
    const prefix = "sap.foo:api:astronomy:";
    const correlationId = prefix + "a".repeat(4096 - prefix.length);
    const file = {
      ordOverlay: "0.1",
      target: { correlationIds: [correlationId] },
      patches: [
        {
          action: "merge",
          selector: { jsonPath: "$.info" },
          data: { description: "Enriched metadata" },
        },
      ],
    };
    assert.ok(validateFile(file), JSON.stringify(validateFile.errors));
    assert.equal(
      validateFile({
        ...file,
        target: { correlationIds: [`${correlationId}a`] },
      }),
      false,
    );
    assert.ok(
      validateFile.errors?.some((error) => error.keyword === "maxLength"),
    );
  });

  it("requires targets on standalone Overlay Resources", () => {
    assert.equal(validateResource(overlay), false);
    assert.ok(
      validateResource.errors?.some(
        (error) =>
          error.keyword === "required" &&
          error.params.missingProperty === "targets",
      ),
    );
  });

  it("keeps purpose and definitions optional with the required target", () => {
    assert.ok(
      validateResource({ ...overlay, targets: [target] }),
      JSON.stringify(validateResource.errors),
    );
    assert.ok(
      validateResource({ ...overlay, targets: [target], definitions: [] }),
    );
  });

  it("accepts legacy relationships and definition visibility", () => {
    assert.ok(
      validateResource({
        ...overlay,
        targets: [target],
        relatedApiResources: [
          { ordId: target.ordId, relationType: "ord:patches" },
        ],
        relatedEventResources: [
          {
            ordId: "sap.foo:eventResource:astronomy:v1",
            relationType: "ord:patches",
          },
        ],
        definitions: [
          {
            ...definition,
            visibility: "internal",
          },
        ],
      }),
      JSON.stringify(validateResource.errors),
    );
  });

  it("rejects purpose on standalone overlay definitions", () => {
    for (const resourcePurpose of [undefined, "foo.bar:governance"]) {
      assert.equal(
        validateResource({
          ...overlay,
          ...(resourcePurpose === undefined
            ? {}
            : { purpose: resourcePurpose }),
          targets: [target],
          definitions: [{ ...definition, purpose: "ord:ai-enrichment" }],
        }),
        false,
      );
      assert.ok(
        validateResource.errors?.some(
          (error) =>
            error.instancePath === "/definitions/0" &&
            error.keyword === "additionalProperties" &&
            error.params.additionalProperty === "purpose",
        ),
      );
    }
  });

  it("accepts distinct input and output purposes and visibility", () => {
    assert.ok(
      validateResource({
        ...overlay,
        visibility: "internal",
        purpose: "ord:ai-enrichment",
        targets: [
          {
            ...target,
            resourceDefinition: {
              ...target.resourceDefinition,
              purpose: "foo.bar:governance",
            },
          },
        ],
        definitions: [definition],
      }),
      JSON.stringify(validateResource.errors),
    );
  });

  it("limits explicit targets to one without requiring purpose", () => {
    assert.ok(validateResource({ ...overlay, targets: [target] }));
    assert.equal(validateResource({ ...overlay, targets: [] }), false);
    assert.equal(
      validateResource({ ...overlay, targets: [target, target] }),
      false,
    );
  });

  it("requires target identity and input-definition selection", () => {
    for (const property of ["ordId", "resourceDefinition"] as const) {
      const { [property]: _omitted, ...selection } = target;
      assert.equal(
        validateResource({ ...overlay, targets: [selection] }),
        false,
      );
      assert.ok(
        validateResource.errors?.some(
          (error) =>
            error.instancePath === "/targets/0" &&
            error.keyword === "required" &&
            error.params.missingProperty === property,
        ),
      );
    }
  });

  it("requires explicit input type, media type, and visibility without defaults", () => {
    for (const property of ["type", "mediaType", "visibility"] as const) {
      const { [property]: _omitted, ...input } = target.resourceDefinition;
      assert.equal(
        validateResource({
          ...overlay,
          targets: [{ ...target, resourceDefinition: input }],
        }),
        false,
      );
      assert.ok(
        validateResource.errors?.some(
          (error) =>
            error.instancePath === "/targets/0/resourceDefinition" &&
            error.keyword === "required" &&
            error.params.missingProperty === property,
        ),
      );
    }
  });

  it("retains self-contained and minimal ORD Overlay files", () => {
    const file = {
      ordOverlay: "0.1",
      patches: [
        {
          action: "merge",
          selector: { root: true },
          data: { info: { description: "Enriched" } },
        },
      ],
    };
    assert.ok(validateFile(file), JSON.stringify(validateFile.errors));
    assert.ok(
      validateFile({
        ...file,
        ordId: overlay.ordId,
        description: "Self-contained overlay",
        perspective: "system-instance",
        describedSystemType: { systemNamespace: "sap.foo" },
        describedSystemVersion: { version: "1.0.0" },
        describedSystemInstance: { globalId: "tenant-42" },
        visibility: "internal",
        target: { ordId: target.ordId, definitionType: "openapi-v3" },
        meta: { sourceSystem: "Enrichment pipeline" },
      }),
      JSON.stringify(validateFile.errors),
    );
  });
});
