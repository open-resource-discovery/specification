# CHANGELOG

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Release versions use [Semantic Versioning](https://semver.org/spec/v2.0.0.html) notation, with compatibility exceptions explained in the release notes.
The `openResourceDiscovery` version in ORD documents omits the **patch** component.

For a roadmap including expected timeline, please refer to [ROADMAP.md](./ROADMAP.md)

## [unreleased]

### Added

- Added optional purpose to EntityTypeDefinition, aligning Entity Type definitions with API, Event, Capability, and Agent definitions.

### Changed

- Aligned resource definition semantics, serialization-equivalence rules for mediaType, and the definition uniqueness and selection key (effective type, mediaType, effective visibility, purpose) consistently across API Resources, Event Resources, Capabilities, Entity Types, Agents, and Overlay Resources.

## [[1.18.0](https://github.com/open-resource-discovery/specification/releases/tag/v1.18.0)] - 2026-12-18

### Added

- Added the `ontology` Capability type and [Ontologies and Entity Types](https://open-resource-discovery.org/spec-v1/concepts/ontologies) concept documentation for publishing machine-readable ontologies.
  Capability definitions support `rdf-v1.1`, `rdfs-v1.1`, `owl-v2`, `shacl-v1.0`, `linkml`, `ossie-ontology`, and `sap-csn-interop-effective-v1`, allowing complementary artifacts such as an OWL ontology and its SHACL shapes to be published on the same Capability.
- Added support for [authority-registered Vendor ORD IDs](https://open-resource-discovery.org/spec-v1/concepts/identifiers#authority-namespace) and optional `Vendor.vendorNamespaces` so a Vendor can declare responsibility for multiple top-level vendor namespaces.
  Existing namespace-aligned Vendor IDs remain supported; each declared or implied vendor namespace MUST resolve to exactly one Vendor in an ORD aggregation.
  Package and Product ownership is expressed through Vendor references independently of the Vendor ORD ID's namespace, and globally published partner content MAY use any namespace whose global uniqueness is guaranteed by the publishing platform.
- Added optional `Agent.definitions` and the beta `AgentDefinition` object for machine-readable information describing an Agent independently of its exposed API protocols (see [Agent Definitions](https://open-resource-discovery.org/spec-v1/concepts/ai-agents-and-protocols#agent-definitions)).
  Definition types use Specification IDs; A2A Agent Cards remain definitions of the Agent's exposed API Resource.
- Added an interactive policy-level switcher to the [ORD Document reference](https://open-resource-discovery.org/spec-v1/interfaces/Document), displaying effective and inherited SAP policy requirements inline with shareable URL selections and generating standalone policy pages from the same policy sources.

### Changed

- Added `mediaType` to the uniqueness key and default selection of resource definitions, enabling the same definition to be published in multiple serialization formats (such as JSON-LD and Turtle).

### Fixed

- Relaxed overly restrictive validation on [Correlation IDs](https://open-resource-discovery.org/spec-v1/concepts/identifiers#correlation-id) and `localId` so externally assigned identifiers can be preserved without loss.
  The `<localIdentifier>` fragment of a Correlation ID now allows any characters except line breaks (including `:`), and maximum length increased from 255 to 4096 characters for complete Correlation IDs (including `responsible` and Overlay targets) and `localId` (on ORD resources, taxonomy, and Overlay system instances).
  The schema now also enforces that `localId` MUST NOT contain line breaks.
  **Potentially breaking:** Consumers MUST support values up to 4096 characters without imposing extra charset restrictions, and may need to update storage, buffers, parsing, or URL encoding; existing `localId` values containing line breaks no longer validate.
- Added JSON Schema `oneOf` validation for the existing requirement that each `Tombstone` contains exactly one of `ordId`, `groupId`, or `groupTypeId`.
  Tombstones with missing or multiple identity properties now fail schema validation; compliant tombstones remain valid.

## [[1.17.3](https://github.com/open-resource-discovery/specification/releases/tag/v1.17.3)] - 2026-12-04

### Added

- Added `opensharing` as an `apiProtocol` for [OpenSharing](https://opensharing.io) shares.
  Existing Delta Sharing publications remain valid.
- Added the [Standardized ORD Identifiers](https://open-resource-discovery.org/spec-v1/concepts/standardized-ord-values) registry, listing the identifiers and keys that the ORD specification standardizes or reserves in the `ord:` namespace and the reserved Vendor entries.

### Fixed

- Fixed contradictory `partOfProducts` inheritance wording in the Package and Data Product descriptions.
  This is a bugfix clarification of the existing aggregation rule: resource-level assignments MUST be merged with inherited Package assignments without duplicates.

## [[1.17.2](https://github.com/open-resource-discovery/specification/releases/tag/v1.17.2)] - 2026-11-27

### Added

- Added `Overlay.targets` to select exactly one resource definition to patch, and optional resource-level `Overlay.purpose`.
  Input visibility is explicit; omitted input purpose selects the primary definition without a purpose.

### Changed

- Allowed complementary `sap-csn-interop-effective-v1` API Resource definitions across protocols that permit resource definitions, including SOAP, WebSocket, and RFC; protocol-specific required definitions and the JSON media type requirement still apply.
- Standalone Overlay Resources now require `targets` with exactly one entry.
  The standalone Overlay Resource interface in ORD is still in alpha, where incompatible changes remain possible.
  This is an intentional incompatible change: existing standalone Overlay Resources must supply the target resource ORD ID and input definition's type, media type, and explicit visibility.
  The ORD Overlay file format and its optional metadata remain unchanged.

### Deprecated

- Deprecated attaching `ord:overlay:v1` and `oas-overlay-v1` files as API or Event resource definitions in favor of standalone Overlay Resources.
  New publications SHOULD use the standalone model; existing attached definitions remain valid and supported.
  The ORD Overlay file format and optional metadata are unchanged.
- Deprecated `Overlay.relatedApiResources`, `Overlay.relatedEventResources`, and `OverlayDefinition.visibility` while retaining their existing meaning and validity.
  Deprecated properties remain accepted, and the ORD Overlay file format is unchanged.
- Deprecated `Vendor.partners` without replacement. New ORD documents SHOULD omit this property; existing documents using it remain valid.

### Removed

- Removed `OverlayDefinition.purpose` from the alpha standalone Overlay Resource interface in ORD.
  Move an existing `definitions[].purpose` to the containing `Overlay.purpose`; `targets[].resourceDefinition.purpose` continues to select the input definition independently.

### Fixed

- Corrected Package inheritance so `labels` apply only to the object on which they are published.
  Aggregators MUST NOT propagate Package labels to contained resources.
  Providers relying on inheritance must publish the relevant labels directly on resources.

## [[1.17.1](https://github.com/open-resource-discovery/specification/releases/tag/v1.17.1)] - 2026-11-06

### Added

- Added optional `correlationIds` to Vendors to correlate a vendor with identifiers in external systems using the existing ORD Correlation ID format.
- Added `Building Materials`, `Fashion`, and `Real Estate` to the standardized `industry` values.

### Changed

- Removed the requirement for case-insensitive ORD ID comparison, lookup and deduplication.
- Allowed different resource visibility levels within the same Package under SAP Core. Resources and their definitions remain subject to their individual visibility rules.
- Documented `oas-overlay-v1` as a valid API Resource definition type for the `odata-v2`, `odata-v4`, and `rest` protocols, aligning the protocol definition-type lists with the OpenAPI Overlay support added in 1.17.0.

## [[1.17.0](https://github.com/open-resource-discovery/specification/releases/tag/v1.17.0)] - 2026-10-12

### Added

- Added `relatedDataProducts` to Data Products for expressing typed relationships to other Data Products through extensible reference objects.
- Added [Arazzo Specification](https://www.openapis.org/arazzo-specification) support for describing multi-step API workflows.
  - Added standardized Capability type `workflow` with definition type `arazzo-v1`.
  - Added `arazzo-v1` to ORD Overlay target definition types.
  - Added `ord:orchestrates` as a `relatedApiResources.relationType` value for declaring that the source resource orchestrates the target API Resource.
- Added optional `describedSystemInstance.globalId` property for a globally unique and stable tenant identifier assigned by the responsible tenant authority.
  It records the same identity that can be passed as the `Global-Tenant-Id` header in the `open` and `basic-auth` access strategies.
  ORD Overlays support the same identifier in `describedSystemInstance` and `target.systemInstance`, with matching identity semantics and validation constraints.
  Cross-linked `localId`/`Local-Tenant-Id` and `globalId`/`Global-Tenant-Id` between the ORD Document interface and the access-strategy documentation.
- Added `systemTypes` to `IntegrationAspect` for dependencies on system types that do not require a specific resource contract, including an optional minimum system version.
- Added standardized Capability types `agent-skill` and `agent-plugin`, with `agent-skill-zip` and `agent-plugin-zip` definitions for distributing skills and plugin bundles as ZIP archives.
- Added `integrationDependencies` to Capabilities, allowing them to declare required API Resources, Event Resources, or other Capabilities. Dependencies on bundling capabilities such as agent plugins can use `subset.skillName` to identify only the required skills. See [AI Agents and Protocols: Skill Dependencies](https://open-resource-discovery.org/spec-v1/concepts/ai-agents-and-protocols#skill-dependencies).
- Added `partOfProducts`, `responsible`, lifecycle metadata, taxonomy, `policyLevels`, and `extensible` to Capabilities for consistency with other ORD resources and support for custom fields.
- Added support for [OpenAPI Initiative Overlay v1.0.0](https://spec.openapis.org/overlay/v1.0.0.html): API Resources can publish `oas-overlay-v1` definitions, and ORD Overlays can target them. The ORD Overlay documentation now explains how the two overlay specifications interoperate.
- Added the `sap:documentation:v1` policy level for human-readable metadata requirements. `sap:core:v1` now inherits this policy level.

### Changed

- Made `IntegrationAspect.title` optional. Existing documents remain valid, but consumers MUST handle aspects without a title, for example by deriving a display label from the referenced resources or system types.
  The exported TypeScript `Aspect.title` property is now optional; consumers that assumed a title was always present may require source changes when upgrading. Documents with title-less aspects do not validate against earlier schemas.
- Allowed customer-namespaced ORD IDs to be published globally when the allocating platform guarantees global uniqueness across customer scopes; otherwise partner content still requires ORD IDs under the partner's registered vendor namespace.
- Clarified native resource-definition version alignment: versions SHOULD match ORD versions where possible; non-SemVer versions must be converted while preserving ordering and compatibility semantics as closely as possible. Aligned the schema description with the existing overview and concept guidance.
- Clarified identifier and lifecycle guidance: Specification IDs do not allow `/` in the specification identifier, runtime extensions MAY use SemVer build metadata but MUST update `lastUpdate`, and decommissioned resources or unused taxonomy require tombstones; resources may be removed or retained with `releaseStatus: sunset` and a `sunsetDate`.
- `sap:core:v1` now requires all ORD Overlays to have effective `internal` or `private` visibility and requires SAP publishers to use `ord:overlay:v1` rather than `oas-overlay-v1` for published overlays.

## [1.16.4]

### Changed

- Promoted the ORD concept pages to visible children of the ORD Specification and added an Applying the Specification table that links guides by adopter goal.
- Replaced the generated Class Diagrams section with the full-screen Schema Explorer, which now covers the ORD Document, ORD Configuration, and ORD Overlay schemas and improves mobile layout, browser navigation, zero-depth URLs, and keyboard access.
- Promoted the ORD Overlay specification from alpha to beta.
- Standardized the agent examples on the `sap.ai:interactionMode` label.
- Clarified that the `ord:` and root `sap:` prefixes are reserved for centrally aligned values in namespace-prefixed extensible enums under the `sap:base:v1` policy level.
- Clarified HTTP cache validation and isolation for ORD providers and aggregators, including safe caching per system instance / tenant and the use of `version` and `lastUpdate` as ORD change signals.
- Clarified ORD Overlay patch semantics: unmatched concept-level `merge` and `update` MUST error; unmatched `remove` and zero-match `jsonPath` patches are warning-producing no-ops; `jsonPath` applies to every match and has a portable RFC 9535 subset; missing removal-mask entries are ignored; and omitted-data root removal MUST error while root removal masks remain valid.
- Clarified static perspective composition: an aggregator looks up each ORD ID in the applicable `system-version` layer first and then in the version-independent `system-type` layer; the version-specific representation wins as a whole without property merging.
  Latest-version selection is deterministic under Semantic Versioning, while a complete `system-instance` perspective still replaces the effective static view for its tenant.
  Publishing a static perspective is recommended by the base ORD specification and required by the `sap:core:v1` and `sap:dp:v1` policy levels.
- Defined OData annotation identity as term plus optional qualifier, required OData v4 EDMX annotations to use reconciled external `<Annotations Target="...">` blocks, and made OData v2 EDMX overlay application explicitly unsupported.
- Updated the ORD provider overview diagram.
- Clarified EDMX action semantics, its annotation-only restriction, CSDL JSON annotation-set updates for concept-level selectors, and CSDL JSON enum-member actions.
- Clarified that overlay output is semantically, not byte, canonical.
- Clarified OData operation selectors: a namespace-qualified name may omit its signature only when unique; overloaded operations require an exact signature with all parameters in declaration order; `Name()` selects a zero-parameter operation; and signature selectors never fall back to a FunctionImport.
- Clarified OData entity-set selectors: an unqualified name may be used only when unique; otherwise a fully qualified name is required.
- Clarified the [Customer Namespace](./docs/spec-v1/concepts/identifiers.md#customer-namespace): customer-created or customer-governed content SHOULD use `customer.*` or `c.*`, while providers that cannot distinguish it from standard content may use the system's regular namespace.
  Customer namespaces MUST NOT be used for globally shared content, and partner content MUST be exported under the partner's registered vendor namespace before global publication.
  The Package `vendor` remains authoritative for current ownership attribution independently of the ORD ID namespace, and the SAP policy levels now allow registered partner Vendors.
- Defined the uniqueness scope of customer-namespaced ORD IDs and required catalogs and consumers to retain that scope when comparing, resolving, or deduplicating these IDs.
- Updated the ORD Overlay Tooling section to link the published reference implementation (`overlay-tools`), a set of React components for viewing Overlay documents (`overlay-editor`), and a reusable Go library (`overlay-golang`).
- Clarified that ORD ID uniqueness and duplicate handling apply uniformly to resources and taxonomy within each perspective.
  Descriptions in different perspectives remain separate and are selected through perspective resolution without property merging.

## [1.16.3]

### Changed

- Clarified `resourceDefinitions` and `purpose`: all entries on a single resource MUST describe the same underlying resource. Multiple distinct resources MUST be modelled as separate ORD resources. The entry without a `purpose` is the default for its `(type, visibility)`, and consumers that don't filter by `purpose` MUST fall back to it. The `ord:` namespace on `purpose` is reserved; custom values MUST use a vendor-specific prefix.

## [1.16.2]

### Added

- Added new `purpose` value `ord:agent-security-permissions` for resource definitions that describe the security permissions an AI agent requires to access the resource.

## [1.16.1]

### Added

- Added `labels` property to `IntegrationAspect`, `ApiResourceIntegrationAspect`, `EventResourceIntegrationAspect`, and `CapabilityIntegrationAspect`.

## [1.16.0]

### Added

- Added `aiHint` as a dedicated, optional property on API Resources, Event Resources, Entity Types, Data Products, Agents, and Capabilities. Provides guidance targeted at AI consumers (LLMs, orchestrators), kept intentionally separate from human-readable `description` fields so both can evolve independently. SHOULD be CommonMark Markdown. See [AI Agents and Protocols](https://open-resource-discovery.org/spec-v1/concepts/ai-agents-and-protocols#ai-hints-on-ord-resources).
- Added `definitions` property to `EntityType` resources to allow linking machine-readable entity type definitions
  - Includes new `EntityTypeDefinition` object with `type`, `mediaType`, `url`, `accessStrategies`, and `visibility` properties
  - The `type` field accepts any valid [Specification ID](https://open-resource-discovery.org/spec-v1/#specification-id)
  - **Important**: Entity Type definitions SHOULD usually be marked as `private` since they represent conceptual domain models that cannot be accessed directly. Consumers should interact with the data through related API Resources instead. Use the API Resource's `relatedEntityTypes` property to discover which APIs expose a particular entity type.
- Added `visibility` property to `Group` and `GroupType` to control who can discover and access group metadata.
  If not set, both default to `public`.
- Added optional root-level `baseUrl` property to ORD Documents (analogous to the existing root-level `baseUrl` in the ORD Configuration).
  This property represents the base URL of the **ORD provider** and is used to resolve relative URLs to metadata files within the document (e.g., `resourceDefinitions[].url`).

### Changed

- Relaxed the rule that `<majorVersion>` in the ORD ID and the major of `version` MUST be identical to a SHOULD (recommended). Strict enforcement created an unresolvable conflict with the ORD ID stability requirement: when a provider bumps the semver major without creating a new resource — whether because no breaking change occurred, or because they simply didn't follow best practice — the old MUST rule would have required changing the published ORD ID of an existing resource, breaking every downstream consumer that references it. Even when a breaking change did happen, forcing an ID change compounds the provider's mistake rather than containing it. The `<majorVersion>` is now explicitly defined as tracking _breaking API changes_, with `version` major as a strong signal that should be kept in sync but does not override ID stability. Validators SHOULD warn on a mismatch but MUST NOT treat it as a hard failure.
- Documented the three URL reference types used in ORD documents:
  - **Absolute URLs** (`https://...`) — used as-is.
  - **Base-URL-relative URLs** (leading slash, e.g., `/path/file.json`) — resolved by appending to the applicable base URL (`baseUrl + "/" + path`). Note: this is an ORD-specific convention; it differs from RFC 3986 root-relative resolution, which strips the base path.
  - **Document-relative URLs** (`./`, `../`, or bare path without leading slash) — resolved relative to the current document's URL per [RFC 3986 §5](https://datatracker.ietf.org/doc/html/rfc3986#section-5).
- Clarified that `path/file.json` (no leading slash, no dot prefix) is document-relative, equivalent to `./path/file.json`.
- Clarified the two-level resolution for base-URL-relative URLs to remove ambiguity when the ORD provider and the described system differ:
  - Base-URL-relative URLs to **metadata files** (resource definitions, API/Event/Data Product links) are resolved against the provider base URL.
  - Base-URL-relative URLs to **entry points** are resolved against `describedSystemInstance.baseUrl` (described system base URL).
  - In the common case where the ORD provider and the described system are the same, both values are identical and no behavioral change occurs.
- Defined the resolution fallback order for the provider base URL (applied by ORD aggregators):
  1. Document root `baseUrl` (if present) — takes precedence, including over the fetch context URL.
  2. In pull scenarios: the URL the ORD document was fetched from (the provider request URL).
  3. `describedSystemInstance.baseUrl` — backward-compatibility fallback for documents predating version 1.15 that do not provide a root `baseUrl`.
  4. ORD configuration endpoint URL — the base URL is derived by stripping the `/.well-known/open-resource-discovery` suffix, consistent with how `Configuration.baseUrl` is implicitly computed when omitted.
- Clarified the resolution order for the described system base URL (applied by ORD aggregators):
  1. **Aggregator-authoritative URL** — aggregators that hold independent knowledge of the described system's base URL (e.g., from landscape configuration or service discovery) MAY prefer that over the document-provided value.
  2. **`describedSystemInstance.baseUrl`** — the value declared in the document; MUST be provided when the base URL is not otherwise known to the aggregator (e.g., push, offline, or self-contained document scenarios).
- Improved `subset` documentation on `ApiResourceIntegrationAspect`: clarified that when `subset` is absent the dependency implies access to all operations of the referenced resource, and when present only the listed operations are required. Expanded the `ApiResourceIntegrationAspectSubset` description accordingly.
- Strengthened `partOfProducts` guidance: every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package. Setting `partOfProducts` on the `Package` is the preferred approach as it propagates automatically to all contained resources.
- Clarified `partOfGroups`: aggregators and consumers MUST NOT expose group assignments that reference `internal` or `private` Groups (or Group Types) to consumers whose visibility access level is more permissive than that of the referenced Group or Group Type.
- Clarified the resource definition uniqueness rule: `customType` (for `type: "custom"`) is explicitly part of the composite key alongside `type`, `purpose`, and `visibility`; the `purpose` field description cross-references this constraint.
- Aligned ORD Overlay docs to the general resource definition uniqueness rule: the combination of `purpose` and `visibility` MUST be unique across overlay entries (`type: "ord:overlay:v1"`) on the same resource (was SHOULD — the MUST was already stated in the schema, so this is a documentation fix, not a stricter requirement).
- Moved the Versioning and Lifecycle content into a dedicated [Versioning and Lifecycle](https://open-resource-discovery.org/spec-v1/concepts/versioning-and-lifecycle) concept page with expanded guidance.

### Fixed

- Fixed `Configuration.baseUrl` description: the property MUST NOT contain a **trailing** slash (was incorrectly documented as "leading slash").

## [1.15.0]

### Added

- Added **ORD Overlay** as an alpha spec extension model (`ord:overlay:v1`)
  - Overlays allow patching referenced resource definition files (OpenAPI, AsyncAPI, OData CSDL, MCP/A2A Agent Cards) without modifying the originals.
  - Overlays can be distributed as a standalone **ORD Overlay Resource** (`overlays` array in the ORD Document) or attached directly to an API/Event resource as a `resourceDefinitions` entry with `type: ord:overlay:v1`.
  - Patches use concept-level selectors (`operation`, `entityType`, `complexType`, `enumType`, `propertyType`, `entitySet`, `namespace`, `parameter`, `returnType`, `root`) or a generic `jsonPath` fallback, with actions `merge`, `update`, and `remove`.
  - A dedicated `ordId` selector for patching ORD document-level metadata is planned for a future version.
  - Optional `target` object narrows a patch to a specific definition file or format (e.g. `definitionType: openapi-v3`).
  - Optional top-level fields (`describedSystemType`, `describedSystemVersion`, `describedSystemInstance`, `visibility`) scope the overlay to a particular system context.
- Added **ORD Overlay Resource** as a new first-class resource type in the ORD Document
  - Standalone, versioned resource (`ordId`, `title`, `version`, `releaseStatus`, `visibility`) for overlays that are cross-cutting or independently managed
  - References the actual overlay file via a `definitions` entry with `type: ord:overlay:v1`
  - Use `relatedApiResources` / `relatedEventResources` with `relationType: ord:patches` to declare which resources the overlay targets
  - Use this for overlays managed by a different team than the resource provider, or for overlays that apply across multiple resources
- Added `purpose` property to resource definitions (`ApiResourceDefinition`, `EventResourceDefinition`, `CapabilityDefinition`, `OverlayDefinition`)
  - Describes the intended purpose or role of the definition (e.g., `ord:ai-enrichment` for AI-optimized definitions)
  - Allows multiple definitions of the same `type` when they serve different purposes
  - The combination of `type`, `purpose`, and `visibility` MUST be unique within a resource's definitions list
- Added `ord:patches` as a standardized `relationType` value on `RelatedApiResource` and `RelatedEventResource`
  - Indicates that the source resource patches one or more definition files of the target resource
  - Used on Overlay Resources to declare which API or Event resources they patch
- Documented `ord` as a reserved vendor namespace for ORD specification-defined values in extensible enums

### Changed

- Hidden deprecated properties from documentation using `x-hide: true`:
  - `policyLevel` and `customPolicyLevel` (deprecated since v1.9.9) - use `policyLevels` instead
  - `entityTypeMappings` (deprecated since v1.11.0) - use `exposedEntityTypes` instead
  - `systemInstanceAware` (deprecated since v1.12.0) - use `perspective` instead
  - Related definitions: `EntityTypeMapping`, `ApiModelSelectorOData`, `ApiModelSelectorJsonPointer`, `EntityTypeOrdIdTarget`, `EntityTypeCorrelationIdTarget`
- Updated documentation to reference current concepts instead of deprecated ones:
  - Changed `policyLevel`/`customPolicyLevel` references to `policyLevels` in spec index
  - Changed `systemInstanceAware` references to `perspective` in access strategy docs and FAQ
- Removed deprecated property usage from example files (`systemInstanceAware`, `policyLevel`, `customPolicyLevel`)

## [1.14.5]

### Added

- Added `correlationIds` to package
- Added [Implementing ORD Natively](https://open-resource-discovery.org/spec-v1/guides/implementing-ord-natively) guide

## [1.14.4]

### Changed

- Added recommendation to use [Concept IDs](https://open-resource-discovery.org/spec-v1#concept-id) as `labels` keys to indicate ownership and avoid naming conflicts. The `labels` key validation pattern now also allows `:` and `/` characters accordingly.
- Clarified the use of [authority namespaces](https://open-resource-discovery.org/spec-v1/concepts/identifiers#authority-namespace) for resource ORD IDs: when multiple system types share the same resource contract under a shared authority namespace, the uniqueness and aggregation rules now explicitly address this. See [Shared Resources Across System Types](https://open-resource-discovery.org/spec-v1/concepts/shared-resources).
- Added concept page on [Shared Resources Across System Types](https://open-resource-discovery.org/spec-v1/concepts/shared-resources).
- Clarification: Consolidated and clarified the [static perspective resolution](https://open-resource-discovery.org/spec-v1/concepts/perspectives#static-perspective-resolution) algorithm for aggregators. When no specific version is requested, explicit `system-type` perspective data takes precedence; if unavailable, the aggregator SHOULD derive it from the latest `system-version`. Previously this behavior was scattered and only stated as MAY.

## [1.14.3]

### Added

- Added relationship property to `ApiResource` for expressing relations to other ORD resources:
  - `relatedApiResources`: Array of `RelatedApiResource` objects to link API resources to API resources
  - `relatedEventResources`: Array of `RelatedEventResource` objects to link API resources to event resources

- Added relationship property to `EventResource` for expressing relations to other ORD resources:
  - `relatedEventResources`: Array of `RelatedEventResource` objects to link event resources to event resources
  - `relatedApiResources`: Array of `RelatedApiResource` objects to link event resources to API resources

### Changed

- Improved the [Grouping and Bundling](https://open-resource-discovery.org/spec-v1/concepts/grouping-and-bundling) documentation page:
  - Added missing **Product** section explaining the concept and its role in portfolio structuring.
  - Added a "Choosing the Right Concept" comparison table to help decide which grouping mechanism to use.
  - Improved descriptions for all grouping concepts (Package, Consumption Bundle, Entity Type, Tags, Labels, Groups).

## [1.14.2]

### Added

- Added relationship properties to `Capability` for expressing relations to other ORD resources:
  - `relatedApiResources`: Array of `RelatedApiResource` objects to link capabilities to API resources
  - `relatedEventResources`: Array of `RelatedEventResource` objects to link capabilities to event resources
  - `relatedCapabilities`: Array of `RelatedCapability` objects to link capabilities to other capabilities
  - Each relationship object includes the ORD ID of the related resource and an extensible `relationType`
- Existing `relatedEntityTypes` property on `EntityType` has been extended to include `relationType` as well, for consistency and extensibility.
- Added `CapabilityIntegrationAspect` definition to support capability dependencies in integration aspects
  - Capabilities can now be referenced as integration dependencies alongside API and Event Resources
  - Includes `ordId` and `minVersion` properties for capability integration aspects
- Added new `releaseStatus` value `development` for resources that are under active development and not yet released for consumption.
- Added `x-deprecated-in-version` and `x-deprecation-text` information to the exported JSON Schema
- Added a `files` property to Packages to allow linking of arbitrary files associated with packages, such as additional documentation in PDF format.

### Changed

- Made `RelatedEntityType.relationType` an extensible enum that now also accepts any valid [Concept ID](https://open-resource-discovery.org/spec-v1/#concept-id) in addition to the existing values (`part-of`, `can-share-identity`)

## [1.14.1]

### Changed

- Clarification: ORD IDs MUST be interpreted case-insensitively when used for comparison, lookups or deduplication. This was previously left open and is now explicitly required.
- Clarification: The `type` field on `ApiResourceDefinition` and `EventResourceDefinition` accepts not only the predefined enum values and `custom`, but also any valid [Specification ID](https://open-resource-discovery.org/spec-v1/#specification-id) as an extension point. All `apiProtocol` descriptions that listed allowed `type` values now consistently mention this option alongside `custom`.
- Allow all media types under under `application/*` and `text/*` for resource definitions

## [1.14.0]

### Added

- Added `Agent` as a new top-level entity type in ORD
  - Agents provide high-level descriptions of systems that can perform tasks, make decisions, and interact with users or other systems to achieve specific business goals. This may be an AI agent or a rule-based agent.
  - Agents have `exposedApiResources` to describe their API interface, e.g. using the A2A protocol.
  - Agents have `integrationDependencies` to describe which external resources like APIs, MCP Servers etc. they depend on.
  - Added [AI Agents and Protocols](https://open-resource-discovery.org/spec-v1/concepts/ai-agents-and-protocols) concept documentation
- Introduced `abstract` property for API, Event and Data Product Resources to indicate interface-only resources.
- Added `subset` property to `ApiResourceIntegrationAspect` with new `ApiResourceIntegrationAspectSubset` definition
  - This allows narrowing down API resource integration aspects to specific operations or tools
  - The `operationId` field can be used to specify individual API operations (e.g., OpenAPI `operationId`) or tools (e.g., MCP tool `name`)
- Added `labels` and `correlationIds` to group and group type.
  - This allows to apply extensions / references to non ORD concepts via IDs, making the group concept more extensible.

### Fixed

- BREAKING FIX: make `compatibleWith` an array of ORD IDs and a maximum version instead of an ORD ID value. Only this way one can correctly express compatibility with a dedicated contract versions.
  - We're introducing this as a fix, because the feature has not been adopted so far and we think that the information missing otherwise would make the concept unviable for real scenarios.

## [1.13.0]

### Added

- Added `system-type` perspective to describe static metadata that is not version dependent.
- Added `data-loading` and `data-loading-error` as new `lifecycleStatus` for Data Products
  - These statuses indicate that the Data Product metadata is ready, and data loading is in progress.
- Added optional `visibility` to API Resource Definition, Event Resource Definition and Capability Definition
  - By default the definitions have the same visibility as the resource they belong to
  - The visibility of a resource definition MUST be lower (more restrictive) than the visibility of the resource it describes.
    E.g. a public resource can declare to have some resource definitions that are internal while others are public. An internal resource can't set a resource definition to be public.
- Added expressing hierarchical taxonomies and graph relationships for both group types and group instances
  - Added `partOfGroupTypes` to Group Types, allowing group types to be hierarchically organized
  - Added `partOfGroups` to Groups, allowing group instances to be hierarchically organized

### Changed

- The public ORD page changed its domain name:
  - Old: https://open-resource-discovery.github.io/specification
  - New: https://open-resource-discovery.org
- $id of both Document and Configuration schemas now point to a new domain (with a proper redirect from the old location)
- breaking: increased minimum Node.js version to v22 LTS
- breaking: fixed namespace part check from `^([a-z0-9-]+(?:[.][a-z0-9-]+)*)` to `^([a-z0-9]+(?:[.][a-z0-9]+)*)` from multiple OrdID/CorrelationId/ConceptId/SpecificationID regular expressions

### Removed

- deleted SAP specific values from ORD Configuration:
  - `AccessStrategy` values: `sap:oauth-client-credentials:v1`, `sap:cmp-mtls:v1`, `sap.businesshub:basic-auth:v1` but any string with pattern `^([a-z0-9]+(?:[.][a-z0-9]+)*):([a-zA-Z0-9._\\-]+):(v0|v[1-9][0-9]*)$` is allowed therefore using these values is still allowed

- deleted SAP specific values from ORD Document:
  - `policyLevel` values: `sap:base:v1`, `sap:core:v1`, `sap:dp:v1` but any string with pattern `^([a-z0-9]+(?:[.][a-z0-9]+)*):([a-zA-Z0-9._\\-]+):(v0|v[1-9][0-9]*)$` is allowed therefore using these values is still allowed
  - `ApiResource.implementationStandard` values: `sap:ord-document-api:v1`, `sap:csn-exposure:v1`, `sap:ape-api:v1`, `sap:cdi-api:v1`, `sap:delta-sharing:v1`, `sap:hana-cloud-sql:v1`, `sap.dp:data-subscription-api:v1` but any string with pattern `^([a-z0-9]+(?:[.][a-z0-9]+)*):([a-zA-Z0-9._\\-]+):(v0|v[1-9][0-9]*)$` is allowed therefore using these values is still allowed
  - `Package.policyLevel`, `ApiResource.policyLevel`, `EventResource.policyLevel`, `EntityType.policyLevel`, `DataProduct.policyLevel` values: `sap:base:v1`, `sap:core:v1`, `sap:dp:v1` but any string with pattern `^([a-z0-9]+(?:[.][a-z0-9]+)*):([a-zA-Z0-9._\\-]+):(v0|v[1-9][0-9]*)$` is allowed therefore using these values is still allowed
  - `AccessStrategy` values: `sap:oauth-client-credentials:v1`, `sap:cmp-mtls:v1`, `sap.businesshub:basic-auth:v1` but any string with pattern `^([a-z0-9]+(?:[.][a-z0-9]+)*):([a-zA-Z0-9._\\-]+):(v0|v[1-9][0-9]*)$` is allowed therefore using these values is still allowed

### Fixed

- make AccessStrategy from ORD Configuration consistent with AccessStrategy from ORD Document (both should use `anyOf` for the allowed values)
- Breaking: The `minSystemVersion` was not properly validated against semver, although the version it refers to (`describedSystemVersion.version`) is a mandatory semver.
  - Fixed the regex to properly validate against [Semantic Versioning 2.0.0](https://semver.org/) standard.
  - Added to documentation that this is an association to `SystemVersion.version`.
  - Introducing this as bugfix, as this property was presumed to be semver. This change just adds validation and explicit mentioning to ensure it.
  - If `minSystemVersion` is not a SemVer, it would be unclear how to do the version comparison anyway.

## [1.12.3]

### Changed

- Breaking: NPM package does not export `ordDocumentSchemaWithAnnotations` and `ordConfigurationSchemaWithAnnotations` anymore, use `ordDocumentSchema` and `ordConfigurationSchema` instead
- Breaking: Typescript Types renaming:
  - renamed `AccessStrategy` from Configuration schema to `OrdV1DocumentAccessStrategy`
  - renamed `ORDDocument` to `OrdDocument`, `ORDConfiguration` to `OrdConfiguration`, `APIResource` to `ApiResource` etc. (similar interface names are now camelCase explicit)

## [1.12.2]

### Added

- Added [Google A2A protocol](https://a2a-protocol.org/) support for agent integration
  - Added new `apiProtocol`: `a2a`
  - Added new resource definition type: `a2a-agent-card`

## [1.12.1]

### Added

- Added `basic-auth` access strategy for generic basic authentication
  - Deprecated `sap.businesshub:basic-auth:v1` access strategy in favor of `basic-auth`

### Changed

- Added explicit max length constrain to `systemNamespace` (32 chars)
  - This was already stated in the specification, but not enforced in the JSON Schema

## [1.12.0]

### Added

- Introduction of `perspective` in the ORD config and ORD document interfaces
  - This allows to explicitly declare which perspective is described on a per ORD-Document granularity level
    - `system-version`: Describes a static view, how a type of the system looks like in a specific version
    - `system-instance`: Describes how the system instance actually looks like at run-time (complete description, not partial!)
    - `system-independent`: Content that is independent or shared by multiple systems, e.g. global taxonomy.
  - It is now allowed to describe the same ORD resource not once, but for each perspective
  - This deprecates the `systemInstanceAware` flag
- Added `relationType` to `EntityType`.`relatedEntityTypes`
  - This allows to define the semantic relationship type between two entity types
  - Allowed values are `part-of` and `can-share-identity`
- Added new `releaseStatus` of `sunset`
  - If a resource has been sunset, previously it was required to also remove the resource description in ORD. Now it's allowed to keep it, but with `sunset` status. A tombstone entry MUST be provided on top.

### Changed

- Clarifications on Versioning and Lifecycle
  - Deprecation of resource does not imply a planned sunset, this is only implied once a `sunsetDate` has been set.
  - Deprecation of resource is RECOMMENDED once a successor resource exists.
  - Tombstone indicates either removal or archival of the entry for an ORD aggregator (implementation choice)

### Fixed

- Consistency: The Access Strategy enum in the ORD config interface was not extensible, like it already was in the Document interface (introduced with v1.11.0)

## [1.11.1]

### Added

- Added [MCP](https://modelcontextprotocol.io) as standardized API Resource `apiProtocol` option: `mcp`
  - There is not yet an official standardized resource definition type yet unfortunately
- Added `openapi-v3.1+` as new API Resource Definition type
  - This is a new resource definition type as 3.1 is not backward compatible with 3.0. All upcoming 3.x versions will be backward compatible with 3.1, so they share the `3.1+` definition type.
- Added new standardized enum values for `industry` and `lineOfBusiness`

### Changed

- Fixed regex for `customImplementationStandard` and `customType` to avoid versions with leadings zeroes:
  - `:v00001` - not allowed
  - `:v0` - allowed
  - `:v1` - allowed

## [1.11.0]

### Added

- Added simplified `exposedEntityTypes` to API and event resource, in favor of now deprecated `entityTypeMappings`
- Added optional ORD Provider API `?select` parameter to reduce result set of ORD aggregation run
  - Support of the select subset of the select parameter is indicated through ORD Config `capabilities.selector`.

### Changed

- Deprecated `entityTypeMappings` in favor of simplified `exposedEntityTypes`
- Changed most enums to be "extensible" by default, usually by allowing strings, following a Spec ID regexp pattern
  - This will lead to less need to update the validator and could deprecate `custom` types
- Changed the structure of the ORD page
  - Details section removed, merged content either into spec itself (concepts) or new help area
  - Moved FAQ into help, some detail article became FAQ articles

## [1.10.1]

### Added

- Added `partOfProducts` to Data Product, to be consistent with API, Event Resource etc.
  - This allows an individual data product to add product assignments independent of the package they are part of.

### Changed

- Updated ORD Logo and relevant images / diagrams
- Renamed "ORD Document API" to "ORD Provider API"
- Renamed "ORD Service" to "ORD Discovery API"

## [1.10.0]

### Added

- Added `minSystemVersion` to API and event resources, data products and capabilities
- Added `describedSystemVersion` and `describedSystemType` to the ORD Document root
  - This completes the simplified ORD system landscape model, so it can be described within ORD (in case aggregator doesn't have the landscape model already)
- Added `compatibleWith` to API / event resources
  - This allows to point to another ORD ID that defines the contract that the API / event resources are compatible with
  - Typical case is that the API contract is defined by an external party, e.g. as a Service Provider Interface
  - There is some overlap with `implementationStandard`, which in the future should be less used / considered for deprecation (in case of Events)
- Added explicit constraints of 36 characters length for namespaces, 32 for system / authority namespaces
  - So far we only documented the constraints in the SAP namespace registry, we add them now in the public spec to be transparent on current constraints. If they prove to be a problem, making them more liberal will be a follow-up discussion. However, without explicit constraints, no consumer can rely on particular limits.
- Added `sap.dp:data-subscription-api:v1` as `implementationStandard` choice

### Changed

- Renamed the term system installation to system deployment and updated some definition terms for more clarity.
  - This has no impact on the ORD interface, just on the documentation.

## [1.9.11]

### Added

- Added `sap:oauth-client-credentials:v1` access strategy

### Changed

- The public ORD repository moved into its own GitHub organization
  - Old: https://sap.github.io/open-resource-discovery/
  - New: https://open-resource-discovery.github.io/specification

## [1.9.10]

### Added

- Added `countries` to Data Products (like for APIs, Events and Packages)

## [1.9.9]

### Added

- Added `terms-of-use` as a new type for Data Product links.
- Added `sap:dp:v1` policy level (beta, WIP)

### Changed

- Deprecated `policyLevel` and `customPolicyLevel` in favor of more flexible `policyLevels` (multiple items)
  - This makes the policy level concept more flexible, as more than one policy level can apply
  - Policy levels are now just a Specification ID, no fixed enum + customType (for simplification)
- Removed constraint that `describedSystemInstance` MUST be same as system instance providing the ORD information
- Allow apostrophe for plural proper nouns in Short Descriptions in Policy Level `sap:core:v1`, e.g. `partners'`.
- Added two new Entity Type `level` options: `root-entity` and `sub-entity`.
- The alpha property `runtimeRestriction` is now just expecting a valid system namespace as value, not a fixed enum value range
  - This makes the property more flexible, no need for spec changes

## [1.9.8]

### Added

- Added How To guide for ORD Provider adoption (as new detail article)
- Added explicit `sap:base:v1` policy level to not conflate it with `none`
  - So far we only had SAP to use ORD, so we assumed that `none` equals to our `sap:base:v1`.
    By introducing this policy level, we can now keep `none` unopinionated.

## [1.9.7]

### Changed

- Allowing `disabled` as "hidden property" in Data Products for backward compatibility
  - The property was removed in favor of `lifecycleStatus`
  - This may be cleaned up / removed again in the future

## [1.9.6]

### Added

- Added `lifecycleStatus` to data products, which replaces the boolean `disabled` property.

### Removed

- Removed optional `disabled` property on data products, as the new `lifecycleStatus` supersedes it.

### Fixed

- Renamed some instances of `sap-csn-interop-v1` to `sap-csn-interop-effective-v1` (inconsistency)
  - Bugfix release. So far, this was not used yet, as CSN Interop Effective is still in development.

## [1.9.5]

### Changed

- Renamed one Data Product `type` enum value from `base` to `primary`.
  - BREAKING change, but introduced as a patch, as the Data Product interface is still in beta phase.

### Infrastructure

- Schemas published on NPMJS.org under [@sap/open-resource-discovery](https://www.npmjs.com/package/@sap/open-resource-discovery) package name.

## [1.9.4]

### Added

- added `sap-csn-interop-effective-v1` as a standardized resource definition format for API and event resources

### Changed

- Renamed `sap:hdlf-delta-sharing:v1` implementation standard to `sap:delta-sharing:v1` to be more generic and not technology specific.
  - Incompatible change, but part of the "beta" Data Products, so we'll introduce it as a bugfix

## [1.9.3]

### Added

- added optional `visibility` to Consumption Bundle
  - Some Consumption Bundle access types are only meant for internal or private purposes. Especially when we have internal APIs, their assigned Consumption Bundles are likely internal, too.
  - If `visibility` is not given, default is `public` (to ensure backward compatibility)

## [1.9.2]

### Added

- Added `localId` to Packages, for consistency with other ORD resources
- Added public link to the [SQL interface specification for SAP ecosystem](https://github.com/SAP/sql-interface-specification).

### Changed

- Data Product `shortDescription` and `description` are now mandatory
  - This is a breaking change, but as the Data Product concept as a whole is beta, we'll introduce it as a patch change.

## [1.9.1]

### Added

- Added back [FAQ page](https://open-resource-discovery.org/help/faq) (can be found under "Details" navbar item)
- Added autogenerated class diagrams for [ORD Documents](https://open-resource-discovery.org/spec-v1/diagrams/ord-document) and [Configuration](https://open-resource-discovery.org/spec-v1/diagrams/ord-configuration) Interface.
- Added optional `systemTypeRestriction` to `EventResourceIntegrationAspect`
  - This can be used to limit the event publisher system type, which can be used to setup the subscription accordingly.
- Added explicit statement that the same resource definition type MUST NOT be provided more than once.
  - This was already implied, but not stated explicitly.
- Added two new (optional) SHOULD statements regarding deprecation and sunset lifecycle.
  - They represent common sense / practice and help with validating a good usage of the related attributes.
  - If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
  - If a resource is deprecated without defining its `successors`, a `sunsetDate` SHOULD be provided.
- Clarification on consumer expectations toward `lastUpdate` property.

### Changed

- Renamed the term application namespace to system namespace
  - This is more consistent with the existing ORD terminology around system type
  - As it's only used as a term and not in the interface, this is not a breaking change

## [1.9.0]

### Added

- Added new (lightweight) Group and Group Type concept
  - Adds a new `partOfGroups` attribute on ORD resources
  - Adds two new top level concepts to the ORD document: [Group](https://open-resource-discovery.org/spec-v1/interfaces/Document#group) and [Group Type](https://open-resource-discovery.org/spec-v1/interfaces/Document#group-type)
  - This can be used to define custom group types and assign ORD resources to them
  - With this, custom taxonomies can be built that are either centrally or decentrally defined.
- Added [`relatedEntityTypes`](https://open-resource-discovery.org/spec-v1/interfaces/Document#entity-type_relatedentitytypes) to Entity Types
  - This allows to define that Entity Types are related to other Entity Types (e.g. from a different namespace)
- Added clarification that an ORD Aggregator MUST bump `lastUpdated` if the provider didn't do it, but it detected a change.
- Added explicit [Access Strategy](https://open-resource-discovery.org/spec-extensions/access-strategies/) description for `open`, defining how local and global tenant headers can be optionally passed on.
- Added new Detail Articles:
  - [How To Adopt ORD as a Provider](https://open-resource-discovery.org/help/faq/adopt-ord-as-provider) detail page
  - [System Landscape Model](https://open-resource-discovery.org/spec-v1/concepts/system-landscape-model) detail page
  - [Grouping and Bundling](https://open-resource-discovery.org/spec-v1/concepts/grouping-and-bundling) detail page

### Changed

- Providing the `sunsetDate` for a deprecated resource is now only recommended instead of mandatory (compatible change)
  - "If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known)."
  - "Once the sunset date is known and ready to be communicated externally, it MUST be provided here."

## [1.8.5]

### Fixed

- Accidentally exported an `x-` attribute in the ORD JSON Schema interface in `Document.schema.json`
  - This export is meant to be clean of such extension attributes, as validators as AJV will complain on it by default
  - The `Document.annotated.schema.json` export keeps the extension attributes intact.

## [1.8.4]

### Added

- Added statement that there's a reserved `customer` vendor namespace
- The `.well-known/open-resource-discovery` URI is now [officially registered](https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml).

### Fixed

- **Breaking**: The relation of a data product input port to the integration dependency was accidentally modeled as composition, not association,
  - Since the Data Product concept is still in beta, we'll ship this change as a fix and notify current adopters

## [1.8.3]

### Added

- Added Excel and CSV files export that gives a high-level overview of ORD entities and their attributes

### Removed

- Removed `sap-delta-sharing-combined` API resource definition format, as it has not be specified yet.
  - It may be reintroduced in the future, if a specification exists and a producer for it exists.

### Fixed

- Fixed some ORD ID regexp, where it was still allowed to have `alpha` or `beta` instead of a major version
  - This affected Capability and Integration Dependency.
  - Instead, the `releaseStatus` property should be used to set `beta`.

## [1.8.2]

### Changed

- Made `accessStrategies` optional within the ORD document.
  - If this property is not provided, the definition URL will be available through the same access strategy as this ORD document.
  - It is RECOMMENDED anyway that the attached metadata definitions are available with the same access strategies, to simplify the aggregator crawling process.
- Minor clarification on visibility of Packages (since they don't have an explicit property for it)

### Fixed

- Product `title` property did not properly inherit constraints like the other `title` attributes (min- and max-length)

## [1.8.1]

### Changed

- Fix: Data Products need to have at least one output port
  - This is implied through the definition of a Data Product
  - Breaking change that we'll push as a bugfix, as so far it was clear to have at least one output port

## [1.8.0]

### Added

- Added [Data Product](https://open-resource-discovery.org/spec-v1/interfaces/Document#data-product) concept.
  - for the time being in **beta** status
- Added `runtimeRestriction` to packages
- Added `responsible` to APIs, events and data products
- Added `usage` to APIs
- Added new `apiProtocol`s: `delta-sharing` and `sap-ina-api-v1`
- Added new API Resource Definition `type`: `sap-delta-sharing-combined`

### Changed

- Changed values of `supportedUseCases` on APIs
  - Technically a breaking change, but no consumer used it, therefore it is introduced as minor change
- Introduced a clear distinction between application namespace and authority namespace instead of "unit namespace"
  - At SAP we already made that distinction.
  - Having a unit-namespace as a simplification didn't work out in all cases and introduced an unnecessary new term
  - This change only affects how we name things and allows us to be more precise
  - For `Entity Type` its now clearly stated that they can also have an authority namespace

## [1.7.2]

### Fixed

- Fixed type of `minVersion` property. It was accidentally set to `boolean`, but is obviously meant as a (semver) version `string`

## [1.7.1]

### Added

- ORD has been made public as Open Source under Apache 2 license.
  - GitHub: https://github.com/open-resource-discovery/specification
  - Announcement: https://blogs.sap.com/2023/11/14/open-resource-discovery-a-protocol-for-decentralized-metadata-discovery-is-now-open-source/
- Added `eventResourceLinks` that allow to add typed links with predefined semantics
  - This was already available for APIs and just missing for event resources
  - In both cases, they share the same interface and predefined types
  - The internal interface name changed from `APIResourceLink` to `APIEventResourceLink`
    - This doesn't have any effect on the interface contract, but may need to be considered for internal refactoring / renaming.
