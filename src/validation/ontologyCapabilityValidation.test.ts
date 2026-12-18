import assert from "node:assert";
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
const validate = ajv.compile(schema);

function ontologyDocument(definitionType: string) {
  return {
    openResourceDiscovery: "1.17",
    perspective: "system-version",
    policyLevels: [],
    describedSystemVersion: { version: "1.0.0" },
    capabilities: [
      {
        ordId: "example:capability:workforceOntology:v1",
        title: "Workforce Ontology",
        type: "ontology",
        version: "1.0.0",
        releaseStatus: "active",
        visibility: "public",
        partOfPackage: "example:package:workforce:v1",
        definitions: [
          {
            type: definitionType,
            mediaType: "application/ld+json",
            url: "/ontologies/workforce.jsonld",
          },
          {
            type: definitionType,
            mediaType: "text/turtle",
            url: "/ontologies/workforce.ttl",
          },
        ],
      },
    ],
  };
}

describe("Ontology publication validation", () => {
  for (const definitionType of [
    "rdf-v1.1",
    "rdfs-v1.1",
    "owl-v2",
    "shacl-v1.0",
  ]) {
    it(`accepts ${definitionType} in JSON-LD and Turtle serializations`, () => {
      assert.equal(validate(ontologyDocument(definitionType)), true);
    });
  }

  it("does not treat SPARQL as an ontology definition type", () => {
    assert.equal(validate(ontologyDocument("sparql-v1.1")), false);
  });

  it("accepts parallel OWL ontology and SHACL shapes definitions", () => {
    const document = ontologyDocument("owl-v2");
    document.capabilities[0].definitions = [
      {
        type: "owl-v2",
        mediaType: "text/turtle",
        url: "/ontologies/workforce.ttl",
      },
      {
        type: "shacl-v1.0",
        mediaType: "text/turtle",
        url: "/ontologies/workforce-shapes.ttl",
      },
    ];
    assert.equal(validate(document), true);
  });

  it("accepts CSN Interop Effective as an ontology definition", () => {
    const document = ontologyDocument("sap-csn-interop-effective-v1");
    document.capabilities[0].definitions = [
      {
        type: "sap-csn-interop-effective-v1",
        mediaType: "application/json",
        url: "/ontologies/workforce.csn.json",
      },
    ];
    assert.equal(validate(document), true);
  });

  for (const definitionType of ["linkml", "ossie-ontology"]) {
    it(`accepts ${definitionType} in YAML and JSON serializations`, () => {
      const document = ontologyDocument(definitionType);
      document.capabilities[0].definitions = [
        {
          type: definitionType,
          mediaType: "application/yaml",
          url: `/ontologies/workforce.${definitionType}.yaml`,
        },
        {
          type: definitionType,
          mediaType: "application/json",
          url: `/ontologies/workforce.${definitionType}.json`,
        },
      ];
      assert.equal(validate(document), true);
    });
  }
});
