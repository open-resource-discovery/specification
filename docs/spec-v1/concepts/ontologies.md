---
description: How ontologies and Entity Types connect APIs, Agents, and Capabilities in ORD.
title: Ontologies and Entity Types
---

# Ontologies and Entity Types

An ontology is a formal, machine-readable model of shared meaning.
It defines the concepts in a domain, how they relate to one another, and the rules or constraints that govern them, independently of any specific protocol or wire format.

ORD publishes an ontology as a [Capability](../interfaces/Document#capability) with `type: "ontology"`, called an *ontology Capability* below.
The Capability is the catalog entry with its own [ORD ID](./identifiers.md#ord-id), [lifecycle](./versioning-and-lifecycle.md), and ownership; its machine-readable `definitions` (at least one SHOULD be provided) carry the ontology itself.

[Entity Types](../interfaces/Document#entity-type) give individual business concepts stable ORD IDs.
APIs, Events, Data Products, Agents, Capabilities, and ontologies all reference those IDs to connect technical contracts to shared business concepts.
When an Agent or skill needs the ontology at runtime, it declares an explicit dependency on the ontology Capability.

## Entity Types and ontology Capabilities

An [Entity Type](./grouping-and-bundling.md#entity-type) represents a business concept or term, such as Workforce Person or Work Agreement.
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
| [API Resource](../interfaces/Document#api-resource) | Uses `exposedEntityTypes` to identify exposed concepts. Its native contract defines operations, payloads, and protocol behavior. An ontology that formalizes the semantics behind an API can reference it through `relatedApiResources`. |
| [Event Resource](../interfaces/Document#event-resource) | Uses `exposedEntityTypes` to identify concepts in event payloads. Its native contract defines messages and protocol requirements. |
| [Data Product](./data-product.md) | Uses `relatedEntityTypes` to identify concepts in its data. Consumers can find ontologies that reference the same Entity Type IDs. |
| [Agent](./ai-agents-and-protocols.md) | Uses `relatedEntityTypes` for domain context and `exposedApiResources` for its interaction interfaces. Its `integrationDependencies` can reference APIs, ontologies, skills, or other required resources. |
| [Skills, plugins, and workflows](./ai-agents-and-protocols.md#agent-skills-plugins-and-workflows) | Capabilities that can use `relatedEntityTypes` for domain context and `integrationDependencies` for required resources. Workflows can identify orchestrated APIs through `relatedApiResources`. |
| Other ontology Capabilities | Referenced through `relatedCapabilities` for catalog relationships. Imports and their semantics belong in the ontology definitions. |

[Packages](./grouping-and-bundling.md#package), [Products](./grouping-and-bundling.md#product), and [Groups](./grouping-and-bundling.md#groups) provide ownership, product context, and classification through `partOfPackage`, `partOfProducts`, and `partOfGroups`.

Shared Entity Type references describe a connection between resources; they do not declare that one resource requires another.
An Agent or Capability that needs an ontology uses an [Integration Dependency](./integration-dependency.md), with the ontology's ORD ID in an aspect's `capabilities` list.
An ontology import alone SHOULD NOT be modeled as a runtime Integration Dependency.

![ORD ontology publication and consumption model](/img/ontology-publication.svg)

[Providers](../index.md#ord-provider) publish the resources and relationships they own.
An [ORD aggregator](../index.md#ord-aggregator) can resolve cross-provider references and derive reverse navigation, such as finding APIs and ontologies for an Entity Type.

## Workforce Assistant walkthrough

The example uses two systems: one publishes the workforce model and API, and the other publishes an Agent that uses them.

1. The workforce system publishes Workforce Person and Work Agreement as Entity Types, and an ontology Capability that references both through `relatedEntityTypes`.
2. Its Workforce [MCP](./ai-agents-and-protocols.md#consuming-capabilities-dependencies) API exposes those concepts through `exposedEntityTypes`. The MCP protocol defines the available tools and their input and output contracts.
3. The assistant system publishes a Workforce Assistant Agent with the same `relatedEntityTypes` references. Its `exposedApiResources` points to a separate [A2A](./ai-agents-and-protocols.md#exposing-capabilities-interaction) API for invoking the Agent.
4. The Agent declares a mandatory Integration Dependency with two mandatory aspects: the ontology Capability for its model definitions, and the Workforce API for data access. Shared Entity Type references alone do not declare these runtime requirements.
5. A runtime resolves the referenced resources, retrieves a definition it supports, and configures API access. It can use the ontology when interpreting workforce data and the MCP API when retrieving it. Authentication, authorization, and execution remain runtime concerns.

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

The [workforce system](../examples/document-ontologies) and [assistant system](../examples/document-ontology-agent) examples show the complete ORD documents, including Packages, Entity Types, and API definitions.
The [A2A Agent Card](./ai-agents-and-protocols.md#exposing-capabilities-interaction) describes the interaction API; its protocol-level skills are distinct from ORD [`agent-skill` Capabilities](./ai-agents-and-protocols.md#agent-skills-as-capabilities).
[Skills and plugins](./ai-agents-and-protocols.md#agent-skills-plugins-and-workflows) use the same dependency mechanism when they need ontology definitions or APIs.

## Ontology scope

An ontology can stay purely conceptual (business concepts, relationships, and rules) or formalize concrete data structures and validation constraints (for example, with SHACL, LinkML, or CSN Interop).
In both cases, it complements rather than replaces technical contracts: API and Event definitions remain authoritative for operations, payloads, and protocol behavior.
Ontology definitions can include [schema axioms and stable reference individuals or controlled values](https://www.w3.org/TR/owl2-syntax/#Axioms), while operational instance data, populated knowledge graphs, and query interfaces (such as SPARQL) remain downstream concerns.
Use the Capability's description, `relatedEntityTypes`, and `relatedApiResources` to make its scope clear to consumers.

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
| `ossie-semantic-model` | An [Apache Ossie core semantic model](https://github.com/apache/ossie/blob/main/core-spec/spec.md) providing a structural domain model | `application/yaml` or `application/json` |
| `ossie-ontology` | A native [Apache Ossie ontology document](https://github.com/apache/ossie/blob/main/ontology/ontology.md) | `application/yaml` or `application/json` |
| `sap-csn-interop-effective-v1` | A [CSN Interop Effective](https://sap.github.io/csn-interop-specification/) domain model export | `application/json` |

The RDF-based types SHOULD use the serializations listed above.
Other RDF 1.1 serializations MAY be used, but consumers might not support them.

### Choosing a definition type

Use the most specific type that identifies the artifact's semantics.
A definition's type identifies its main specification, not every vocabulary used within it.
OWL's [RDF-based semantics](https://www.w3.org/TR/owl2-rdf-based-semantics/) extends RDFS semantics, so an OWL ontology commonly contains RDF and RDFS terms.
Use `owl-v2` for that ontology; ordinary use of `rdfs:label`, `rdfs:subClassOf`, or other RDF/RDFS terms needs neither extra definition entries nor a combined profile.
Use `rdfs-v1.1` for vocabularies that define RDFS classes, properties, hierarchies, domains, and ranges without claiming OWL semantics.

Use the generic `rdf-v1.1` type for RDF 1.1 graphs when no more specific RDF-based type (such as `rdfs-v1.1`, `owl-v2`, or `shacl-v1.0`) applies.
Its [`purpose`](../index.md#one-resource-one-definition-set) SHOULD identify the graph's role if that role is otherwise unclear, such as `example:ontology-mappings` for a mapping graph.
For formats not covered by a built-in type, use a [Specification ID](./identifiers.md#specification-id).

### Native LinkML and Ossie models

The native LinkML, Ossie core, and Ossie ontology formats MUST use `application/yaml` or `application/json`.

Use `linkml` for the native LinkML schema.
An OWL or SHACL artifact generated from that schema uses `owl-v2` or `shacl-v1.0`, respectively.
Publishing them together does not establish semantic equivalence or lossless conversion.

Use `ossie-ontology` for Ossie's ontology format, which describes enterprise concepts, relationships, and business rules.
Use `ossie-semantic-model` for the separate Ossie core format, which describes logical datasets, fields, relationships, and metrics.
As an API Resource definition, it describes the API's data model and complements the interface definition required by its protocol.
As an ontology Capability definition, it provides a structural domain model, similarly to CSN Interop Effective.
Publishing a core model does not establish support for Ossie's separate ontology format or query interfaces.
Ossie mapping documents still require their own [Specification IDs](./identifiers.md#specification-id).
Ossie core and ontology documents MUST declare their specification version in their `version` property; this is separate from the ORD resource's `version`.
The upstream specification is currently in development, so consumers need to check support for that version.

### Multiple definitions and processing profiles

- **Multiple serializations:** Publishers MAY provide the same definition in several serializations by using the same `type` with different `mediaType` values (for example, `owl-v2` in JSON-LD and Turtle).
  The [resource definition rules](../index.md#one-resource-one-definition-set) govern uniqueness and default selection.
- **Complementary definitions:** An OWL ontology and complementary SHACL shapes MAY be published as separate definitions of the same Capability (`owl-v2` and `shacl-v1.0`).
  Their types distinguish their roles, and SHACL validation does not imply OWL reasoning.
- **Combined or legacy profiles:** When one artifact requires a combined processing contract (such as both OWL reasoning and SHACL validation) or a legacy version not covered by a built-in type (such as RDF 1.0), use a [Specification ID](./identifiers.md#specification-id) rather than listing the same URL under several types.

## Mapping Entity Types to ontology concepts

`relatedEntityTypes` identifies the Entity Types covered or used by the ontology.
It does not identify the corresponding ontology class or establish semantic equivalence, schema compatibility, or business-record identity.
ORD provides no standard mapping from an Entity Type ORD ID to an ontology IRI.
Consumers MUST NOT infer that mapping from similar titles or local identifiers.

## Mapping artifacts and transformations

A separately governed bridge ontology can be its own ontology Capability, with definitions that import source and target ontologies and describe their correspondences.
`relatedCapabilities` can reference those ontology Capabilities; an agreed profile can define source and target roles through namespaced `relationType` [Concept IDs](./identifiers.md#concept-id).
ORD does not standardize those mapping roles.

An ORD resource's [`version`](./versioning-and-lifecycle.md#versioning) and [`releaseStatus`](./versioning-and-lifecycle.md#lifecycle-states) describe the resource as a whole.
Per-entry provenance, confidence, source-version references, and lifecycle metadata belong in the mapping artifact, under its format or profile.
A separately governed mapping set can be its own Capability with an appropriate Specification ID; ORD has no dedicated mapping-set type or per-entry lifecycle model.

Interpreting or aligning ontologies can require procedural processing.
An RDF definition's mapping `purpose` does not identify a transformation algorithm or its execution semantics.
A separately governed script or SPARQL CONSTRUCT query needs its own resource and a Specification ID identifying its format and processing contract.
Execution and reasoning remain consumer responsibilities.

## Keeping definitions in sync

Where possible, derive overlapping definitions from a single maintained source and update affected [resource versions](./versioning-and-lifecycle.md#versioning) when that source changes.
Ontologies incorporating external content need a process for tracking imported sources and versions.
