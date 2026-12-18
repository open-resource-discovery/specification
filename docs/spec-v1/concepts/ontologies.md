---
description: How ontologies and Entity Types connect APIs, Agents, and Capabilities in ORD.
title: Ontologies and Entity Types
---

# Ontologies and Entity Types

An ontology describes concepts, relationships, and constraints in a domain, data model, or API model.
ORD publishes it as a [Capability](../interfaces/Document#capability) with `type: "ontology"`.
The Capability SHOULD provide at least one machine-readable definition.
An *ontology Capability* is the catalog resource; its definitions contain the model.

[Entity Types](../interfaces/Document#entity-type) give individual business concepts stable ORD IDs.
APIs, Events, Data Products, Agents, and Capabilities reference those IDs to state which concepts they expose, contain, or use.
An Agent or skill can also declare a dependency on an ontology Capability when it needs the model at runtime.

## Entity Types and ontology Capabilities

An Entity Type represents a business concept or term, such as Workforce Person or Work Agreement.
Its ORD ID lets other resources reference that concept independently of an API protocol or ontology language.
Its optional `definitions` describe that Entity Type or aggregate.

An ontology Capability has its own ORD ID, version, release status, visibility, and ownership context.
Its definitions describe relationships, properties, axioms, and constraints across the model.

Not every ontology class needs an ORD Entity Type.
Publishers SHOULD create Entity Types for concepts that other resources need to discover or reference independently.
The ontology Capability SHOULD list the Entity Types it covers in `relatedEntityTypes`.

## Relationships to other ORD concepts

| Resource | Relationship to the ontology and Entity Types |
| --- | --- |
| [API Resource](../interfaces/Document#api-resource) | Uses `exposedEntityTypes` to identify exposed concepts. Its native contract defines operations, payloads, and protocol behavior. An API-model ontology can reference it through `relatedApiResources`. |
| [Event Resource](../interfaces/Document#event-resource) | Uses `exposedEntityTypes` to identify concepts in event payloads. Its native contract defines messages and protocol requirements. |
| [Data Product](./data-product.md) | Uses `relatedEntityTypes` to identify concepts in its data. Consumers can find ontologies that reference the same Entity Type IDs. |
| [Agent](./ai-agents-and-protocols.md) | Uses `relatedEntityTypes` for domain context and `exposedApiResources` for its interaction interfaces. Its `integrationDependencies` can reference APIs, ontologies, skills, or other required resources. |
| [Skills, plugins, and workflows](./ai-agents-and-protocols.md#agent-skills-plugins-and-workflows) | Are Capabilities that can use `relatedEntityTypes` for domain context and `integrationDependencies` for required resources. Workflows can identify orchestrated APIs through `relatedApiResources`. |
| Other ontology Capabilities | Use `relatedCapabilities` for catalog relationships. Imports and their semantics belong in the ontology definitions. |

Packages, Products, and Groups provide ownership, product context, and classification through `partOfPackage`, `partOfProducts`, and `partOfGroups`.

Shared Entity Type references describe a connection between resources; they do not declare that one resource requires another.
An Agent or Capability that needs an ontology uses an [Integration Dependency](./integration-dependency.md), with the ontology's ORD ID in an aspect's `capabilities` list.
An ontology import alone SHOULD NOT be modeled as a runtime Integration Dependency.

![ORD ontology publication and consumption model](/img/ontology-publication.svg "ORD ontology publication and consumption model")

Providers publish the resources and relationships they own.
An aggregator can resolve cross-provider references and derive reverse navigation, such as finding APIs and ontologies for an Entity Type.

## Workforce Assistant walkthrough

The example uses two providers: one publishes the workforce model and API, and the other publishes an Agent that uses them.

1. The workforce provider publishes Workforce Person and Work Agreement as Entity Types, and an ontology Capability that references both through `relatedEntityTypes`.
2. Its Workforce MCP API exposes those concepts through `exposedEntityTypes`. The MCP protocol defines the available tools and their input and output contracts.
3. The assistant provider publishes a Workforce Assistant Agent with the same `relatedEntityTypes` references. Its `exposedApiResources` points to a separate A2A API for invoking the Agent.
4. The Agent declares an Integration Dependency with two mandatory aspects: the ontology Capability for its model definitions, and the Workforce API for data access. Both aspects must be fulfilled; the shared Entity Type references alone do not express these requirements.
5. A runtime resolves the referenced resources, retrieves a definition it supports, and configures API access. It can use the ontology when interpreting workforce data and the MCP API when retrieving it. Authentication, authorization, and execution remain runtime concerns.

The A2A Agent Card describes the interaction API; its protocol-level skills are distinct from ORD `agent-skill` Capabilities.
The following fragment shows the Agent's resource references and its two dependency aspects:

```json
{
  "agents": [
    {
      "ordId": "example.assistant:agent:workforceAssistant:v1",
      "relatedEntityTypes": [
        "example:entityType:WorkforcePerson:v1",
        "example:entityType:WorkAgreement:v1"
      ],
      "exposedApiResources": [
        { "ordId": "example.assistant:apiResource:workforceAssistant:v1" }
      ],
      "integrationDependencies": [
        "example.assistant:integrationDependency:workforceAccess:v1"
      ]
    }
  ],
  "integrationDependencies": [
    {
      "ordId": "example.assistant:integrationDependency:workforceAccess:v1",
      "mandatory": true,
      "aspects": [
        {
          "description": "Retrieve the workforce model",
          "mandatory": true,
          "capabilities": [
            { "ordId": "example:capability:workforceOntology:v1" }
          ]
        },
        {
          "description": "Read workforce data",
          "mandatory": true,
          "apiResources": [
            { "ordId": "example:apiResource:workforce:v1" }
          ]
        }
      ]
    }
  ]
}
```

The complete [workforce provider](../examples/document-ontologies) and [assistant provider](../examples/document-ontology-agent) examples include the required resource metadata.
Skills and plugins use the same dependency mechanism when they need ontology definitions or APIs.

## Domain, data, and API model ontologies

The model level describes the artifact's scope; its definition language does not determine that level.
ORD has no property for declaring it, so providers can explain the scope in the Capability's description and relationships.

| Model level | Scope | Typical content |
| --- | --- | --- |
| Domain model | Business meaning independent of a technical contract | Concepts, relationships, classifications, and business constraints |
| Data model | A concrete data representation | Structures, properties, keys, and validation constraints |
| API model | The model exposed by an API contract | API objects, fields, payload structures, and constraints |

A data-model or API-model ontology can reference its conceptual Entity Types through `relatedEntityTypes`.
An API-model ontology can additionally use `relatedApiResources` to identify the API it describes.
The API's native contract remains authoritative for its protocol and operations.

## Definition type and serialization

The definition `type` identifies the specification that applies to the artifact.
The `mediaType` identifies its serialization, which determines the parser a consumer needs.

| Definition `type` | Use for | `mediaType` |
| --- | --- | --- |
| `rdf-v1.1` | A generic [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/) graph when no more specific type applies | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `rdfs-v1.1` | A vocabulary or schema based on [RDF Schema 1.1](https://www.w3.org/TR/rdf-schema/) | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `owl-v2` | An [OWL 2](https://www.w3.org/TR/owl2-overview/) ontology represented as an RDF graph | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `shacl-v1.0` | A [SHACL](https://www.w3.org/TR/shacl/) shapes graph for validating RDF data | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `linkml` | A native [LinkML](https://linkml.io/linkml/) schema for a domain or data model | `application/yaml` or `application/json` |
| `ossie-ontology` | A native [Apache Ossie ontology document](https://github.com/apache/ossie/blob/main/ontology/ontology.md) | `application/yaml` or `application/json` |
| `sap-csn-interop-effective-v1` | A [CSN Interop Effective](https://sap.github.io/csn-interop-specification/) domain model export | `application/json` |

The RDF-based types SHOULD use the serializations listed above.
Other RDF 1.1 serializations MAY be used, but consumers might not support them.

### Choosing a definition type

Use the most specific type that identifies the artifact's semantics.
OWL's [RDF-based semantics](https://www.w3.org/TR/owl2-rdf-based-semantics/) extends RDFS semantics, so an OWL ontology commonly contains RDF and RDFS terms.
Use `owl-v2` for that ontology; ordinary use of `rdfs:label`, `rdfs:subClassOf`, or other RDF/RDFS terms needs neither extra definition entries nor a combined profile.
Use `rdfs-v1.1` for vocabularies that define RDFS classes, properties, hierarchies, domains, and ranges without claiming OWL semantics.

The generic `rdf-v1.1` type SHOULD be used when no more specific type applies.
Its `purpose` SHOULD identify the graph's role if that role is otherwise unclear, such as `example:ontology-mappings` for a mapping graph.
A definition's type identifies its main specification, not every vocabulary used within it.

### Native LinkML and Ossie models

Use `linkml` for the native LinkML schema.
An OWL or SHACL artifact generated from that schema uses `owl-v2` or `shacl-v1.0`, respectively.
Publishing them together does not establish semantic equivalence or lossless conversion.

Use `ossie-ontology` for Ossie's ontology format, which describes enterprise concepts, relationships, and business rules.
The separate Ossie core semantic-model and mapping formats need their own Specification IDs.
An Ossie ontology document MUST declare its specification version in its `version` property; this is separate from the Capability's ORD `version`.
The upstream specification is currently in development, so consumers must check support for that version.
Both native formats MUST use `application/yaml` or `application/json`.

### Business vocabularies with SKOS

[SKOS](https://www.w3.org/TR/skos-reference/) describes business vocabularies, thesauri, taxonomies, classification schemes, and code lists.
Examples include [EuroVoc](https://op.europa.eu/en/web/eu-vocabularies/dataset/-/resource?uri=http://publications.europa.eu/resource/dataset/eurovoc), the [Library of Congress Subject Headings](https://id.loc.gov/authorities/subjects.html), and [AGROVOC](https://www.fao.org/agrovoc/).

SKOS is an RDF vocabulary, not a separate definition type.
A standalone SKOS concept scheme uses `rdf-v1.1`; one included in an OWL ontology uses `owl-v2`.
An ontology can align concepts with external vocabularies through properties such as `skos:exactMatch` and `skos:closeMatch`.
These alignments belong in the definition, rather than in ORD resource relationships.
A SKOS concept scheme alone does not constrain the allowed values in a data model.

### Publishing multiple serializations

Publishers MAY provide the same definition in several serializations, using the same `type` and a different `mediaType` for each entry.
For example, an OWL ontology can have JSON-LD and Turtle definitions, both using `owl-v2`.
Consumers select a serialization they support; the [resource definition rules](../index.md#resource-definitions) govern uniqueness and default selection.

### Publishing OWL and SHACL together

An OWL ontology and complementary SHACL shapes MAY be separate definitions of the same Capability.
Their types distinguish their roles, and SHACL validation does not imply OWL reasoning.

### Combined processing profiles

If no single built-in type identifies the required processing contract, the artifact SHOULD use a [Specification ID](./identifiers.md#specification-id) that defines the combined profile.
For example, a profile can require both OWL reasoning and SHACL validation of one artifact.
Ordinary RDF/RDFS vocabulary use within an OWL ontology remains covered by `owl-v2`.
Listing the same URL under several types does not specify how to process the graph.

### RDF and RDFS versions

The built-in types target RDF 1.1 and RDF Schema 1.1.
[RDF 1.1 changed the RDF 1.0 model](https://www.w3.org/TR/rdf11-new/), while [RDF Schema 1.1 retained the technical content of the 2004 Recommendation](https://www.w3.org/TR/rdf-schema/#sotd).
A legacy contract requiring a version distinction not covered by a built-in type can use a Specification ID.

## Schema axioms and individual assertions

OWL definitions can contain [schema axioms and assertions about individuals](https://www.w3.org/TR/owl2-syntax/#Axioms), including stable reference individuals and controlled values.
Closed enumerations can be expressed with [OWL `ObjectOneOf` and `DataOneOf`](https://www.w3.org/TR/owl2-syntax/#Enumeration_of_Individuals).
Operational instance data, populated knowledge graphs, and their query interfaces remain downstream concerns.

## Mapping Entity Types to ontology concepts

`relatedEntityTypes` identifies the Entity Types covered or used by the ontology.
It does not identify the corresponding ontology class or establish semantic equivalence, schema compatibility, or business-record identity.
ORD provides no standard mapping from an Entity Type ORD ID to an ontology IRI.
Consumers MUST NOT infer that mapping from similar titles or local identifiers.

## Mapping artifacts and transformations

A separately governed bridge ontology can be its own ontology Capability, with definitions that import source and target ontologies and describe their correspondences.
`relatedCapabilities` can reference those ontology Capabilities; an agreed profile can define source and target roles through namespaced `relationType` values.
ORD does not standardize those mapping roles.

An ORD resource's `version` and `releaseStatus` describe the resource as a whole.
Per-entry provenance, confidence, source-version references, and lifecycle metadata belong in the mapping artifact, under its format or profile.
A separately governed mapping set can be its own Capability with an appropriate Specification ID; ORD has no dedicated mapping-set type or per-entry lifecycle model.

Interpreting or aligning ontologies can require procedural processing.
An RDF definition's mapping `purpose` does not identify a transformation algorithm or its execution semantics.
A separately governed script or SPARQL CONSTRUCT query needs its own resource and a Specification ID identifying its format and processing contract.
Execution and reasoning remain consumer responsibilities.

Providers should maintain overlapping definitions from a common source where possible and update affected resource versions when that source changes.
Ontologies incorporating external content need a process for tracking imported sources and versions.

## SPARQL access

Publishing an ontology does not imply a provider-side [SPARQL endpoint](https://www.w3.org/TR/sparql11-query/).
An aggregator or knowledge graph can offer a query interface; ORD does not standardize that access.
