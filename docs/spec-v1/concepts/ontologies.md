---
description: Entity Types, ontologies, and their relationships to other ORD concepts.
title: Ontologies and Entity Types
---

# Ontologies and Entity Types

An ontology is a machine-readable specification of concepts, classifications, relationships, and constraints.
It can describe a conceptual domain model, a data model, an API model, or several of these.
A domain model can also include state, rules, behavior, and domain events, so an ontology does not always cover the complete domain model.

ORD publishes an ontology as a [Capability](../interfaces/Document#capability) with `type: "ontology"`, called an *ontology Capability* on this page.
An ontology Capability connects the ontology to individually addressable [Entity Types](../interfaces/Document#entity-type) and to technical resources.

## Entity Types and ontology Capabilities

### Entity Types

An Entity Type represents a domain concept or business term, such as a Workforce Person, Work Agreement, or Cost Center.
Its stable [ORD ID](./identifiers.md#ord-id) lets other ORD resources reference the concept independently.
API Resources, Event Resources, Data Products, Agents, and Capabilities use these IDs to state which concepts they expose, contain, process, or otherwise relate to.

An Entity Type can provide `definitions` that describe its own model or aggregate.
These definitions cover only that Entity Type and are not a container for a multi-entity ontology.

### Ontology Capabilities

An ontology Capability gives the ontology its own ORD ID, lifecycle, ownership context, visibility, and machine-readable definitions.

Its definitions describe the ontology as one artifact within its declared scope.
This preserves relationships that would be lost if the model were split into one file per Entity Type.
The definitions can also contain elements that are not published as Entity Types, such as properties, predicates, axioms, classifications, constraints, and references to external concepts or vocabularies.

Not every class or concept in an ontology needs to become an ORD Entity Type.
Publishers SHOULD create Entity Types for concepts that other ORD resources need to discover or reference independently.
The Capability SHOULD list the Entity Types represented in the ontology in `relatedEntityTypes`.

### Why publish both?

Entity Types and ontology Capabilities solve different discovery problems:

- Entity Types let consumers find and reference individual domain concepts by ORD ID.
- The ontology Capability lets consumers retrieve and interpret the whole ontology, including its relationships and additional elements.
- Shared Entity Type references connect the ontology to APIs, Events, Data Products, Agents, and other Capabilities without duplicating the ontology definition on each resource.

![ORD ontology publication model](/img/ontology-publication.svg "ORD ontology publication model")

The provider publishes the ontology, its definitions, and the relationships it owns.
An ORD aggregator can derive reverse navigation and combine this metadata into a connected view.
Publishing an ontology Capability does not create a populated knowledge graph or a query interface.
These are downstream concerns.

## Domain, data, and API model ontologies

An ontology can describe one or more model levels.
ORD does not provide a property to declare the level.
The Capability description and its relationships can state the level where consumers need it.

| Model level | Scope | Typical content |
| --- | --- | --- |
| Domain model | Conceptual meaning within a declared domain or bounded context | Concepts, classifications, relationships, and constraints, independent of a technical contract |
| Data model | A concrete data representation | Data structures, properties, keys, relationships, and validation shapes |
| API model | The model exposed by an API contract | API objects, fields, payload structures, and constraints |

The definition language does not determine the model level.
For example, SHACL can constrain a conceptual RDF graph as well as a concrete data or API representation.

A data-model or API-model ontology can use `relatedEntityTypes` to identify the conceptual Entity Types it is based on.
An API-model ontology can also use `relatedApiResources` to identify the API Resource whose model it describes.
The API Resource can separately use `exposedEntityTypes` to state which Entity Types it exposes.

The following example publishes an OWL ontology and a SHACL shapes graph for an API model.
Both definitions belong to one ontology Capability, which references the conceptual Entity Type and the API Resource.

```json
{
  "capabilities": [
    {
      "ordId": "example:capability:workforceApiOntology:v1",
      "title": "Workforce API Ontology",
      "type": "ontology",
      "version": "1.0.0",
      "releaseStatus": "active",
      "visibility": "public",
      "partOfPackage": "example:package:workforce:v1",
      "relatedEntityTypes": [
        "example:entityType:WorkforcePerson:v1"
      ],
      "relatedApiResources": [
        { "ordId": "example:apiResource:workforce:v1" }
      ],
      "definitions": [
        {
          "type": "owl-v2",
          "mediaType": "text/turtle",
          "url": "/ontologies/workforce-api.ttl"
        },
        {
          "type": "shacl-v1.0",
          "mediaType": "text/turtle",
          "url": "/ontologies/workforce-api-shapes.ttl"
        }
      ]
    }
  ]
}
```

## Relationships to other ORD concepts

The ontology Capability is the catalog entry for the whole ontology.
Entity Types connect it to the rest of ORD.

| ORD concept | Relationship to Entity Types and the ontology |
| --- | --- |
| [Package and Product](./grouping-and-bundling.md) | The Capability and its Entity Types use `partOfPackage` and optionally `partOfProducts` to express ownership and product context. |
| [API Resource](../interfaces/Document#api-resource) | An API can identify the Entity Types it exposes. An API-model ontology can reference the API Resource through `relatedApiResources`, but does not replace the API's native contract. |
| [Event Resource](../interfaces/Document#event-resource) | An Event Resource can identify the Entity Types in its payloads, which connects event contracts to the shared semantic model. |
| [Data Product](./data-product.md) | A Data Product can list the Entity Types in its data set. Consumers can follow those ORD IDs to the ontology that provides their wider semantic context. |
| [Agent](./ai-agents-and-protocols.md) | An Agent can use `relatedEntityTypes` to identify the domain concepts it operates on. These Entity Types connect the Agent to the ontology. |
| Other Capabilities | A Capability can use `relatedEntityTypes` for domain context. An ontology Capability can use `relatedCapabilities` for catalog-level relationships to other ontologies or semantic capabilities. |
| [Groups](./grouping-and-bundling.md#groups) | The Capability and Entity Types can use `partOfGroups` for governed classification or navigation. Groups do not replace the semantic relationships in the ontology. |
| [Integration Dependencies](./integration-dependency.md) | Integration Dependencies describe resources required at runtime. Ontology imports and references belong in the ontology definition. A reference from one ontology to another SHOULD NOT be modeled as an Integration Dependency for that reason alone. |

There is no direct relationship from an ontology Capability to Data Products or Agents.
Shared Entity Type ORD IDs provide this connection, which avoids a separate relationship property for every resource combination.

## Entity Type definitions and ontology definitions

The two definition locations differ in scope.

| Definition location | Scope | Typical content |
| --- | --- | --- |
| `entityTypes[].definitions` | One Entity Type or aggregate | The structure, properties, or implementation-oriented model of that Entity Type |
| `capabilities[type=ontology].definitions` | The whole ontology within its declared scope | Multiple concepts, their relationships, formal semantics, validation shapes, ontology metadata, and external references |

If both are published, they SHOULD describe consistent semantics.
Combining individual Entity Type definitions does not necessarily reproduce the complete ontology, because the ontology definition also contains relationships and elements that Entity Types do not represent.
Providers should derive overlapping definitions from the same maintained source where possible and update the affected resource versions when that source changes.
An ontology that incorporates external content needs its own process for tracking the imported sources and their versions.

## Definition type and serialization

The definition `type` names the main specification that applies to the artifact.
It does not list every RDF vocabulary used in the graph.
The `mediaType` names the serialization that a consumer must parse.

RDF Schema, OWL, and SHACL are not serialization formats, and they are not mutually exclusive.
Their terms can appear in the same RDF graph, where each keeps its own meaning and role.
OWL's [RDF-based semantics](https://www.w3.org/TR/owl2-rdf-based-semantics/) extends RDFS semantics, so an OWL ontology commonly uses RDF and RDFS vocabulary alongside OWL axioms.

| Definition `type` | Use for | `mediaType` |
| --- | --- | --- |
| `rdf-v1.1` | A generic [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/) graph when no more specific type applies | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `rdfs-v1.1` | An RDF vocabulary or schema based on [RDF Schema 1.1](https://www.w3.org/TR/rdf-schema/) | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `owl-v2` | An [OWL 2](https://www.w3.org/TR/owl2-overview/) ontology represented as an RDF graph | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `shacl-v1.0` | A [SHACL](https://www.w3.org/TR/shacl/) shapes graph for validating RDF data graphs | `text/turtle`, `application/ld+json`, or `application/rdf+xml` |
| `linkml` | A native [LinkML](https://linkml.io/linkml/) schema for a domain or data model | `application/yaml` or `application/json` |
| `ossie-ontology` | A native [Apache Ossie ontology document](https://github.com/apache/ossie/blob/main/ontology/ontology.md) describing enterprise concepts, relationships, and business rules | `application/yaml` or `application/json` |
| `sap-csn-interop-effective-v1` | A [CSN Interop Effective](https://sap.github.io/csn-interop-specification/) domain model export | `application/json` |

The RDF-based types SHOULD use `text/turtle` (Turtle), `application/ld+json` (JSON-LD), or `application/rdf+xml` (RDF/XML).
Other RDF 1.1 serializations MAY be used, but consumers might not support them.

### Choosing a definition type

A known RDFS, OWL, or SHACL artifact SHOULD use the matching type instead of describing its semantics only through `purpose`.
Use `rdfs-v1.1` for lightweight vocabularies that define only RDFS classes, properties, hierarchies, domains, and ranges, and do not claim OWL semantics.
Use `owl-v2` when the artifact claims OWL semantics, including when it uses `rdfs:label`, `rdfs:subClassOf`, or other RDF/RDFS terms.
This ordinary combination needs neither additional RDF/RDFS definition entries nor a custom combined profile.

The generic `rdf-v1.1` type SHOULD be used when no more specific type applies.
Its `purpose` SHOULD identify the graph's role if that role is not otherwise clear, such as mappings, annotations, or controlled values.
For example, a mapping graph can use `type: "rdf-v1.1"` with `purpose: "example:ontology-mappings"`.

### Native LinkML and Ossie models

Publishers MAY provide native LinkML schemas and Apache Ossie ontology documents as definitions of an ontology Capability.
Both formats MUST use `application/yaml` or `application/json`.
The definition `type` identifies the model specification, while `mediaType` identifies its serialization.
Consumers can select a definition whose specification and serialization they support.

Use `linkml` for the native LinkML schema.
An OWL or SHACL artifact generated from that schema uses `owl-v2` or `shacl-v1.0`, respectively.
Publishing these artifacts together does not establish semantic equivalence or lossless conversion between them.

Use `ossie-ontology` for Ossie's ontology format.
The separate Ossie core semantic-model and mapping formats need their own Specification IDs.
An Ossie ontology document MUST declare the applicable specification version in its `version` property.
The upstream ontology specification is currently in development, so consumers must check support for that version.
This artifact-level version is separate from the ontology Capability's ORD `version`.

For example, the same ontology Capability can publish the following native definitions:

```json
{
  "definitions": [
    {
      "type": "linkml",
      "mediaType": "application/yaml",
      "url": "/ontologies/workforce.linkml.yaml"
    },
    {
      "type": "ossie-ontology",
      "mediaType": "application/json",
      "url": "/ontologies/workforce.ossie.json"
    },
    {
      "type": "ossie-ontology",
      "mediaType": "application/yaml",
      "url": "/ontologies/workforce.ossie.yaml"
    }
  ]
}
```

### Business vocabularies with SKOS

[SKOS](https://www.w3.org/TR/skos-reference/) is the W3C vocabulary for business vocabularies, thesauri, taxonomies, classification schemes, and code lists.
A SKOS concept scheme describes concepts, their labels in one or more languages, and their broader, narrower, and related concepts.
Widely used examples include [EuroVoc](https://op.europa.eu/en/web/eu-vocabularies/dataset/-/resource?uri=http://publications.europa.eu/resource/dataset/eurovoc), the multilingual thesaurus of the European Union, the [Library of Congress Subject Headings](https://id.loc.gov/authorities/subjects.html), and [AGROVOC](https://www.fao.org/agrovoc/), the multilingual agricultural thesaurus of the Food and Agriculture Organization.

SKOS is an RDF vocabulary, not a separate definition type.
A publisher can provide business terms, a taxonomy of these terms, or code values as a SKOS concept scheme in an ontology Capability.
A standalone concept scheme uses `rdf-v1.1`, and its `purpose` can state its role, such as `example:business-vocabulary`.
A concept scheme that is part of an OWL ontology uses `owl-v2`.

An ontology can align its concepts with concepts in external SKOS vocabularies, for example with `skos:exactMatch` or `skos:closeMatch`, instead of republishing those vocabularies.
These alignments belong in the ontology definition and are not modeled as ORD relationships.
SKOS concept schemes are open by default, so a closed set of values needs [OWL enumerations](#schema-axioms-and-individual-assertions).

### Publishing multiple serializations

Publishers MAY provide the same definition in more than one serialization.
Each entry uses the same `type` and a different `mediaType`, so consumers can select a serialization they support.
For example, JSON-LD and Turtle serializations of an OWL ontology both use `owl-v2`.
The ontology can use RDF and RDFS terms without additional `rdf-v1.1` or `rdfs-v1.1` entries.

### Publishing OWL and SHACL together

An OWL ontology and a complementary SHACL shapes graph MAY be published as separate definitions of the same ontology Capability.
Their definition types already distinguish them, so they do not need a `purpose` for this reason.
The SHACL shapes can refer to OWL classes and properties, but SHACL validation does not imply OWL reasoning.

### Combined processing profiles

If an artifact requires a processing contract that no single built-in definition type identifies, it SHOULD use a [Specification ID](./identifiers.md#specification-id) that defines the combined profile.
For example, a profile can require both OWL reasoning and SHACL validation of one artifact.
Ordinary RDF/RDFS vocabulary use within an OWL ontology remains covered by `owl-v2`.
Listing the same URL under several built-in types does not tell consumers how to process the graph or which entailment regime applies.

### RDF and RDFS versions

The built-in types target the RDF 1.1 and RDF Schema 1.1 W3C Recommendations.
[RDF 1.1 changed the RDF 1.0 model](https://www.w3.org/TR/rdf11-new/), while [RDF Schema 1.1 kept the technical content of the 2004 Recommendation](https://www.w3.org/TR/rdf-schema/#sotd).
ORD does not provide separate `rdf-v1.0` or `rdfs-v1.0` types.
A legacy contract that needs this distinction can use a Specification ID.

## Schema axioms and individual assertions

An OWL ontology can contain [schema axioms and assertions about individuals](https://www.w3.org/TR/owl2-syntax/#Axioms), also known as TBox and ABox content.
An ontology definition can therefore include stable reference individuals, enumerated values, code values, and controlled concepts.
OWL expresses closed enumerations of individuals or literals with [`ObjectOneOf`](https://www.w3.org/TR/owl2-syntax/#Enumeration_of_Individuals) and [`DataOneOf`](https://www.w3.org/TR/owl2-syntax/#Enumeration_of_Literals).
[SKOS](#business-vocabularies-with-skos) concept schemes are another option for controlled concepts, but they are open by default: they do not state that the listed concepts are exhaustive.

An ontology Capability is not a way to publish operational instance data, even if it contains stable reference individuals.
Populated knowledge graphs, transactional records, and their query interfaces remain downstream concerns.

## Example

The following example publishes two Entity Types and one ontology Capability that covers both.
The optional Entity Type definition covers only Workforce Person, while both Capability definitions serialize the whole workforce ontology.

```json
{
  "entityTypes": [
    {
      "ordId": "example:entityType:WorkforcePerson:v1",
      "localId": "WorkforcePerson",
      "level": "root-entity",
      "title": "Workforce Person",
      "version": "1.0.0",
      "releaseStatus": "active",
      "visibility": "public",
      "partOfPackage": "example:package:workforce:v1",
      "definitions": [
        {
          "type": "example:entity-model:v1",
          "mediaType": "application/json",
          "url": "/entity-types/workforce-person.json",
          "visibility": "public"
        }
      ]
    },
    {
      "ordId": "example:entityType:WorkAgreement:v1",
      "localId": "WorkAgreement",
      "level": "root-entity",
      "title": "Work Agreement",
      "version": "1.0.0",
      "releaseStatus": "active",
      "visibility": "public",
      "partOfPackage": "example:package:workforce:v1"
    }
  ],
  "capabilities": [
    {
      "ordId": "example:capability:workforceOntology:v1",
      "title": "Workforce Ontology",
      "type": "ontology",
      "version": "1.0.0",
      "releaseStatus": "active",
      "visibility": "public",
      "partOfPackage": "example:package:workforce:v1",
      "relatedEntityTypes": [
        "example:entityType:WorkforcePerson:v1",
        "example:entityType:WorkAgreement:v1"
      ],
      "definitions": [
        {
          "type": "owl-v2",
          "mediaType": "application/ld+json",
          "url": "/ontologies/workforce.jsonld"
        },
        {
          "type": "owl-v2",
          "mediaType": "text/turtle",
          "url": "/ontologies/workforce.ttl"
        }
      ]
    }
  ]
}
```

## Mapping Entity Types to ontology concepts

`relatedEntityTypes` states that the ontology covers, projects, or otherwise uses these Entity Types.
It does not identify the matching class or concept in the ontology definition.
It also does not establish complete semantic equivalence, schema compatibility, or business-record identity.

ORD does not currently standardize ontology construction, upper-ontology use, or IRI construction.
It also provides no annotation predicate or property that maps an Entity Type ORD ID to an ontology IRI.
Consumers MUST NOT infer the mapping from similar titles or local identifiers alone.

## Mapping artifacts and transformations

### Bridge ontologies and source relationships

A separately governed bridge ontology can be published as its own ontology Capability, with its own ORD ID, version, and release status.
Its OWL definition can import the source and target ontologies and describe their correspondences.
Use `relatedCapabilities` for catalog-level references to other ontology Capabilities.
An agreed profile can use namespaced `relationType` values to identify source and target roles.
ORD does not standardize these mapping roles; the profile must define their semantics.
An ontology import alone is not a runtime Integration Dependency.

### Mapping-entry lifecycle

An ORD resource's `version` and `releaseStatus` describe the published resource as a whole.
Provenance, confidence, source-version references, and lifecycle metadata for individual mapping entries belong in the referenced mapping artifact, under the rules of its format or profile.
A separately governed mapping set can be published as its own Capability using an appropriate Specification ID for its type and definition format.
ORD does not define a dedicated mapping-set type or per-entry lifecycle model.

### Procedural transformations

Interpreting or aligning ontologies can require procedural processing as well as declarative assertions.
Declaring an RDF definition with `purpose` identifying mappings does not identify a required transformation algorithm or its execution semantics.
A transformation script or SPARQL CONSTRUCT query needs an appropriate Specification ID that identifies its format and processing contract.
If it is a separately governed resource, publish it as a separate Capability rather than bundling it into the ontology's definitions.
ORD discovers these artifacts; executing them and implementing their reasoning or transformation rules remains a consumer responsibility.

## SPARQL access

[SPARQL 1.1](https://www.w3.org/TR/sparql11-query/) is a query language for RDF data, not an ontology definition or RDF serialization.
An ontology Capability does not imply that the provider offers a SPARQL endpoint.
An ORD aggregator or a knowledge graph built from aggregated ORD metadata can offer SPARQL or another query interface, but ORD does not currently standardize this access.
