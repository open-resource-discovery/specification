// AUTO-GENERATED definition files. Do not modify directly.

/**
 * Define from where the API resource can be used and accessed
 */
export type Usage = "external" | "local";
/**
 * Defines whether and how the resource can be extended.
 */
export type ExtensibilitySupportLevel = "no" | "manual" | "automatic";
/**
 * A tombstone indicates that a previously published ORD resource or taxonomy has been removed / decommissioned / archived.
 * This MUST be indicated explicitly, so ORD aggregators and consumers can learn about the removal.
 *
 * Exactly one of `ordId`, `groupId`, or `groupTypeId` MUST be present to state which ORD resource or taxonomy item the Tombstone addresses.
 * The other two properties MUST be absent.
 *
 * The tombstone MUST be kept sufficiently long (at least 31 days) so that all ORD aggregators can learn about the tombstone.
 */
export type Tombstone = Tombstone1 & Tombstone2;
export type Tombstone1 = {
  [k: string]: unknown;
};

/**
 * The [ORD Document](../index.md#ord-document) object serves as a wrapper for the **ORD resources** and **ORD taxonomy** and adds further top-level information
 * that is specific to the document/the service it describes.
 *
 * The constraints and considerations on [ORD Documents](../index.md#ord-document) MUST be followed.
 *
 * This JSON Schema describes the [ORD document interface](https://open-resource-discovery.org/spec-v1/interfaces/Document) of the [ORD specification](https://open-resource-discovery.org/).
 */
export interface OrdDocument {
  /**
   * Optional [URL](https://tools.ietf.org/html/rfc3986) to the Open Resource Discovery document schema (defined as a JSON Schema).
   * If provided, this enables code intelligence and validation in supported editors (like VSCode) and tools.
   */
  $schema?: (string | "https://open-resource-discovery.org/spec-v1/interfaces/Document.schema.json#") & string;
  /**
   * Version of the Open Resource Discovery specification that is used to describe this document.
   */
  openResourceDiscovery:
    | "1.0"
    | "1.1"
    | "1.2"
    | "1.3"
    | "1.4"
    | "1.5"
    | "1.6"
    | "1.7"
    | "1.8"
    | "1.9"
    | "1.10"
    | "1.11"
    | "1.12"
    | "1.13"
    | "1.14"
    | "1.15"
    | "1.16"
    | "1.17"
    | "1.18";
  /**
   * Optional description of the ORD document itself.
   * Please note that this information is NOT further processed or considered by an ORD aggregator.
   *
   * Notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   */
  description?: string;
  /**
   * Optional [base URL](../index.md#base-url) of the ORD provider system instance that serves this document.
   *
   * Used to resolve relative URLs to [resource definition](../index.md#resource-definition) files and resource definition metadata file
   * references within this document (e.g., `resourceDefinitions[].url`, `overlays[].definitions[].url`, `File.url`).
   * This differs from `describedSystemInstance.baseUrl`, which is used for entry point URLs.
   *
   * It may differ from `describedSystemInstance.baseUrl` when an ORD provider describes another system on its behalf.
   * In the common case where the ORD provider and the described system are the same, both values are identical.
   *
   * The `baseUrl` MUST NOT contain a trailing slash.
   *
   * This property is particularly important in push, offline, and self-contained document scenarios,
   * and REQUIRED when the provider and the described system differ.
   *
   * See [Relative URL Resolution](../index.md#relative-url-resolution) for the full resolution order including fallbacks and backward-compatibility rules.
   */
  baseUrl?: string;
  /**
   * With ORD it's possible to describe a system from a static or a dynamic [perspective](../index.md#perspectives) (for more details, follow the link).
   *
   * An ORD provider that describes a system SHOULD publish static metadata using `system-type`, `system-version`, or both.
   * Static ORD documents MUST NOT contain tenant context or tenant-specific customizations.
   * Providers SHOULD publish version-independent metadata through `system-type` and metadata that differs between versions through `system-version`.
   * Distinct `system-version` values MUST be used when multiple versions of the same application are deployed at the same time in one environment tier, such as production.
   * A continuously delivered system MAY instead publish all static metadata through `system-type` or through `system-version` with a fixed `describedSystemVersion.version`.
   * When using the fixed-version approach, the version MUST remain unchanged so each release replaces the previously published `system-version` perspective.
   * Each ORD ID published in a static perspective MUST have a complete representation.
   * The effective static view looks up an ORD ID in the applicable `system-version` layer first and then in `system-type`.
   * If both contain the ORD ID, the complete `system-version` representation takes precedence and properties MUST NOT be merged across the layers.
   *
   * Systems with dynamic metadata MUST be described in a complete system-instance perspective and SHOULD additionally be described in at least one static perspective.
   *
   * If not provided, this defaults to `system-instance`, which is the most precise description but also the most costly to replicate.
   *
   * Please read the [article on perspectives](../concepts/perspectives) for more explanations.
   */
  perspective?: ("system-type" | "system-version" | "system-instance" | "system-independent") & string;
  describedSystemType?: SystemType;
  describedSystemVersion?: SystemVersion;
  describedSystemInstance?: SystemInstance;
  /**
   * The [policy level](../../spec-extensions/policy-levels/) (aka. compliance level) that the described resources need to be compliant with.
   * Depending on the chosen policy level, additional expectations and validations rules will be applied.
   *
   * The policy level can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   */
  policyLevel?: (string | "none" | "custom") & string;
  /**
   * If the fixed `policyLevel` values need to be extended, an arbitrary `customPolicyLevel` can be provided.
   * The policy level is inherited from packages to resources they contain, but can be overwritten at resource level.
   *
   * MUST only be provided if `policyLevel` is set to `custom`.
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  customPolicyLevel?: string;
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * Array of all API Resources that are described in this ORD document.
   */
  apiResources?: ApiResource[];
  /**
   * Array of all event resources that are described in this ORD document.
   */
  eventResources?: EventResource[];
  /**
   * Array of all entity types that are described in this ORD document.
   */
  entityTypes?: EntityType[];
  /**
   * Array of all capabilities that are described in this ORD document.
   */
  capabilities?: Capability[];
  /**
   * Array of all data products that are described in this ORD document.
   */
  dataProducts?: DataProduct[];
  /**
   * Array of all AI Agents that are described in this ORD document.
   */
  agents?: Agent[];
  /**
   * Array of all metadata overlays described in this ORD document.
   *
   * An ORD Overlay resource is a standalone, versioned resource that references an overlay document which patches
   * resource definitions (e.g. OpenAPI, AsyncAPI, OData CSDL) without modifying the originals.
   *
   * New overlay publications SHOULD use standalone Overlay Resources with patch files referenced through `definitions`.
   * Attaching overlays as API or Event resource definitions is deprecated; existing publications remain valid.
   */
  overlays?: Overlay[];
  /**
   * Array of all integration dependencies that are described in this ORD document.
   */
  integrationDependencies?: IntegrationDependency[];
  /**
   * Array of all Vendors that are described in this ORD document.
   */
  vendors?: Vendor[];
  /**
   * Array of all Products that are described in this ORD document.
   */
  products?: Product[];
  /**
   * Array of all Packages that are described in this ORD document.
   */
  packages?: Package[];
  /**
   * Array of all Consumption Bundles that are described in this ORD document.
   */
  consumptionBundles?: ConsumptionBundle[];
  /**
   * Array of all Groups that are described in this ORD document.
   */
  groups?: Group[];
  /**
   * Array of all Group Types that are described in this ORD document.
   */
  groupTypes?: GroupType[];
  /**
   * List of ORD information (resources or taxonomy) that have been "tombstoned", indicating removal or archival.
   * This MUST be indicated explicitly, just removing the ORD information itself is not sufficient.
   *
   * A tombstone entry MAY be removed after a grace period of 31 days.
   */
  tombstones?: Tombstone[];
}
/**
 * Information on the [system type](../index.md#system-type) that this ORD document describes.
 */
export interface SystemType {
  /**
   * The [system namespace](../concepts/identifiers.md#system-namespace) is a unique identifier for the system type.
   * It is used to reference the system type in the ORD.
   */
  systemNamespace?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
}
/**
 * Generic key-value labels that can be applied to most ORD information.
 * They are defined as an object that may have arbitrary keys.
 * The value of a key is an array of strings.
 *
 * Labels can be used to attach technical information that cannot be expressed natively in ORD.
 * An ORD aggregator should allow to categorize and query information based on the labels provided.
 *
 * To learn more about the concept, see [Labels](../concepts/grouping-and-bundling#labels).
 *
 * If multiple parties rely on the existence of certain label information,
 * standardization through ORD SHOULD be preferred.
 *
 * Labels apply only to the ORD object on which they are published.
 * An ORD aggregator MUST NOT inherit labels attached to a `Package` to the resources it contains.
 * To apply a label to a resource, the provider must publish it directly on that resource.
 *
 * **RECOMMENDATION**: Use a [Concept ID](../concepts/identifiers.md#concept-id) as the label key to indicate ownership and avoid naming conflicts.
 * The namespace in the Concept ID clearly identifies who owns and defines the label's semantics.
 */
export interface Labels {
  /**
   * This interface was referenced by `Labels`'s JSON-Schema definition
   * via the `patternProperty` "^[a-zA-Z0-9-_.:/]*$".
   */
  [k: string]: string[];
}
/**
 * Generic documentation labels that can be applied to most ORD information.
 * They are defined as an object that may have arbitrary keys.
 * The value of a key is an array of [CommonMark](https://spec.commonmark.org/) (Markdown) text.
 *
 * Documentation Labels can be used to attach human readable documentation that cannot be expressed natively in ORD.
 * A documentation tool (like an API Catalog) can use the documentation labels to provide generic documentation "snippets".
 * Due to the given structure they can be displayed e.g. as tables.
 *
 * The key of the documentation Label is plain-text (MUST not contain line breaks) and denotes the subject matter that is described.
 * The values (multiple can be provided for the same key) are [CommonMark](https://spec.commonmark.org/) (Markdown) text
 * which describes the subject matter or lists options for the key.
 *
 * In contrast to regular labels, documentation labels are not meant to be used to categorize or query information.
 */
export interface DocumentationLabels {
  /**
   * This interface was referenced by `DocumentationLabels`'s JSON-Schema definition
   * via the `patternProperty` "^.*$".
   */
  [k: string]: string[];
}
/**
 * Information on the [system version](../index.md#system-version) that this ORD document describes.
 */
export interface SystemVersion {
  /**
   * The version of the system instance (run-time) or the version of the described system-version perspective.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   *
   * MUST be provided if the ORD document is `perspective`: `system-version`.
   *
   * For continuous-delivery systems, the version MAY be fixed to the same value, e.g. `1.0.0`, but be aware that phased rollouts may benefit from a more precise versioning like adding a build number.
   */
  version?: string;
  /**
   * Human-readable title of the system version.
   */
  title?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
}
/**
 * Information on the [system-instance](../index.md#system-instance) that this ORD document describes.
 *
 * Whether this information is required or recommended to add, depends on the requirements of the ORD aggregator.
 */
export interface SystemInstance {
  /**
   * Optional [base URL](../index.md#base-url) of the **described system instance**.
   *
   * Used to resolve relative [entry point](../index.md#described-system-base-url-entry-points) URLs within this document.
   * Relative URLs to metadata files (e.g., `resourceDefinitions[].url`) are resolved against
   * the document root `baseUrl` instead — see [Relative URL Resolution](../index.md#relative-url-resolution).
   *
   * ORD aggregators that hold authoritative knowledge of the described system's base URL
   * (e.g., from landscape configuration or service discovery) MAY prefer that over this value.
   *
   * The `baseUrl` MUST NOT contain a trailing slash.
   *
   * MUST be provided if the base URL is not known to the ORD aggregators.
   * MUST be provided when the document needs to be fully self contained, e.g. when used for manual imports.
   */
  baseUrl?: string;
  /**
   * Optional local ID for the system instance, as known by the described system.
   *
   * In case of multi-tenant systems, it is equivalent to the local tenant id.
   * This is the same identity that can be passed as the `Local-Tenant-Id` header in the
   * [`open`](../../spec-extensions/access-strategies/open.md#local-tenant-id) and
   * [`basic-auth`](../../spec-extensions/access-strategies/basic-auth.md#local-tenant-id) access strategies.
   */
  localId?: string;
  /**
   * Optional globally unique and stable ID of the system instance (tenant), assigned by the authority responsible
   * for that tenant identity.
   *
   * Unlike `localId`, which is only unique within the described system, `globalId` is intended for correlation
   * across participating systems. It is the same identity that can be passed as the `Global-Tenant-Id`
   * header in the [`open`](../../spec-extensions/access-strategies/open.md#global-tenant-id) and
   * [`basic-auth`](../../spec-extensions/access-strategies/basic-auth.md#global-tenant-id) access strategies.
   *
   * The provider MUST NOT invent this value. It MAY receive the value from an authoritative tenant or landscape
   * service, including through aggregator onboarding, and include it when it can reliably correlate the described
   * system instance with that authority's record.
   */
  globalId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
}
/**
 * The API Resource provides a high-level description of an exposed API.
 * You can find more information, such as the API resource definitions, in the links in the table below.
 *
 * An API Resource bundles multiple endpoints and resources together.
 * They share the same API namespace and lifecycle (API major version).
 * However, the exact granularity of this is up to the implementer of the API.
 * As a consequence, an API resource MUST NOT bundle together endpoints from different API versions or namespaces.
 *
 * A common practice is to bundle endpoints that are based on the same domain or Business Object.
 *
 * Please note that APIs can be described, but still be [`disabled`](#api-resource_disabled).
 *
 * If the API is created or owned by the user of the system or by third parties such as partners, it MUST be assigned to dedicated [Packages](#package) that state this ownership via the `vendor` property.
 */
export interface ApiResource {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description: string;
  /**
   * Hint for AI consumers (LLMs, agent orchestrators) on how to use or interpret this resource.
   * Intentionally separate from human-facing `description` so both can evolve independently.
   * SHOULD be written in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * For guidance and best practices, see [AI Agents and Protocols](../concepts/ai-agents-and-protocols#ai-hints-on-ord-resources).
   */
  aiHint?: string;
  /**
   * Defines which Package the resource is part of.
   *
   * MUST be a valid reference to a [Package](#package) ORD ID.
   *
   * Every resource MUST be part of one package.
   */
  partOfPackage: string;
  /**
   * Defines which groups the resource is assigned to.
   *
   * The property is optional, but if given the value MUST be an array of valid Group IDs.
   *
   * Groups are a lightweight custom taxonomy concept.
   * They express a "part of" relationship to the chosen group concept.
   * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
   *
   * All resources that share the same group ID assignment are effectively grouped together.
   *
   * **Visibility:** Groups and Group Types may carry a `visibility`. Aggregators and consumers MUST NOT expose
   * group assignments to audiences whose access level exceeds the referenced Group's (or Group Type's) visibility.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  partOfGroups?: string[];
  /**
   * List of references to the Consumption Bundles in this resource belongs to.
   *
   * MUST be a valid reference to a [Consumption Bundle](#consumption-bundle) ORD ID.
   *
   * An API resource SHOULD be associated to one or multiple Consumption Bundles, if it is of direction `inbound` or `mixed`.
   * Some ORD consumer use cases MAY depend on an association to a Consumption Bundle.
   * If none is given, the resource may not appear as it's unknown how it can be consumed.
   *
   * If a resource has no direct incoming consumption characteristics:
   * - MUST NOT assign Consumption Bundle to API or Event resources with `direction`: `outbound` (no inbound consumption)
   * - MUST NOT assign Consumption Bundle if resource is not accessible directly, but only via intermediaries like event brokers or gateways.
   *   - In this case the intermediary SHOULD describe the Consumption Bundle instead (potentially also re-describing the resources as well).
   */
  partOfConsumptionBundles?: ConsumptionBundleReference[];
  /**
   * References the default Consumption Bundle to use for this resource.
   *
   * MUST be a valid reference to a [Consumption Bundle](#consumption-bundle) ORD ID.
   *
   * Can be used by clients to make a deterministic and preferred choice when multiple options are available.
   *
   * The value MUST be an existing option in the corresponding `partOfConsumptionBundles` array.
   */
  defaultConsumptionBundle?: string;
  /**
   * List of products this package and its resources are a part of.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   *
   * `partOfProducts` assigned to a `Package` are inherited by all ORD resources it contains.
   * Resource-level `partOfProducts` assignments MUST be merged with the inherited Package assignments without duplicates.
   *
   * Every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package.
   * Setting `partOfProducts` on the package is the preferred approach, as it propagates automatically to all contained resources.
   *
   * @minItems 0
   */
  partOfProducts?: string[];
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Indicates that the resource serves as interface only and cannot be called directly, similar to the abstract keyword in programming languages like Java.
   *
   * Abstract resources define contracts that other resources can declare compatibility with through the `compatibleWith` property.
   * Abstract resources can be system-owned, authority-owned or system-independent, depending on who governs the interface contract.
   *
   * More details can be found in [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility).
   * See also [Shared Taxonomy, Resources and Contracts](../concepts/shared-resources#abstract-resources-and-compatiblewith) for how abstract contracts relate to shared ORD IDs.
   */
  abstract?: boolean;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * Indicates that this resource is currently not available for consumption at runtime, but could be configured to be so.
   * This can happen either because it has not been setup for use or disabled by an admin / user.
   *
   * If the resource is not available in principle for a particular system instance, e.g. due to lack of entitlement, it MUST not be described in the system-instance-aware perspective.
   *
   * This property can only reflect the knowledge of the described system instance itself.
   * Outside factors for availability can't need to be considered (e.g. network connectivity, middlewares).
   *
   * A disabled resource MAY skip describing its resource definitions.
   *
   */
  disabled?: boolean;
  /**
   * The resource has been introduced in the given [system version](../index.md#system-version).
   * This implies that the resource is only available if the system instance is of at least that system version.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   */
  minSystemVersion?: string;
  /**
   * Optional list of related API Resources.
   *
   * Use this to indicate which APIs implement, expose, or are otherwise related to this entity.
   */
  relatedApiResources?: RelatedAPIResource[];
  /**
   * Optional list of related Event Resources.
   *
   * Use this to indicate which events are emitted, consumed, or otherwise related to this entity.
   */
  relatedEventResources?: RelatedEventResource[];
  /**
   * The deprecation date defines when the resource has been set as deprecated.
   * This is not to be confused with the `sunsetDate` which defines when the resource will be actually sunset, aka. decommissioned / removed / archived.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  deprecationDate?: string;
  /**
   * The sunset date defines when the resource is scheduled to be decommissioned / removed / archived.
   *
   * If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known).
   * Once the sunset date is known and ready to be communicated externally, it MUST be provided here.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  sunsetDate?: string;
  /**
   * The successor resource(s).
   *
   * MUST be a valid reference to an ORD ID.
   *
   * If the `releaseStatus` is set to `deprecated`, `successors` MUST be provided if one exists.
   * If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
   */
  successors?: string[];
  /**
   * Contains changelog entries that summarize changes with special regards to version and releaseStatus
   */
  changelogEntries?: ChangelogEntry[];
  /**
   * List of [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the target host.
   *
   * If the API resource can be accessed through an entry point, it MUST be described here.
   *
   * The list of entry points MUST not include duplicates.
   * If multiple entry points are provided they MUST be arbitrarily exchangeable without effects.
   * This means that the URLs are just an alias to each other and the `resourceDefinitions` apply to all entry points equally.
   * In case of multiple entry points it is RECOMMENDED to provide a `defaultEntryPoint` through `partOfConsumptionBundles`.
   * The entry point URLs SHOULD match with the target host(s) in the resource definition files (e.g. OpenAPI `servers`).
   * If there is no match, the information in ORD takes precedence.
   *
   * **Provider View:**
   * Relative entry point URLs are resolved against `describedSystemInstance`.`baseUrl` (the described system's base URL).
   * It is RECOMMENDED to use relative references and (if known) to provide `describedSystemInstance`.`baseUrl`.
   * If the URL is not relative to the described system instance [base URL](../index.md#base-url), a full URL MUST be provided.
   * If the entry points are rewritten by middleware - incl. the special case of client/consumer specific entry points - it is RECOMMENDED to provide relative URLs, so only the `describedSystemInstance`.`baseUrl` has to be rewritten.
   * The provider should not have to describe all middleware or consumer specific entry points. If they are enriched later by the aggregator, it MAY omit the entry points.
   *
   * Note: this is distinct from relative resource definition URLs, which resolve against the document root `baseUrl`.
   * See [Relative URL Resolution](../index.md#relative-url-resolution) for full rules including the aggregator-override behavior.
   *
   * **Consumer View**:
   * When fetching the information from an ORD Aggregator, the consumer MAY rely on receiving full URLs.
   *
   * @minItems 0
   */
  entryPoints?: string[];
  /**
   * Direction of the API Resource consumption.
   * If not provided, "inbound" is assumed.
   *
   * In case of SOAP APIs, the direction is already indicated through the `apiProtocol`, making this property redundant and optional. But if it is provided, it MUST not be in contradiction with the `apiProtocol` direction.
   */
  direction?: "inbound" | "mixed" | "outbound";
  /**
   * API Protocol including the protocol version if applicable
   */
  apiProtocol: (
    | string
    | "odata-v2"
    | "odata-v4"
    | "rest"
    | "graphql"
    | "delta-sharing"
    | "opensharing"
    | "soap-inbound"
    | "soap-outbound"
    | "mcp"
    | "websocket"
    | "a2a"
    | "sap-rfc"
    | "sap-sql-api-v1"
    | "sap-ina-api-v1"
  ) &
    string;
  /**
   * List of available machine-readable definitions, which describe the resource in detail.
   * See also [Resource Definitions](../index.md#resource-definitions) for more context.
   *
   * Every entry MUST describe the *same* underlying resource.
   * Different definition `type` values MAY describe different aspects or concerns of the resource,
   * and `purpose` MAY distinguish complementary variants
   * (such as AI-enriched variants or agent-security-permissions views).
   * Entries that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * This list MUST NOT be used to bundle multiple distinct resources under a single ORD resource.
   * Model those as separate ORD resources instead.
   *
   * The entry without a `purpose` value is the primary/default definition for its `(effective type, effective visibility)`;
   * it MAY be provided in multiple equivalent `mediaType` serializations.
   * There SHOULD be a default definition without `purpose` for each `(effective type, effective visibility)` combination
   * (at most one per `mediaType`).
   * Consumers that don't filter by `purpose` MUST fall back to a default entry with the highest `visibility`
   * they are entitled to see, if one is present.
   *
   * To uniquely identify and select a concrete definition entry, the combination of effective `type`
   * (`customType` when `type` is `"custom"`), `mediaType`, effective `visibility` (including inheritance from the resource),
   * and `purpose` (where omitted `purpose` is treated as the absence of a purpose) MUST be unique within the list.
   *
   * It is RECOMMENDED to provide the definitions as they enable machine-readable use cases.
   * If the definitions are added or changed, the `version` MUST be incremented.
   * An ORD aggregator MAY only (re)fetch the definitions again when the `version` was incremented.
   */
  resourceDefinitions?: ApiResourceDefinition[];
  /**
   * Declares this API to be a valid implementation of an externally standardized API contract, sub-protocol or protocol variant.
   *
   * All APIs that share the same implementation standard MAY be treated the same or similar by a consumer client.
   */
  implementationStandard?: (string | "cff:open-service-broker:v2" | "custom") & string;
  /**
   * If the fixed `implementationStandard` values need to be extended, an arbitrary `customImplementationStandard` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `implementationStandard` is set to `custom`.
   */
  customImplementationStandard?: string;
  /**
   * Full description of the custom implementation standard, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * MUST only be provided if `implementationStandard` is set to `custom`.
   *
   * SHOULD contain documentation and links that describe the used standard.
   */
  customImplementationStandardDescription?: string;
  /**
   * A reference to the interface (API contract) and its maximum version that this API implements. Even if the interface contract evolves compatible, this resource will not be compatible with versions beyond the specified one.
   * It does not imply the same endpoints, security or tenant specific configuration is used.
   *
   * Serves as a declaration of compatible implementation of API contract, effectively functioning as an "implementationOf" relationship. The data that compatible APIs return follow the same schema, but itself can be different.
   * This means that if one API is returning 1 record for a dedicated request, a compatible API could return multiple and different records, as long as they adhere to the same schema.
   *
   * MUST be a valid reference to an (usually external) [API Resource](#api-resource) ORD ID.
   *
   * All APIs that share the same `compatibleWith` value MAY be treated the same or similar by a consumer client.
   *
   * More details can be found in [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility).
   */
  compatibleWith?: APICompatibility[];
  /**
   * Contains typically the organization that is responsible in the sense of RACI matrix for this ORD resource. This includes support and feature requests. It is maintained as correlation id to for example support components.
   */
  responsible?: string;
  /**
   * List of use cases (types) how the resource is meant to be used for.
   *
   * This helps consumers better to understand which use cases had been in mind by the provider
   * and are therefore explicitly supported.
   * This is obviously described from a provider perspective, but stating what consumer use cases it potentially supports.
   * As it's not possible to create a list of options that are mutually exclusive, all options that apply should be provided.
   *
   * If no array is defined, it is assumed that this information is not provided.
   */
  supportedUseCases?: ((string | "data-federation" | "snapshot" | "incremental" | "streaming") & string)[];
  usage?: Usage;
  /**
   * Describes mappings between the API Models of the described resource to the underlying, conceptual entity types.
   */
  entityTypeMappings?: EntityTypeMapping[];
  /**
   * Optional list of [entity types](#entity-type) that are exposed by the resource.
   *
   * This replaces `entityTypeMappings`. If both is given, the `exposedEntityTypes` wins.
   *
   * MUST be a valid reference to an [EntityType](#entity-type) ORD ID.
   */
  exposedEntityTypes?: ExposedEntityType[];
  /**
   * Links with semantic meaning that are specific to API Resources.
   */
  apiResourceLinks?: ApiAndEventResourceLink[];
  /**
   * Generic Links with arbitrary meaning and content.
   *
   * If applicable, `apiResourceLinks` MUST be used instead of generic `links`.
   */
  links?: Link[];
  extensible?: Extensible;
  /**
   * List of countries that the Package resources are applicable to.
   *
   * MUST be expressed as an array of country codes according to [IES ISO-3166 ALPHA-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).
   *
   * `countries` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  countries?: string[];
  /**
   * List of line of business tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `lineOfBusiness` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  lineOfBusiness?: ((
    | string
    | "Asset Management"
    | "Commerce"
    | "Finance"
    | "Human Resources"
    | "Manufacturing"
    | "Marketing"
    | "R&D Engineering"
    | "Sales"
    | "Service"
    | "Sourcing and Procurement"
    | "Strategy, Compliance, and Governance"
    | "Supply Chain"
    | "Sustainability"
    | "Metering"
    | "Grid Operations and Maintenance"
    | "Plant Operations and Maintenance"
    | "Maintenance and Engineering"
  ) &
    string)[];
  /**
   * List of industry tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `industry` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  industry?: ((
    | string
    | "Aerospace and Defense"
    | "Agribusiness"
    | "Automotive"
    | "Banking"
    | "Building Materials"
    | "Chemicals"
    | "Consumer Industries"
    | "Consumer Products"
    | "Defense and Security"
    | "Discrete Industries"
    | "Energy and Natural Resources"
    | "Engineering Construction and Operations"
    | "Fashion"
    | "Financial Services"
    | "Future Cities"
    | "Healthcare"
    | "High Tech"
    | "Higher Education and Research"
    | "Industrial Machinery and Components"
    | "Insurance"
    | "Life Sciences"
    | "Media"
    | "Mill Products"
    | "Mining"
    | "Oil and Gas"
    | "Professional Services"
    | "Public Sector"
    | "Public Services"
    | "Real Estate"
    | "Retail"
    | "Service Industries"
    | "Sports and Entertainment"
    | "Telecommunications"
    | "Travel and Transportation"
    | "Utilities"
    | "Wholesale Distribution"
  ) &
    string)[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * The [policy level](../../spec-extensions/policy-levels/) (aka. compliance level) that the described resources need to be compliant with.
   * Depending on the chosen policy level, additional expectations and validations rules will be applied.
   *
   * The policy level can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   */
  policyLevel?: (string | "none" | "custom") & string;
  /**
   * If the fixed `policyLevel` values need to be extended, an arbitrary `customPolicyLevel` can be provided.
   * The policy level is inherited from packages to resources they contain, but can be overwritten at resource level.
   *
   * MUST only be provided if `policyLevel` is set to `custom`.
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  customPolicyLevel?: string;
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * Defines whether this ORD resource is **system-instance-aware**.
   * This is the case when the referenced resource definitions are potentially different between **system instances**.
   *
   * If this behavior applies, `systemInstanceAware` MUST be set to true.
   * An ORD aggregator MUST then fetch the referenced resource definitions for _each_ **system instance** individually.
   *
   * This concept is now **deprecated** in favor of the more explicit `perspective` attribute.
   * All resources that are system-instance-aware should ideally be put into a dedicated ORD document with `perspective`: `system-instance`.
   *
   * For more details, see [perspectives concept page](../concepts/perspectives.md) or the [specification section](../index.md#perspectives).
   */
  systemInstanceAware?: boolean;
}
/**
 * Reference to a Consumption Bundle.
 *
 * This is a complex object to allow additional properties / selections to be attached.
 */
export interface ConsumptionBundleReference {
  /**
   * The Consumption Bundle ORD ID (`ConsumptionBundle.ordId`) this reference points to.
   */
  ordId: string;
  /**
   * In case that an API Resource has multiple entry points, this will indicate which entry point should be used by default
   * when discovering this resource from the context of the referenced Consumption Bundle.
   *
   * MUST NOT be provided for Event Resources, as they don't have entry points.
   * MUST only be provided if the resource has more than one entry point.
   * MUST be in the list of `entryPoints` of the affected resource.
   */
  defaultEntryPoint?: string;
}
/**
 * Defines a relation to an API Resource (via its ORD ID).
 */
export interface RelatedAPIResource {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Optional type of the relationship as a [Concept ID](../concepts/identifiers.md#concept-id).
   *
   * Defines the semantic meaning of the relationship.
   * If not provided, the relationship has no specific semantics ("related somehow").
   */
  relationType?: (string | "ord:patches" | "ord:orchestrates") & string;
}
/**
 * Defines a relation to an Event Resource (via its ORD ID).
 */
export interface RelatedEventResource {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Optional type of the relationship as a [Concept ID](../concepts/identifiers.md#concept-id).
   *
   * Defines the semantic meaning of the relationship.
   * If not provided, the relationship has no specific semantics ("related somehow").
   */
  relationType?: (string | "ord:patches") & string;
}
/**
 * A changelog entry can be used to indicate changes.
 * Usually they lead to a change of the version number or the release status.
 */
export interface ChangelogEntry {
  /**
   * Full version number that corresponds to the `version` that is described by the changelog entry.
   *
   * Ideally it follows the [Semantic Versioning 2.0.0](https://semver.org/) standard,
   * but since it should reflect the actual version string / scheme used, this is not a mandatory requirement.
   */
  version: string;
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * Date of change, without time or timezone information.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  date: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * Optional [URL](https://tools.ietf.org/html/rfc3986) that links to a more detailed changelog entry.
   *
   * The link target MUST be absolute and SHOULD be openly accessible.
   */
  url?: string;
}
/**
 * Link and categorization of a machine-readable API definition.
 * For example, OpenAPI definition, OData Metadata, etc.
 */
export interface ApiResourceDefinition {
  /**
   * Type of the API Resource Definition
   * If "custom" is chosen, a customType MUST be provided
   */
  type: (
    | string
    | "openapi-v2"
    | "openapi-v3"
    | "openapi-v3.1+"
    | "raml-v1"
    | "edmx"
    | "csdl-json"
    | "graphql-sdl"
    | "wsdl-v1"
    | "wsdl-v2"
    | "a2a-agent-card"
    | "sap-rfc-metadata-v1"
    | "sap-sql-api-definition-v1"
    | "sap-csn-interop-effective-v1"
    | "ord:overlay:v1"
    | "oas-overlay-v1"
    | "custom"
  ) &
    string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   *
   * Entries in a definitions list that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * For example, an OpenAPI 3 definition MAY be provided in both `application/json` and `text/yaml` with equivalent content.
   *
   * If no Media Type is registered for the referenced file,
   * `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   */
  mediaType: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the resource definition file.
   *
   * It is RECOMMENDED to provide a relative URL.
   * If relative, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
  /**
   * The visibility states who is allowed to "see" and access the resource definition, in case it differs from the resource visibility.
   *
   * If not given, the resource definition has the same visibility as the resource it describes.
   * The visibility of a resource definition MUST be lower (more restrictive) than the visibility of the resource it describes.
   * E.g. a public resource can have metadata definitions that are internal only. An internal resource can't declare to have a public metadata definition.
   *
   * This makes it also possible to provide both a public and an internal metadata description of the resource,
   * in case that some metadata must only be made accessible to internal consumers.
   */
  visibility?: "public" | "internal" | "private";
  /**
   * List of supported access strategies for retrieving metadata from the ORD provider.
   * An ORD Consumer/ORD Aggregator MAY choose any of the strategies.
   *
   * The access strategies only apply to the metadata access and not the actual API access.
   * The actual access to the APIs for clients is described via Consumption Bundles.
   *
   * If this property is not provided, the definition URL will be available through the same access strategy as this ORD document.
   * It is RECOMMENDED anyway that the attached metadata definitions are available with the same access strategies, to simplify the aggregator crawling process.
   *
   * @minItems 1
   */
  accessStrategies?: [MetadataDefinitionAccessStrategy, ...MetadataDefinitionAccessStrategy[]];
  /**
   * Marks a definition entry as a *complementary* variant intended for a specific purpose, aspect, or concern
   * (for example, an AI-enriched variant or an agent-security-permissions view).
   * All entries in the definitions list, with or without `purpose`, MUST describe the same
   * underlying resource; see the list property for the full modelling rules.
   *
   * Together with effective `type` (`customType` when `type` is `"custom"`), `mediaType`, and effective `visibility`,
   * `purpose` forms the uniqueness and selection key for entries in the definitions list.
   *
   * MUST be a valid [Concept ID](../concepts/identifiers.md#concept-id). The `ord:` namespace is reserved for
   * values standardized by the ORD specification itself; custom values MUST use a vendor- or
   * product-specific namespace prefix (e.g. `foo.bar:my-purpose`).
   */
  purpose?: (string | "ord:ai-enrichment" | "ord:agent-security-permissions") & string;
}
/**
 * Defines the [access strategy](../../spec-extensions/access-strategies/) for accessing the resource definitions.
 */
export interface MetadataDefinitionAccessStrategy {
  /**
   * Defines the authentication/authorization strategy through which the referenced `resourceDefinitions` are accessible.
   */
  type: (string | "open" | "basic-auth" | "custom") & string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * Human-readable description about how the access is set up, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customDescription?: string;
}
/**
 * Describes the compatibility of the API with other APIs. This can be used to express that an API is compatible with another API version.
 */
export interface APICompatibility {
  /**
   * ORD ID of the APIResource that serves as contract that this resource is compatible with.
   *
   * MUST be a valid reference to an (usually external) [API Resource](#api-resource) ORD ID.
   */
  ordId: string;
  /**
   * Specifies the maximum version of the interface contract that this resource is compatible with. This is the version, that the resource fully implements and supports.
   *
   * Even if the interface contract evolves compatible, this resource will not be compatible with versions beyond the specified one. It is important to consider, given the example of an API version 1.0, that has the fields A and B.
   * Being compatible with version 1.0 means to have exactly the fields A and B and potential tenant specific extensions in a dedicated namespace.
   * If an API contract changes to version 1.1 compatible by adding field C, the API declaring compatibility towards 1.0, will miss field C. Only if adopting the contract of 1.1 with having fields A, B, and C, such an API is also
   * compatible with version 1.1 of the contract. However, a client relying on version 1.0 of the contract, can still work with the API being compatible with version 1.1 of the contract.
   *
   * Following the [Semantic Versioning 2.0.0](https://semver.org/) standard, patch versions (x.y.Z) must not have impact on the schema/contract. Therefore, the maxVersion are only the major.minor parts of a semantic version.
   */
  maxVersion: string;
}
/**
 * An API or Event resource may optionally define its `entityTypeMappings`.
 * This is used to map and correlate the API models to the underlying, conceptual **entity types**.
 *
 * If the mapping from API resource to entity types is not defined,
 * certain use-cases that rely on this explicit connection will not be possible.
 *
 * This mapping is meant to be rather fine granular.
 * Therefore, the mapping needs to be done on basis of one of the referenced resource definitions,
 * as only there we know the details and the actual contents of the API Model of the API resource.
 *
 * For the various resource definition formats the selection of API models may need to be expressed differently.
 * As a consequence, there are different types of selectors that are specialized toward certain resource definition formats.
 *
 * The target of the mapping is a correlation to an entity type via a [Correlation ID](../concepts/identifiers.md#correlation-id)
 * or to an [ORD ID](../concepts/identifiers.md#ord-id) of an entity type.
 * It is assumed that the entity types are described in more detail or on a different abstraction level via metadata.
 * When the correlation ID is used, an ORD consumer may need to know how to access the entity type metadata through conventions.
 * This can be determined either by the namespace of the correlation ID,
 * or through a defined and known `implementationStandard` that can resolve the `localId` fragment of the correlation ID .
 *
 * At SAP, the metadata about entity types could be retrieved via the CSN_EXPOSURE service.
 * To indicate this, the service needs to be implemented and described in ORD with `implementationStandard` set to `sap:csn-exposure:v1`).
 *
 * ODM 2.0 relies on the entity type mappings and uses the the mapping to express the relationship of an API to the
 * corresponding ODM entity. ORD consumers like SAP Business Accelerator Hub consume the mapping to make the relationships navigate-able for customers.
 */
export interface EntityTypeMapping {
  /**
   * List of selectors for API models within an API Resource.
   * If multiple selectors are given, every selected API model maps to the entity type target(s).
   * If omitted, the complete API resource will be mapped to the `entityTypeTargets` (less specific).
   *
   * Multiple selectors can be useful, e.g. with a CRUD REST API, to combine the similar API models.
   *
   * Depending on the chosen API protocol and the available resource definition formats,
   * different kind of selectors need to be used.
   */
  apiModelSelectors?: (ApiModelSelectorOdata | ApiModelSelectorJsonPointer)[];
  /**
   * List of entity types the ORD resource maps to.
   * If `apiModelSelectors` are given, the mapping is more precise by also pointing to the specific model in the API.
   *
   * If multiple entity types are defined as the mapping target,
   * all of them can be at least partially mapped to the source API model(s).
   *
   * Entity types can be referenced using either using an [ORD ID](../concepts/identifiers.md#ord-id) or a [Correlation ID](../concepts/identifiers.md#correlation-id).
   *
   * @minItems 1
   */
  entityTypeTargets: [
    EntityTypeTargetORDID | EntityTypeTargetCorrelationId,
    ...(EntityTypeTargetORDID | EntityTypeTargetCorrelationId)[]
  ];
}
/**
 * API Model Selector for OData, using entity set names for the selection.
 *
 * MUST only be used if the API Resource provides an API Resource Definition of type `edmx`.
 */
export interface ApiModelSelectorOdata {
  /**
   * The type for OData selectors is fixed to `odata`.
   */
  type: "odata";
  /**
   * OData entity set name.
   *
   * As defined in the EDMX, e.g. `<EntitySet Name="AttachmentContent">`.
   */
  entitySetName: string;
}
/**
 * Generic API Model Selector for JSON / YAML based resource definitions.
 * It uses a [JSON Pointer](https://datatracker.ietf.org/doc/html/rfc6901) that points to the
 * entity type description within the resource definition.
 *
 * The JSON Pointer always to refer to the structure of the document as originally provided, before further post-processing like resolving $ref properties.
 *
 * MUST only be used if the API Resource provides an API Resource Definition of media type `application/json` or `text/yaml`.
 */
export interface ApiModelSelectorJsonPointer {
  /**
   * The type for generic JSON Pointer selectors is fixed to `json-pointer`.
   */
  type: "json-pointer";
  /**
   * JSON Pointer to the entity type schema / description within the resource definition format.
   *
   * MUST be a valid JSON Pointer according to [RFC6901](https://datatracker.ietf.org/doc/html/rfc6901).
   *
   * The JSON pointers MUST point to each instance of the mapped entity type in the resource definition file, BEFORE `$ref` JSON Schema References are resolved (dereferenced).
   */
  jsonPointer: string;
}
/**
 * Define which entity type is the target of an entity type mapping
 *
 * Entity types can be referenced using a [ORD ID](../concepts/identifiers.md#ord-id) of an entity type.
 */
export interface EntityTypeTargetORDID {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
}
/**
 * Define which entity type is the target of an entity type mapping
 *
 * Entity types can be referenced using a [Correlation ID](../concepts/identifiers.md#correlation-id).
 */
export interface EntityTypeTargetCorrelationId {
  correlationId: string;
}
/**
 * Defines which Entity Type is exposed through  (via its ORD ID).
 */
export interface ExposedEntityType {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
}
/**
 * Links with specific semantic meaning that are related to API or event resources.
 *
 * If a generic [Link](#link) can also be expressed via an API / Event Resource Link, the latter MUST be chosen.
 */
export interface ApiAndEventResourceLink {
  /**
   * See also: [WADG0001 WebAPI type extension](https://webapi-discovery.github.io/rfcs/rfc0001.html)
   */
  type: (
    | string
    | "api-documentation"
    | "authentication"
    | "client-registration"
    | "console"
    | "payment"
    | "service-level-agreement"
    | "support"
    | "custom"
  ) &
    string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the API or Event Resource Link.
   *
   * The link target SHOULD be absolute and SHOULD be openly accessible.
   * If a relative link is given, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
}
/**
 * Link that can be attached to packages or Open Resource Discovery resources.
 *
 */
export interface Link {
  /**
   * Human readable title of the link.
   *
   * MUST be unique within the collection of links provided.
   */
  title: string;
  /**
   * [URL](https://tools.ietf.org/html/rfc3986) of the link.
   *
   * The link target MUST be absolute and SHOULD be openly accessible.
   */
  url: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   */
  description?: string;
  [k: string]: unknown;
}
/**
 * Contains information about the extensibility of this resource.
 *
 * If applicable, a description and further resources about extending this resource are provided.
 */
export interface Extensible {
  supported: ExtensibilitySupportLevel;
  /**
   * A description about the extensibility capabilities of this resource, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * This description may contain detailed steps on how to extend the resource.
   * Links to external resources can be provided within the description as markdown links.
   *
   * This description MUST be provided if `supported` is set to `manual` or `automatic`.
   */
  description?: string;
}
/**
 * The event resource provides a high-level description of a collection of related Events. More detailed information, such as the event resource definitions, are provided in links in the table below.
 * Which events are considered "related" is up to the implementer. A common practice is to bundle events that are based on the same resource/Business Object. It is also an option to bundle all available events into a single event resource/event catalog.
 * Please note that event resources can be described, but still be [`disabled`](#event-resource_disabled).
 * If the event resource is created or owned by the user or customer of the system or by partners or third parties, it MUST be assigned to dedicated [Packages](#package) that state this ownership via the `vendor` property.
 */
export interface EventResource {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description: string;
  /**
   * Hint for AI consumers (LLMs, agent orchestrators) on how to use or interpret this resource.
   * Intentionally separate from human-facing `description` so both can evolve independently.
   * SHOULD be written in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * For guidance and best practices, see [AI Agents and Protocols](../concepts/ai-agents-and-protocols#ai-hints-on-ord-resources).
   */
  aiHint?: string;
  /**
   * Defines which Package the resource is part of.
   *
   * MUST be a valid reference to a [Package](#package) ORD ID.
   *
   * Every resource MUST be part of one package.
   */
  partOfPackage: string;
  /**
   * Defines which groups the resource is assigned to.
   *
   * The property is optional, but if given the value MUST be an array of valid Group IDs.
   *
   * Groups are a lightweight custom taxonomy concept.
   * They express a "part of" relationship to the chosen group concept.
   * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
   *
   * All resources that share the same group ID assignment are effectively grouped together.
   *
   * **Visibility:** Groups and Group Types may carry a `visibility`. Aggregators and consumers MUST NOT expose
   * group assignments to audiences whose access level exceeds the referenced Group's (or Group Type's) visibility.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  partOfGroups?: string[];
  /**
   * List of references to the Consumption Bundles in this resource belongs to.
   *
   * MUST be a valid reference to a [Consumption Bundle](#consumption-bundle) ORD ID.
   *
   * An API resource SHOULD be associated to one or multiple Consumption Bundles, if it is of direction `inbound` or `mixed`.
   * Some ORD consumer use cases MAY depend on an association to a Consumption Bundle.
   * If none is given, the resource may not appear as it's unknown how it can be consumed.
   *
   * If a resource has no direct incoming consumption characteristics:
   * - MUST NOT assign Consumption Bundle to API or Event resources with `direction`: `outbound` (no inbound consumption)
   * - MUST NOT assign Consumption Bundle if resource is not accessible directly, but only via intermediaries like event brokers or gateways.
   *   - In this case the intermediary SHOULD describe the Consumption Bundle instead (potentially also re-describing the resources as well).
   */
  partOfConsumptionBundles?: ConsumptionBundleReference[];
  /**
   * References the default Consumption Bundle to use for this resource.
   *
   * MUST be a valid reference to a [Consumption Bundle](#consumption-bundle) ORD ID.
   *
   * Can be used by clients to make a deterministic and preferred choice when multiple options are available.
   *
   * The value MUST be an existing option in the corresponding `partOfConsumptionBundles` array.
   */
  defaultConsumptionBundle?: string;
  /**
   * List of products this package and its resources are a part of.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   *
   * `partOfProducts` assigned to a `Package` are inherited by all ORD resources it contains.
   * Resource-level `partOfProducts` assignments MUST be merged with the inherited Package assignments without duplicates.
   *
   * Every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package.
   * Setting `partOfProducts` on the package is the preferred approach, as it propagates automatically to all contained resources.
   *
   * @minItems 0
   */
  partOfProducts?: string[];
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Indicates that the resource serves as interface only and cannot be called directly, similar to the abstract keyword in programming languages like Java.
   *
   * Abstract resources define contracts that other resources can declare compatibility with through the `compatibleWith` property.
   * Abstract resources can be system-owned, authority-owned or system-independent, depending on who governs the interface contract.
   *
   * More details can be found in [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility).
   * See also [Shared Taxonomy, Resources and Contracts](../concepts/shared-resources#abstract-resources-and-compatiblewith) for how abstract contracts relate to shared ORD IDs.
   */
  abstract?: boolean;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * Indicates that this resource is currently not available for consumption at runtime, but could be configured to be so.
   * This can happen either because it has not been setup for use or disabled by an admin / user.
   *
   * If the resource is not available in principle for a particular system instance, e.g. due to lack of entitlement, it MUST not be described in the system-instance-aware perspective.
   *
   * This property can only reflect the knowledge of the described system instance itself.
   * Outside factors for availability can't need to be considered (e.g. network connectivity, middlewares).
   *
   * A disabled resource MAY skip describing its resource definitions.
   *
   */
  disabled?: boolean;
  /**
   * The resource has been introduced in the given [system version](../index.md#system-version).
   * This implies that the resource is only available if the system instance is of at least that system version.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   */
  minSystemVersion?: string;
  /**
   * Optional list of related API Resources.
   *
   * Use this to indicate which APIs implement, expose, or are otherwise related to this entity.
   */
  relatedApiResources?: RelatedAPIResource[];
  /**
   * Optional list of related Event Resources.
   *
   * Use this to indicate which events are emitted, consumed, or otherwise related to this entity.
   */
  relatedEventResources?: RelatedEventResource[];
  /**
   * The deprecation date defines when the resource has been set as deprecated.
   * This is not to be confused with the `sunsetDate` which defines when the resource will be actually sunset, aka. decommissioned / removed / archived.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  deprecationDate?: string;
  /**
   * The sunset date defines when the resource is scheduled to be decommissioned / removed / archived.
   *
   * If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known).
   * Once the sunset date is known and ready to be communicated externally, it MUST be provided here.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  sunsetDate?: string;
  /**
   * The successor resource(s).
   *
   * MUST be a valid reference to an ORD ID.
   *
   * If the `releaseStatus` is set to `deprecated`, `successors` MUST be provided if one exists.
   * If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
   */
  successors?: string[];
  /**
   * Contains changelog entries that summarize changes with special regards to version and releaseStatus
   */
  changelogEntries?: ChangelogEntry[];
  /**
   * List of available machine-readable definitions, which describe the resource in detail.
   * See also [Resource Definitions](../index.md#resource-definitions) for more context.
   *
   * Every entry MUST describe the *same* underlying resource.
   * Different definition `type` values MAY describe different aspects or concerns of the resource,
   * and `purpose` MAY distinguish complementary variants
   * (such as AI-enriched variants or agent-security-permissions views).
   * Entries that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * This list MUST NOT be used to bundle multiple distinct resources under a single ORD resource.
   * Model those as separate ORD resources instead.
   *
   * The entry without a `purpose` value is the primary/default definition for its `(effective type, effective visibility)`;
   * it MAY be provided in multiple equivalent `mediaType` serializations.
   * There SHOULD be a default definition without `purpose` for each `(effective type, effective visibility)` combination
   * (at most one per `mediaType`).
   * Consumers that don't filter by `purpose` MUST fall back to a default entry with the highest `visibility`
   * they are entitled to see, if one is present.
   *
   * To uniquely identify and select a concrete definition entry, the combination of effective `type`
   * (`customType` when `type` is `"custom"`), `mediaType`, effective `visibility` (including inheritance from the resource),
   * and `purpose` (where omitted `purpose` is treated as the absence of a purpose) MUST be unique within the list.
   *
   * It is RECOMMENDED to provide the definitions as they enable machine-readable use cases.
   * If the definitions are added or changed, the `version` MUST be incremented.
   * An ORD aggregator MAY only (re)fetch the definitions again when the `version` was incremented.
   */
  resourceDefinitions?: EventResourceDefinition[];
  /**
   * Declares this EventResource to be a valid implementation of a standardized or shared contract.
   *
   * All implementations of the same implementation standard MAY be treated the same by a consumer.
   * However, there MAY be differences in the access strategy, and compatible customizations by the implementer.
   * The implementation standard MAY define the role of the implementor (producer, consumer, both) and how it is determined.
   *
   * As of now, only custom implementation standards are supported.
   */
  implementationStandard?: (string | "custom") & string;
  /**
   * If the fixed `implementationStandard` values need to be extended, an arbitrary `customImplementationStandard` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `implementationStandard` is set to `custom`.
   */
  customImplementationStandard?: string;
  /**
   * Full description of the custom implementation standard, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * MUST only be provided if `implementationStandard` is set to `custom`.
   *
   * SHOULD contain documentation and links that describe the used standard.
   */
  customImplementationStandardDescription?: string;
  /**
   * A reference to the interface (event contract) and its maximum version that this event implements. Even if the interface contract evolves compatible, this resource will not be compatible with versions beyond the specified one.
   *
   * Serves as a declaration of compatible implementation of event contract, effectively functioning as an "implementationOf" relationship. The data that compatible events return follow the same schema, but itself can be different.
   * This means that if one event is returning 1 record for a dedicated request, a compatible event could return multiple and different records, as long as they adhere to the same schema.
   *
   * All events that share the same `compatibleWith` value MAY be treated the same or similar by a consumer client.
   *
   * More details can be found in [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility).
   */
  compatibleWith?: EventCompatibility[];
  /**
   * Contains typically the organization that is responsible in the sense of RACI matrix for this ORD resource. This includes support and feature requests. It is maintained as correlation id to for example support components.
   */
  responsible?: string;
  /**
   * Describes mappings between the API Models of the described resource to the underlying, conceptual entity types.
   */
  entityTypeMappings?: EntityTypeMapping[];
  /**
   * Optional list of [entity types](#entity-type) that are exposed by the resource.
   *
   * This replaces `entityTypeMappings`. If both is given, the `exposedEntityTypes` wins.
   *
   * MUST be a valid reference to an [EntityType](#entity-type) ORD ID.
   */
  exposedEntityTypes?: ExposedEntityType[];
  /**
   * Links with semantic meaning that are specific to event resources.
   *
   * If applicable, `eventResourceLinks` MUST be used instead of generic `links`.
   */
  eventResourceLinks?: ApiAndEventResourceLink[];
  /**
   * Generic Links with arbitrary meaning and content.
   */
  links?: Link[];
  extensible?: Extensible;
  /**
   * List of countries that the Package resources are applicable to.
   *
   * MUST be expressed as an array of country codes according to [IES ISO-3166 ALPHA-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).
   *
   * `countries` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  countries?: string[];
  /**
   * List of line of business tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `lineOfBusiness` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  lineOfBusiness?: ((
    | string
    | "Asset Management"
    | "Commerce"
    | "Finance"
    | "Human Resources"
    | "Manufacturing"
    | "Marketing"
    | "R&D Engineering"
    | "Sales"
    | "Service"
    | "Sourcing and Procurement"
    | "Strategy, Compliance, and Governance"
    | "Supply Chain"
    | "Sustainability"
    | "Metering"
    | "Grid Operations and Maintenance"
    | "Plant Operations and Maintenance"
    | "Maintenance and Engineering"
  ) &
    string)[];
  /**
   * List of industry tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `industry` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  industry?: ((
    | string
    | "Aerospace and Defense"
    | "Agribusiness"
    | "Automotive"
    | "Banking"
    | "Building Materials"
    | "Chemicals"
    | "Consumer Industries"
    | "Consumer Products"
    | "Defense and Security"
    | "Discrete Industries"
    | "Energy and Natural Resources"
    | "Engineering Construction and Operations"
    | "Fashion"
    | "Financial Services"
    | "Future Cities"
    | "Healthcare"
    | "High Tech"
    | "Higher Education and Research"
    | "Industrial Machinery and Components"
    | "Insurance"
    | "Life Sciences"
    | "Media"
    | "Mill Products"
    | "Mining"
    | "Oil and Gas"
    | "Professional Services"
    | "Public Sector"
    | "Public Services"
    | "Real Estate"
    | "Retail"
    | "Service Industries"
    | "Sports and Entertainment"
    | "Telecommunications"
    | "Travel and Transportation"
    | "Utilities"
    | "Wholesale Distribution"
  ) &
    string)[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * The [policy level](../../spec-extensions/policy-levels/) (aka. compliance level) that the described resources need to be compliant with.
   * Depending on the chosen policy level, additional expectations and validations rules will be applied.
   *
   * The policy level can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   */
  policyLevel?: (string | "none" | "custom") & string;
  /**
   * If the fixed `policyLevel` values need to be extended, an arbitrary `customPolicyLevel` can be provided.
   * The policy level is inherited from packages to resources they contain, but can be overwritten at resource level.
   *
   * MUST only be provided if `policyLevel` is set to `custom`.
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  customPolicyLevel?: string;
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * Defines whether this ORD resource is **system-instance-aware**.
   * This is the case when the referenced resource definitions are potentially different between **system instances**.
   *
   * If this behavior applies, `systemInstanceAware` MUST be set to true.
   * An ORD aggregator MUST then fetch the referenced resource definitions for _each_ **system instance** individually.
   *
   * This concept is now **deprecated** in favor of the more explicit `perspective` attribute.
   * All resources that are system-instance-aware should ideally be put into a dedicated ORD document with `perspective`: `system-instance`.
   *
   * For more details, see [perspectives concept page](../concepts/perspectives.md) or the [specification section](../index.md#perspectives).
   */
  systemInstanceAware?: boolean;
}
/**
 * Link and categorization of a machine-readable event definition.
 * For example, AsyncAPI or OpenAPI with callbacks, etc.
 */
export interface EventResourceDefinition {
  /**
   * Type of the event resource definition
   */
  type: (string | "asyncapi-v2" | "sap-csn-interop-effective-v1" | "ord:overlay:v1" | "custom") & string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   *
   * Entries in a definitions list that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * For example, an OpenAPI 3 definition MAY be provided in both `application/json` and `text/yaml` with equivalent content.
   *
   * If no Media Type is registered for the referenced file,
   * `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   */
  mediaType: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the resource definition file.
   *
   * It is RECOMMENDED to provide a relative URL.
   * If relative, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
  /**
   * List of supported access strategies for retrieving metadata from the ORD provider.
   * An ORD Consumer/ORD Aggregator MAY choose any of the strategies.
   *
   * The access strategies only apply to the metadata access and not the actual API access.
   * The actual access to the APIs for clients is described via Consumption Bundles.
   *
   * If this property is not provided, the definition URL will be available through the same access strategy as this ORD document.
   * It is RECOMMENDED anyway that the attached metadata definitions are available with the same access strategies, to simplify the aggregator crawling process.
   *
   * @minItems 1
   */
  accessStrategies?: [MetadataDefinitionAccessStrategy, ...MetadataDefinitionAccessStrategy[]];
  /**
   * The visibility states who is allowed to "see" and access the resource definition, in case it differs from the resource visibility.
   *
   * If not given, the resource definition has the same visibility as the resource it describes.
   * The visibility of a resource definition MUST be lower (more restrictive) than the visibility of the resource it describes.
   * E.g. a public resource can have metadata definitions that are internal only. An internal resource can't declare to have a public metadata definition.
   *
   * This makes it also possible to provide both a public and an internal metadata description of the resource,
   * in case that some metadata must only be made accessible to internal consumers.
   */
  visibility?: "public" | "internal" | "private";
  /**
   * Marks a definition entry as a *complementary* variant intended for a specific purpose, aspect, or concern
   * (for example, an AI-enriched variant or an agent-security-permissions view).
   * All entries in the definitions list, with or without `purpose`, MUST describe the same
   * underlying resource; see the list property for the full modelling rules.
   *
   * Together with effective `type` (`customType` when `type` is `"custom"`), `mediaType`, and effective `visibility`,
   * `purpose` forms the uniqueness and selection key for entries in the definitions list.
   *
   * MUST be a valid [Concept ID](../concepts/identifiers.md#concept-id). The `ord:` namespace is reserved for
   * values standardized by the ORD specification itself; custom values MUST use a vendor- or
   * product-specific namespace prefix (e.g. `foo.bar:my-purpose`).
   */
  purpose?: (string | "ord:ai-enrichment" | "ord:agent-security-permissions") & string;
}
/**
 * Describes the compatibility of the Event with other Events. This can be used to express that an Event is compatible with another Event version.
 */
export interface EventCompatibility {
  /**
   * ORD ID of the EventResource that serves as contract that this resource is compatible with.
   *
   * MUST be a valid reference to an (usually external) [Event Resource](#event-resource) ORD ID.
   */
  ordId: string;
  /**
   * Specifies the maximum version of the interface contract that this resource is compatible with. This is the version, that the resource fully implements and supports.
   *
   * Even if the interface contract evolves compatible, this resource will not be compatible with versions beyond the specified one. It is important to consider, given the example of an event version 1.0, that has the fields A and B. Being compatible with version 1.0 means to have exactly the fields A and B and potential tenant specific extensions in a dedicated namespace.
   * If an event contract changes to version 1.1 compatible by adding field C, the event declaring compatibility towards 1.0, will miss field C. Only if adopting the contract of 1.1 with having fields A, B, and C, such an event is also
   * compatible with version 1.1 of the contract. However, a client relying on version 1.0 of the contract, can still work with the event being compatible with version 1.1 of the contract.
   *
   * Following the [Semantic Versioning 2.0.0](https://semver.org/) standard, patch versions (x.y.Z) must not have impact on the schema/contract. Therefore, the maxVersion are only the major.minor parts of a semantic version.
   */
  maxVersion: string;
}
/**
 * An [**Entity Type**](../concepts/grouping-and-bundling#entity-type) describes either a business concept / term or an underlying conceptual model (e.g. a business object / domain model).
 * Entity Types can be related to API & Event resources, Data Products and other Entity Types, connecting exposed resources to business semantics.
 *
 * To learn more about the concept, see [Entity Type](../concepts/grouping-and-bundling#entity-type) and [Ontologies and Entity Types](../concepts/ontologies.md).
 */
export interface EntityType {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription?: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * Hint for AI consumers (LLMs, agent orchestrators) on how to use or interpret this resource.
   * Intentionally separate from human-facing `description` so both can evolve independently.
   * SHOULD be written in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * For guidance and best practices, see [AI Agents and Protocols](../concepts/ai-agents-and-protocols#ai-hints-on-ord-resources).
   */
  aiHint?: string;
  /**
   * Defines which Package the resource is part of.
   *
   * MUST be a valid reference to a [Package](#package) ORD ID.
   *
   * Every resource MUST be part of one package.
   */
  partOfPackage: string;
  /**
   * Defines which groups the resource is assigned to.
   *
   * The property is optional, but if given the value MUST be an array of valid Group IDs.
   *
   * Groups are a lightweight custom taxonomy concept.
   * They express a "part of" relationship to the chosen group concept.
   * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
   *
   * All resources that share the same group ID assignment are effectively grouped together.
   *
   * **Visibility:** Groups and Group Types may carry a `visibility`. Aggregators and consumers MUST NOT expose
   * group assignments to audiences whose access level exceeds the referenced Group's (or Group Type's) visibility.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  partOfGroups?: string[];
  /**
   * List of products this package and its resources are a part of.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   *
   * `partOfProducts` assigned to a `Package` are inherited by all ORD resources it contains.
   * Resource-level `partOfProducts` assignments MUST be merged with the inherited Package assignments without duplicates.
   *
   * Every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package.
   * Setting `partOfProducts` on the package is the preferred approach, as it propagates automatically to all contained resources.
   *
   * @minItems 0
   */
  partOfProducts?: string[];
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * The deprecation date defines when the resource has been set as deprecated.
   * This is not to be confused with the `sunsetDate` which defines when the resource will be actually sunset, aka. decommissioned / removed / archived.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  deprecationDate?: string;
  /**
   * The sunset date defines when the resource is scheduled to be decommissioned / removed / archived.
   *
   * If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known).
   * Once the sunset date is known and ready to be communicated externally, it MUST be provided here.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  sunsetDate?: string;
  /**
   * The successor resource(s).
   *
   * MUST be a valid reference to an ORD ID.
   *
   * If the `releaseStatus` is set to `deprecated`, `successors` MUST be provided if one exists.
   * If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
   */
  successors?: string[];
  /**
   * Contains changelog entries that summarize changes with special regards to version and releaseStatus
   */
  changelogEntries?: ChangelogEntry[];
  /**
   * Defining the abstraction level of the entity type using the DDD terminology.
   *
   * In Domain-Driven Design, there is a concept of domain entities and aggregates.
   * There are root entities which may contain further sub entities by composition.
   * The complete "package" is then called an aggregate, which gets its name and identity from the root entity.
   * An aggregate is a cluster of domain objects that can be treated as a single unit.
   * The root is the entity that is referenced from outside the aggregate. There must be only one root per aggregate.
   * The root ensures the integrity of the aggregate. A sub entity is any other non-root entity in the aggregate.
   *
   * Source, see [Martin Fowler on DDD Aggregate](https://martinfowler.com/bliki/DDD_Aggregate.html)
   */
  level: "aggregate" | "root-entity" | "sub-entity";
  /**
   * States that this Entity Type is related to another Entity Type.
   *
   * Usually this happens if there are similar conceptual entity types across different namespaces.
   */
  relatedEntityTypes?: RelatedEntityType[];
  /**
   * List of available machine-readable definitions that describe the entity type's internal model in detail.
   * See also [Resource Definitions](../index.md#resource-definitions) for more context.
   *
   * Every entry MUST describe the *same* underlying Entity Type.
   * Different definition `type` values MAY describe different aspects or concerns of the Entity Type,
   * and `purpose` MAY distinguish complementary variants
   * (such as AI-enriched variants or agent-security-permissions views).
   * Entries that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * This list MUST NOT be used to bundle multiple distinct Entity Types under a single ORD resource.
   *
   * The entry without a `purpose` value is the primary/default definition for its `(type, visibility)`;
   * it MAY be provided in multiple equivalent `mediaType` serializations.
   * There SHOULD be a default definition without `purpose` for each `(type, visibility)` combination
   * (at most one per `mediaType`).
   * Consumers that don't filter by `purpose` MUST fall back to a default entry with the highest `visibility`
   * they are entitled to see, if one is present.
   *
   * To uniquely identify and select a concrete definition entry, the combination of `type`, `mediaType`,
   * `visibility`, and `purpose` (where omitted `purpose` is treated as the absence of a purpose)
   * MUST be unique within the list.
   */
  definitions?: EntityTypeDefinition[];
  /**
   * Generic Links with arbitrary meaning and content.
   */
  links?: Link[];
  extensible?: Extensible;
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * The [policy level](../../spec-extensions/policy-levels/) (aka. compliance level) that the described resources need to be compliant with.
   * Depending on the chosen policy level, additional expectations and validations rules will be applied.
   *
   * The policy level can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   */
  policyLevel?: (string | "none" | "custom") & string;
  /**
   * If the fixed `policyLevel` values need to be extended, an arbitrary `customPolicyLevel` can be provided.
   * The policy level is inherited from packages to resources they contain, but can be overwritten at resource level.
   *
   * MUST only be provided if `policyLevel` is set to `custom`.
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  customPolicyLevel?: string;
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * Defines whether this ORD resource is **system-instance-aware**.
   * This is the case when the referenced resource definitions are potentially different between **system instances**.
   *
   * If this behavior applies, `systemInstanceAware` MUST be set to true.
   * An ORD aggregator MUST then fetch the referenced resource definitions for _each_ **system instance** individually.
   *
   * This concept is now **deprecated** in favor of the more explicit `perspective` attribute.
   * All resources that are system-instance-aware should ideally be put into a dedicated ORD document with `perspective`: `system-instance`.
   *
   * For more details, see [perspectives concept page](../concepts/perspectives.md) or the [specification section](../index.md#perspectives).
   */
  systemInstanceAware?: boolean;
}
/**
 * Defines the relation between Entity Types (via its ORD ID).
 */
export interface RelatedEntityType {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Optional type of the relationship, which defines a stricter semantic what the relationship implies.
   *
   * If not provided, the relationship type has no semantics, it's "related somehow".
   *
   * MUST be a valid [Concept ID](../concepts/identifiers.md#concept-id).
   */
  relationType?: (string | "part-of" | "can-share-identity") & string;
}
/**
 * Machine-readable definition that describes the entity type's internal model structure.
 *
 * Entity Type definitions represent an internal implementation detail - the underlying domain model of your application.
 * This can be used to describe a shared internal model multiple APIs and Events are based on.
 * However, interaction with the actual data happens through API Resources or Event Resources that expose these entity types with a defined interface and contract.
 *
 * All entries MUST describe the same Entity Type.
 * Different definition `type` values MAY describe different aspects or concerns, and `purpose` MAY distinguish complementary variants.
 * Entries that differ only in `mediaType` MUST convey semantically equivalent content; only the serialization format differs.
 * See `EntityType.definitions` for the uniqueness and default-selection rules.
 *
 * **Why Entity Types are private by default**: Since entity type definitions are internal implementation details, they SHOULD be marked as `private` visibility by default.
 *
 * **Finding related APIs**: To discover which APIs expose a particular Entity Type, check the API Resource's `relatedEntityTypes` property.
 */
export interface EntityTypeDefinition {
  /**
   * Type of the entity type resource definition.
   *
   * MUST be either:
   * - any valid [Specification ID](../concepts/identifiers.md#specification-id), or
   * - one of the pre-defined values listed below.
   */
  type: (string | "sap-csn-interop-effective-v1") & string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   *
   * Entries in a definitions list that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * For example, an OpenAPI 3 definition MAY be provided in both `application/json` and `text/yaml` with equivalent content.
   *
   * If no Media Type is registered for the referenced file,
   * `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   */
  mediaType: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the resource definition file.
   *
   * It is RECOMMENDED to provide a relative URL.
   * If relative, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
  /**
   * List of supported access strategies for retrieving metadata from the ORD provider.
   * An ORD Consumer/ORD Aggregator MAY choose any of the strategies.
   *
   * The access strategies only apply to the metadata access and not the actual API access.
   * The actual access to the APIs for clients is described via Consumption Bundles.
   *
   * If this property is not provided, the definition URL will be available through the same access strategy as this ORD document.
   * It is RECOMMENDED anyway that the attached metadata definitions are available with the same access strategies, to simplify the aggregator crawling process.
   *
   * @minItems 1
   */
  accessStrategies?: [MetadataDefinitionAccessStrategy, ...MetadataDefinitionAccessStrategy[]];
  /**
   * Who is allowed to access the entity type definition. Defaults to `private`.
   *
   * Entity Type definitions are internal implementation details and SHOULD remain `private` by default.
   * Consumers interact with the data through related API Resources, not the internal model directly.
   *
   * The visibility MUST be equal to or more restrictive than the Entity Type resource's visibility.
   *
   * Only use `public` visibility when the internal model definition itself needs open access for standardization or documentation purposes.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Marks a definition entry as a *complementary* variant intended for a specific purpose, aspect, or concern
   * (for example, an AI-enriched variant or an agent-security-permissions view).
   * All entries in the definitions list, with or without `purpose`, MUST describe the same
   * underlying resource; see the list property for the full modelling rules.
   *
   * Together with effective `type` (`customType` when `type` is `"custom"`), `mediaType`, and effective `visibility`,
   * `purpose` forms the uniqueness and selection key for entries in the definitions list.
   *
   * MUST be a valid [Concept ID](../concepts/identifiers.md#concept-id). The `ord:` namespace is reserved for
   * values standardized by the ORD specification itself; custom values MUST use a vendor- or
   * product-specific namespace prefix (e.g. `foo.bar:my-purpose`).
   */
  purpose?: (string | "ord:ai-enrichment" | "ord:agent-security-permissions") & string;
}
/**
 * Capabilities can be used to describe use case specific capabilities, most notably supported features or additional information (like configuration) that needs to be understood from outside.
 * This is a generic ORD concept that aims to cover many different capability discovery use cases that would otherwise need be implemented as individual service provider interfaces (SPIs).
 * To avoid accidental ORD ID collisions between capabilities of different types, publishers are RECOMMENDED to include the capability type in the ORD ID.
 * The type can be represented either as a sub-context namespace, for example `foo.bar.skill:capability:disputeSummarization:v1`, or as a suffix in the local identifier, for example `foo.bar:capability:disputeSummarizationSkill:v1`.
 *
 * If a capability needs to expose more information than possible with generic capability properties, a custom capability definition can be defined and referenced in ORD.
 * This is the same idea and mechanism as with API resources and their resource definition formats.
 */
export interface Capability {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Type of the Capability
   */
  type: (string | "agent-skill" | "agent-plugin" | "sap.mdo:mdi-capability:v1" | "workflow" | "ontology" | "custom") &
    string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription?: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * Hint for AI consumers (LLMs, agent orchestrators) on how to use or interpret this resource.
   * Intentionally separate from human-facing `description` so both can evolve independently.
   * SHOULD be written in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * For guidance and best practices, see [AI Agents and Protocols](../concepts/ai-agents-and-protocols#ai-hints-on-ord-resources).
   */
  aiHint?: string;
  /**
   * Defines which Package the resource is part of.
   *
   * MUST be a valid reference to a [Package](#package) ORD ID.
   *
   * Every resource MUST be part of one package.
   */
  partOfPackage: string;
  /**
   * Defines which groups the resource is assigned to.
   *
   * The property is optional, but if given the value MUST be an array of valid Group IDs.
   *
   * Groups are a lightweight custom taxonomy concept.
   * They express a "part of" relationship to the chosen group concept.
   * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
   *
   * All resources that share the same group ID assignment are effectively grouped together.
   *
   * **Visibility:** Groups and Group Types may carry a `visibility`. Aggregators and consumers MUST NOT expose
   * group assignments to audiences whose access level exceeds the referenced Group's (or Group Type's) visibility.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  partOfGroups?: string[];
  /**
   * List of products this package and its resources are a part of.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   *
   * `partOfProducts` assigned to a `Package` are inherited by all ORD resources it contains.
   * Resource-level `partOfProducts` assignments MUST be merged with the inherited Package assignments without duplicates.
   *
   * Every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package.
   * Setting `partOfProducts` on the package is the preferred approach, as it propagates automatically to all contained resources.
   *
   * @minItems 0
   */
  partOfProducts?: string[];
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * Indicates that this resource is currently not available for consumption at runtime, but could be configured to be so.
   * This can happen either because it has not been setup for use or disabled by an admin / user.
   *
   * If the resource is not available in principle for a particular system instance, e.g. due to lack of entitlement, it MUST not be described in the system-instance-aware perspective.
   *
   * This property can only reflect the knowledge of the described system instance itself.
   * Outside factors for availability can't need to be considered (e.g. network connectivity, middlewares).
   *
   * A disabled resource MAY skip describing its resource definitions.
   *
   */
  disabled?: boolean;
  /**
   * The resource has been introduced in the given [system version](../index.md#system-version).
   * This implies that the resource is only available if the system instance is of at least that system version.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   */
  minSystemVersion?: string;
  /**
   * Contains typically the organization that is responsible in the sense of RACI matrix for this ORD resource. This includes support and feature requests. It is maintained as correlation id to for example support components.
   */
  responsible?: string;
  /**
   * The deprecation date defines when the resource has been set as deprecated.
   * This is not to be confused with the `sunsetDate` which defines when the resource will be actually sunset, aka. decommissioned / removed / archived.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  deprecationDate?: string;
  /**
   * The sunset date defines when the resource is scheduled to be decommissioned / removed / archived.
   *
   * If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known).
   * Once the sunset date is known and ready to be communicated externally, it MUST be provided here.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  sunsetDate?: string;
  /**
   * The successor resource(s).
   *
   * MUST be a valid reference to an ORD ID.
   *
   * If the `releaseStatus` is set to `deprecated`, `successors` MUST be provided if one exists.
   * If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
   */
  successors?: string[];
  /**
   * Contains changelog entries that summarize changes with special regards to version and releaseStatus
   */
  changelogEntries?: ChangelogEntry[];
  /**
   * Optional list of related EntityType Resources.
   * MUST be a valid reference to an [EntityType Resource](#entity-type) ORD ID.
   */
  relatedEntityTypes?: string[];
  /**
   * Optional list of related API Resources.
   *
   * Use this to indicate which APIs implement, expose, or are otherwise related to this entity.
   */
  relatedApiResources?: RelatedAPIResource[];
  /**
   * Optional list of related Event Resources.
   *
   * Use this to indicate which events are emitted, consumed, or otherwise related to this entity.
   */
  relatedEventResources?: RelatedEventResource[];
  /**
   * Optional list of related Capabilities.
   *
   * Use this to indicate dependencies, extensions, or other relationships between capabilities.
   */
  relatedCapabilities?: RelatedCapability[];
  /**
   * Optional list of integration dependencies that the capability relies on.
   *
   * This is particularly useful for capabilities of type `agent-skill` or `agent-plugin`, which may require access to API Resources, Event Resources, or other Capabilities to function.
   * The mechanism is the same as for [Agents](#agent), and the direct analogue of `inputPorts` on [Data Products](#data-product): the artifact itself declares what it needs to run.
   * Runtime-specific connector configuration, credentials, guardrails, provisioning, and activation behavior remain outside this definition.
   *
   * MUST be a valid reference to an [Integration Dependency](#integration-dependency) ORD ID.
   */
  integrationDependencies?: string[];
  /**
   * List of available machine-readable definitions, which describe the resource in detail.
   * See also [Resource Definitions](../index.md#resource-definitions) for more context.
   *
   * Every entry MUST describe the *same* underlying resource.
   * Different definition `type` values MAY describe different aspects or concerns of the resource,
   * and `purpose` MAY distinguish complementary variants
   * (such as AI-enriched variants or agent-security-permissions views).
   * Entries that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * This list MUST NOT be used to bundle multiple distinct resources under a single ORD resource.
   * Model those as separate ORD resources instead.
   *
   * The entry without a `purpose` value is the primary/default definition for its `(effective type, effective visibility)`;
   * it MAY be provided in multiple equivalent `mediaType` serializations.
   * There SHOULD be a default definition without `purpose` for each `(effective type, effective visibility)` combination
   * (at most one per `mediaType`).
   * Consumers that don't filter by `purpose` MUST fall back to a default entry with the highest `visibility`
   * they are entitled to see, if one is present.
   *
   * To uniquely identify and select a concrete definition entry, the combination of effective `type`
   * (`customType` when `type` is `"custom"`), `mediaType`, effective `visibility` (including inheritance from the resource),
   * and `purpose` (where omitted `purpose` is treated as the absence of a purpose) MUST be unique within the list.
   *
   * It is RECOMMENDED to provide the definitions as they enable machine-readable use cases.
   * If the definitions are added or changed, the `version` MUST be incremented.
   * An ORD aggregator MAY only (re)fetch the definitions again when the `version` was incremented.
   */
  definitions?: CapabilityDefinition[];
  /**
   * Generic Links with arbitrary meaning and content.
   */
  links?: Link[];
  extensible?: Extensible;
  /**
   * List of countries that the Package resources are applicable to.
   *
   * MUST be expressed as an array of country codes according to [IES ISO-3166 ALPHA-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).
   *
   * `countries` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  countries?: string[];
  /**
   * List of line of business tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `lineOfBusiness` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  lineOfBusiness?: ((
    | string
    | "Asset Management"
    | "Commerce"
    | "Finance"
    | "Human Resources"
    | "Manufacturing"
    | "Marketing"
    | "R&D Engineering"
    | "Sales"
    | "Service"
    | "Sourcing and Procurement"
    | "Strategy, Compliance, and Governance"
    | "Supply Chain"
    | "Sustainability"
    | "Metering"
    | "Grid Operations and Maintenance"
    | "Plant Operations and Maintenance"
    | "Maintenance and Engineering"
  ) &
    string)[];
  /**
   * List of industry tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `industry` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  industry?: ((
    | string
    | "Aerospace and Defense"
    | "Agribusiness"
    | "Automotive"
    | "Banking"
    | "Building Materials"
    | "Chemicals"
    | "Consumer Industries"
    | "Consumer Products"
    | "Defense and Security"
    | "Discrete Industries"
    | "Energy and Natural Resources"
    | "Engineering Construction and Operations"
    | "Fashion"
    | "Financial Services"
    | "Future Cities"
    | "Healthcare"
    | "High Tech"
    | "Higher Education and Research"
    | "Industrial Machinery and Components"
    | "Insurance"
    | "Life Sciences"
    | "Media"
    | "Mill Products"
    | "Mining"
    | "Oil and Gas"
    | "Professional Services"
    | "Public Sector"
    | "Public Services"
    | "Real Estate"
    | "Retail"
    | "Service Industries"
    | "Sports and Entertainment"
    | "Telecommunications"
    | "Travel and Transportation"
    | "Utilities"
    | "Wholesale Distribution"
  ) &
    string)[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * Defines whether this ORD resource is **system-instance-aware**.
   * This is the case when the referenced resource definitions are potentially different between **system instances**.
   *
   * If this behavior applies, `systemInstanceAware` MUST be set to true.
   * An ORD aggregator MUST then fetch the referenced resource definitions for _each_ **system instance** individually.
   *
   * This concept is now **deprecated** in favor of the more explicit `perspective` attribute.
   * All resources that are system-instance-aware should ideally be put into a dedicated ORD document with `perspective`: `system-instance`.
   *
   * For more details, see [perspectives concept page](../concepts/perspectives.md) or the [specification section](../index.md#perspectives).
   */
  systemInstanceAware?: boolean;
}
/**
 * Defines a relation to another Capability (via its ORD ID).
 */
export interface RelatedCapability {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Optional type of the relationship as a [Concept ID](../concepts/identifiers.md#concept-id).
   *
   * Defines the semantic meaning of the relationship.
   * If not provided, the relationship has no specific semantics ("related somehow").
   */
  relationType?: string;
}
/**
 * Link and categorization of a machine-readable capability definition.
 */
export interface CapabilityDefinition {
  /**
   * Type of the capability resource definition
   */
  type: (
    | string
    | "agent-skill-zip"
    | "agent-plugin-zip"
    | "sap.mdo:mdi-capability-definition:v1"
    | "arazzo-v1"
    | "rdf-v1.1"
    | "rdfs-v1.1"
    | "owl-v2"
    | "shacl-v1.0"
    | "linkml"
    | "ossie-ontology"
    | "sap-csn-interop-effective-v1"
    | "custom"
  ) &
    string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   * The same definition can be published in several serializations, with one definition entry per `mediaType`.
   *
   * The `mediaType` MUST match the definition `type`:
   * `rdf-v1.1`, `rdfs-v1.1`, `owl-v2`, and `shacl-v1.0` MUST use an RDF 1.1 serialization, which SHOULD be `text/turtle`, `application/ld+json`, or `application/rdf+xml`.
   * `linkml` and `ossie-ontology` MUST use `application/yaml` or `application/json`.
   * `sap-csn-interop-effective-v1` and `sap.mdo:mdi-capability-definition:v1` MUST use `application/json`.
   * `arazzo-v1` MUST use `application/json` or `application/yaml`.
   * `agent-skill-zip` and `agent-plugin-zip` MUST use `application/zip`.
   *
   * If no Media Type is registered for the referenced file,
   * `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   *
   */
  mediaType: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the resource definition file.
   *
   * It is RECOMMENDED to provide a relative URL.
   * If relative, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
  /**
   * List of supported access strategies for retrieving metadata from the ORD provider.
   * An ORD Consumer/ORD Aggregator MAY choose any of the strategies.
   *
   * The access strategies only apply to the metadata access and not the actual API access.
   * The actual access to the APIs for clients is described via Consumption Bundles.
   *
   * If this property is not provided, the definition URL will be available through the same access strategy as this ORD document.
   * It is RECOMMENDED anyway that the attached metadata definitions are available with the same access strategies, to simplify the aggregator crawling process.
   *
   * @minItems 1
   */
  accessStrategies?: [MetadataDefinitionAccessStrategy, ...MetadataDefinitionAccessStrategy[]];
  /**
   * The visibility states who is allowed to "see" and access the resource definition, in case it differs from the resource visibility.
   *
   * If not given, the resource definition has the same visibility as the resource it describes.
   * The visibility of a resource definition MUST be lower (more restrictive) than the visibility of the resource it describes.
   * E.g. a public resource can have metadata definitions that are internal only. An internal resource can't declare to have a public metadata definition.
   *
   * This makes it also possible to provide both a public and an internal metadata description of the resource,
   * in case that some metadata must only be made accessible to internal consumers.
   */
  visibility?: "public" | "internal" | "private";
  /**
   * Marks a definition entry as a *complementary* variant intended for a specific purpose, aspect, or concern
   * (for example, an AI-enriched variant or an agent-security-permissions view).
   * All entries in the definitions list, with or without `purpose`, MUST describe the same
   * underlying resource; see the list property for the full modelling rules.
   *
   * Together with effective `type` (`customType` when `type` is `"custom"`), `mediaType`, and effective `visibility`,
   * `purpose` forms the uniqueness and selection key for entries in the definitions list.
   *
   * MUST be a valid [Concept ID](../concepts/identifiers.md#concept-id). The `ord:` namespace is reserved for
   * values standardized by the ORD specification itself; custom values MUST use a vendor- or
   * product-specific namespace prefix (e.g. `foo.bar:my-purpose`).
   */
  purpose?: (string | "ord:ai-enrichment" | "ord:agent-security-permissions") & string;
}
/**
 * A [Data Product](../concepts/data-product) is a data set exposed for consumption outside the boundaries of the producing application via APIs and described by high quality metadata that can be accessed through the [ORD Aggregator](../../spec-v1/index.md#ord-aggregator).
 *
 * Please note that this concept is in beta, see [Data Product - Current Status](../concepts/data-product#current-status).
 */
export interface DataProduct {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description: string;
  /**
   * Hint for AI consumers (LLMs, agent orchestrators) on how to use or interpret this resource.
   * Intentionally separate from human-facing `description` so both can evolve independently.
   * SHOULD be written in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * For guidance and best practices, see [AI Agents and Protocols](../concepts/ai-agents-and-protocols#ai-hints-on-ord-resources).
   */
  aiHint?: string;
  /**
   * Defines which Package the resource is part of.
   *
   * MUST be a valid reference to a [Package](#package) ORD ID.
   *
   * Every resource MUST be part of one package.
   */
  partOfPackage: string;
  /**
   * Defines which groups the resource is assigned to.
   *
   * The property is optional, but if given the value MUST be an array of valid Group IDs.
   *
   * Groups are a lightweight custom taxonomy concept.
   * They express a "part of" relationship to the chosen group concept.
   * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
   *
   * All resources that share the same group ID assignment are effectively grouped together.
   *
   * **Visibility:** Groups and Group Types may carry a `visibility`. Aggregators and consumers MUST NOT expose
   * group assignments to audiences whose access level exceeds the referenced Group's (or Group Type's) visibility.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  partOfGroups?: string[];
  /**
   * List of products this Data Product is a part of or is related to, its e.g. data source systems.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   *
   * `partOfProducts` assigned to a `Package` are inherited by all ORD resources it contains.
   * Resource-level `partOfProducts` assignments MUST be merged with the inherited Package assignments without duplicates.
   *
   * Every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package.
   * Setting `partOfProducts` on the package is the preferred approach, as it propagates automatically to all contained resources.
   *
   * @minItems 0
   */
  partOfProducts?: string[];
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * The visibility/exposure of the data product. A public data product might have private APIs for trusted consumers therefore the having the property on data product
   */
  visibility: "public" | "internal" | "private";
  /**
   * The `releaseStatus` specifies the stability towards incompatible changes in the future.
   * In the context of data products, it it covers only properties on the data product level.
   * APIs that are part of the input and output ports have their own independent `releaseStatus` and `version`.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * Indicates that this resource is currently not available for consumption at runtime, but could be configured to be so.
   * This can happen either because it has not been setup for use or disabled by an admin / user.
   *
   * If the resource is not available in principle for a particular system instance, e.g. due to lack of entitlement, it MUST not be described in the system-instance-aware perspective.
   *
   * This property can only reflect the knowledge of the described system instance itself.
   * Outside factors for availability can't need to be considered (e.g. network connectivity, middlewares).
   *
   * A disabled resource MAY skip describing its resource definitions.
   *
   */
  disabled?: boolean;
  /**
   * Indicates that the data product serves as interface only. All output ports MUST be marked as abstract.
   *
   * Implementations of this data product MUST declare compatible with on their specific output port resources as consumption of data products happens through the output ports.
   */
  abstract?: boolean;
  /**
   * The resource has been introduced in the given [system version](../index.md#system-version).
   * This implies that the resource is only available if the system instance is of at least that system version.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   */
  minSystemVersion?: string;
  /**
   * Lifecycle status of the Data Product as a whole.
   *
   * MUST be provided when describing the system-instance-aware (run-time) perspective.
   * SHOULD NOT be provided in static (design-time) perspective. Static aggregators MUST ignore this property.
   */
  lifecycleStatus?:
    | "inactive"
    | "provisioning"
    | "provisioning-error"
    | "data-loading"
    | "data-loading-error"
    | "active"
    | "active-with-errors"
    | "deprovisioning"
    | "deprovisioning-error";
  /**
   * The deprecation date defines when the resource has been set as deprecated.
   * This is not to be confused with the `sunsetDate` which defines when the resource will be actually sunset, aka. decommissioned / removed / archived.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  deprecationDate?: string;
  /**
   * The sunset date defines when the resource is scheduled to be decommissioned / removed / archived.
   *
   * If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known).
   * Once the sunset date is known and ready to be communicated externally, it MUST be provided here.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  sunsetDate?: string;
  /**
   * The successor resource(s).
   *
   * MUST be a valid reference to an ORD ID.
   *
   * If the `releaseStatus` is set to `deprecated`, `successors` MUST be provided if one exists.
   * If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
   */
  successors?: string[];
  /**
   * Contains changelog entries that summarize changes with special regards to version and releaseStatus
   */
  changelogEntries?: ChangelogEntry[];
  /**
   * Type of the data product. Based on the type some properties of a data product may become optional/mandatory.
   */
  type: "primary" | "derived";
  /**
   * Category of the data-set within data product. Based on its definition, a data product is a "data set" - which can include on the values below.
   * Based on the type some properties of a data product may become optional/mandatory.
   * Consumers might still do analytics on business object like data products.
   */
  category: (string | "business-object" | "analytical" | "other") & string;
  /**
   * Aggregated list of entity types that are at least partially exposed by the data product. Detailed mapping can be found on the output port schema level.
   */
  entityTypes?: string[];
  /**
   * Optional list of related Data Products.
   *
   * Use this to indicate which other Data Products are associated with this Data Product.
   * The optional `relationType` on each reference can express the semantics of the relationship.
   */
  relatedDataProducts?: RelatedDataProduct[];
  /**
   * The input ports of a data product indicate the data inputs for lineage purposes.
   *
   * It is a list of Integration Dependencies, whose aspects will form the actual input ports.
   *
   * Input ports can also be understood as the public interface to ingest data into the data product.
   * Data products of type `derived` consume data through the input ports. Different input ports allowing ingestion of different sub-sets building up the data-set for the data product.
   * Data products of type `base` might not have any input ports. Their data sets are typically based directly on the applications / services own data.
   *
   * @minItems 0
   */
  inputPorts?: DataProductInputPort[];
  /**
   * Output ports are the interface (APIs and Events) through which the data of the data product can be accessed.
   *
   * Output ports of the same data product might produce different facets of the data set with different qualities.
   * A data set can also be made available via different protocols, which also results in different ports.
   *
   * As long as different output ports are accessing the same model beneath, they should belong to the same data product.
   * If the above criteria cannot be reasonably met, consider splitting the data product into multiple smaller data products.
   *
   * @minItems 1
   */
  outputPorts: [DataProductOutputPort, ...DataProductOutputPort[]];
  /**
   * Contains typically the organization that is responsible in the sense of RACI matrix for this ORD resource. This includes support and feature requests. It is maintained as correlation id to for example support components.
   */
  responsible: string;
  /**
   * Links with semantic meaning that are specific to Data Product Resources.
   */
  dataProductLinks?: DataProductLink[];
  /**
   * Generic Links with arbitrary meaning and content.
   */
  links?: Link[];
  /**
   * List of industry tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `industry` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  industry?: ((
    | string
    | "Aerospace and Defense"
    | "Agribusiness"
    | "Automotive"
    | "Banking"
    | "Building Materials"
    | "Chemicals"
    | "Consumer Industries"
    | "Consumer Products"
    | "Defense and Security"
    | "Discrete Industries"
    | "Energy and Natural Resources"
    | "Engineering Construction and Operations"
    | "Fashion"
    | "Financial Services"
    | "Future Cities"
    | "Healthcare"
    | "High Tech"
    | "Higher Education and Research"
    | "Industrial Machinery and Components"
    | "Insurance"
    | "Life Sciences"
    | "Media"
    | "Mill Products"
    | "Mining"
    | "Oil and Gas"
    | "Professional Services"
    | "Public Sector"
    | "Public Services"
    | "Real Estate"
    | "Retail"
    | "Service Industries"
    | "Sports and Entertainment"
    | "Telecommunications"
    | "Travel and Transportation"
    | "Utilities"
    | "Wholesale Distribution"
  ) &
    string)[];
  /**
   * List of line of business tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `lineOfBusiness` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  lineOfBusiness?: ((
    | string
    | "Asset Management"
    | "Commerce"
    | "Finance"
    | "Human Resources"
    | "Manufacturing"
    | "Marketing"
    | "R&D Engineering"
    | "Sales"
    | "Service"
    | "Sourcing and Procurement"
    | "Strategy, Compliance, and Governance"
    | "Supply Chain"
    | "Sustainability"
    | "Metering"
    | "Grid Operations and Maintenance"
    | "Plant Operations and Maintenance"
    | "Maintenance and Engineering"
  ) &
    string)[];
  /**
   * List of countries that the Package resources are applicable to.
   *
   * MUST be expressed as an array of country codes according to [IES ISO-3166 ALPHA-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).
   *
   * `countries` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  countries?: string[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
  /**
   * The [policy level](../../spec-extensions/policy-levels/) (aka. compliance level) that the described resources need to be compliant with.
   * Depending on the chosen policy level, additional expectations and validations rules will be applied.
   *
   * The policy level can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   */
  policyLevel?: (string | "none" | "custom") & string;
  /**
   * If the fixed `policyLevel` values need to be extended, an arbitrary `customPolicyLevel` can be provided.
   * The policy level is inherited from packages to resources they contain, but can be overwritten at resource level.
   *
   * MUST only be provided if `policyLevel` is set to `custom`.
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  customPolicyLevel?: string;
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * Defines whether this ORD resource is **system-instance-aware**.
   * This is the case when the referenced resource definitions are potentially different between **system instances**.
   *
   * If this behavior applies, `systemInstanceAware` MUST be set to true.
   * An ORD aggregator MUST then fetch the referenced resource definitions for _each_ **system instance** individually.
   *
   * This concept is now **deprecated** in favor of the more explicit `perspective` attribute.
   * All resources that are system-instance-aware should ideally be put into a dedicated ORD document with `perspective`: `system-instance`.
   *
   * For more details, see [perspectives concept page](../concepts/perspectives.md) or the [specification section](../index.md#perspectives).
   */
  systemInstanceAware?: boolean;
}
/**
 * Defines a relation to another Data Product (via its ORD ID).
 */
export interface RelatedDataProduct {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Optional type of the relationship as a [Concept ID](../index.md#concept-id).
   *
   * Defines the semantic meaning of the relationship.
   * If not provided, the relationship has no specific semantics ("related somehow").
   */
  relationType?: string;
}
/**
 * An input port of a data product states where it retrieves its data inputs from.
 *
 * It is described as via an ORD Integration Dependency.
 */
export interface DataProductInputPort {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
}
/**
 * A data product output port references the APIs or Events that can be used to access the data-set.
 * It MAY provide full access to the complete data set, but can also just expose a subset of it - if other output ports cover the missing parts.
 *
 * Referenced API or Event ORD resources don't need to be provided within the same ORD document.
 * If a data product is built against a specific API contract of another application or data product, this API resource should be referred to.
 * In this case the other application is responsible for the lifecycle of the API contract and will update its ORD description independently.
 */
export interface DataProductOutputPort {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
}
/**
 * Links with specific semantic meaning that are related to Data Product resources.
 * If a generic [Link](#link) can also be expressed via Data Product Link, the latter MUST be chosen.
 */
export interface DataProductLink {
  type: (string | "payment" | "terms-of-use" | "service-level-agreement" | "support" | "custom") & string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the Data Product Link.
   *
   * The link target SHOULD be absolute and SHOULD be openly accessible.
   * If a relative link is given, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
}
/**
 * An **Agent** provides a high-level description of an AI-powered autonomous system that can perform tasks, make decisions, and interact with users or other systems to achieve specific business goals.
 *
 * An Agent can relate to specific entity types it works with, declare integration dependencies on external systems it requires, and expose its capabilities through APIs using protocols like A2A (Agent-to-Agent).
 *
 * Agents enable intelligent automation and decision-making within business processes by providing semantic understanding and context-aware capabilities beyond traditional API-based integrations.
 *
 * For more details, see [AI Agents and Protocols](../concepts/ai-agents-and-protocols.md).
 */
export interface Agent {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription?: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * Hint for AI consumers (LLMs, agent orchestrators) on how to use or interpret this resource.
   * Intentionally separate from human-facing `description` so both can evolve independently.
   * SHOULD be written in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * For guidance and best practices, see [AI Agents and Protocols](../concepts/ai-agents-and-protocols#ai-hints-on-ord-resources).
   */
  aiHint?: string;
  /**
   * Defines which Package the resource is part of.
   *
   * MUST be a valid reference to a [Package](#package) ORD ID.
   *
   * Every resource MUST be part of one package.
   */
  partOfPackage: string;
  /**
   * Defines which groups the resource is assigned to.
   *
   * The property is optional, but if given the value MUST be an array of valid Group IDs.
   *
   * Groups are a lightweight custom taxonomy concept.
   * They express a "part of" relationship to the chosen group concept.
   * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
   *
   * All resources that share the same group ID assignment are effectively grouped together.
   *
   * **Visibility:** Groups and Group Types may carry a `visibility`. Aggregators and consumers MUST NOT expose
   * group assignments to audiences whose access level exceeds the referenced Group's (or Group Type's) visibility.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  partOfGroups?: string[];
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * Indicates that this resource is currently not available for consumption at runtime, but could be configured to be so.
   * This can happen either because it has not been setup for use or disabled by an admin / user.
   *
   * If the resource is not available in principle for a particular system instance, e.g. due to lack of entitlement, it MUST not be described in the system-instance-aware perspective.
   *
   * This property can only reflect the knowledge of the described system instance itself.
   * Outside factors for availability can't need to be considered (e.g. network connectivity, middlewares).
   *
   * A disabled resource MAY skip describing its resource definitions.
   *
   */
  disabled?: boolean;
  /**
   * The resource has been introduced in the given [system version](../index.md#system-version).
   * This implies that the resource is only available if the system instance is of at least that system version.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   */
  minSystemVersion?: string;
  /**
   * List of products this package and its resources are a part of.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   *
   * `partOfProducts` assigned to a `Package` are inherited by all ORD resources it contains.
   * Resource-level `partOfProducts` assignments MUST be merged with the inherited Package assignments without duplicates.
   *
   * Every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package.
   * Setting `partOfProducts` on the package is the preferred approach, as it propagates automatically to all contained resources.
   *
   * @minItems 0
   */
  partOfProducts?: string[];
  /**
   * Contains typically the organization that is responsible in the sense of RACI matrix for this ORD resource. This includes support and feature requests. It is maintained as correlation id to for example support components.
   */
  responsible?: string;
  /**
   * The deprecation date defines when the resource has been set as deprecated.
   * This is not to be confused with the `sunsetDate` which defines when the resource will be actually sunset, aka. decommissioned / removed / archived.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  deprecationDate?: string;
  /**
   * The sunset date defines when the resource is scheduled to be decommissioned / removed / archived.
   *
   * If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known).
   * Once the sunset date is known and ready to be communicated externally, it MUST be provided here.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  sunsetDate?: string;
  /**
   * The successor resource(s).
   *
   * MUST be a valid reference to an ORD ID.
   *
   * If the `releaseStatus` is set to `deprecated`, `successors` MUST be provided if one exists.
   * If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
   */
  successors?: string[];
  /**
   * Contains changelog entries that summarize changes with special regards to version and releaseStatus
   */
  changelogEntries?: ChangelogEntry[];
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * List of countries that the Package resources are applicable to.
   *
   * MUST be expressed as an array of country codes according to [IES ISO-3166 ALPHA-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).
   *
   * `countries` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  countries?: string[];
  /**
   * List of line of business tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `lineOfBusiness` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  lineOfBusiness?: ((
    | string
    | "Asset Management"
    | "Commerce"
    | "Finance"
    | "Human Resources"
    | "Manufacturing"
    | "Marketing"
    | "R&D Engineering"
    | "Sales"
    | "Service"
    | "Sourcing and Procurement"
    | "Strategy, Compliance, and Governance"
    | "Supply Chain"
    | "Sustainability"
    | "Metering"
    | "Grid Operations and Maintenance"
    | "Plant Operations and Maintenance"
    | "Maintenance and Engineering"
  ) &
    string)[];
  /**
   * List of industry tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `industry` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  industry?: ((
    | string
    | "Aerospace and Defense"
    | "Agribusiness"
    | "Automotive"
    | "Banking"
    | "Building Materials"
    | "Chemicals"
    | "Consumer Industries"
    | "Consumer Products"
    | "Defense and Security"
    | "Discrete Industries"
    | "Energy and Natural Resources"
    | "Engineering Construction and Operations"
    | "Fashion"
    | "Financial Services"
    | "Future Cities"
    | "Healthcare"
    | "High Tech"
    | "Higher Education and Research"
    | "Industrial Machinery and Components"
    | "Insurance"
    | "Life Sciences"
    | "Media"
    | "Mill Products"
    | "Mining"
    | "Oil and Gas"
    | "Professional Services"
    | "Public Sector"
    | "Public Services"
    | "Real Estate"
    | "Retail"
    | "Service Industries"
    | "Sports and Entertainment"
    | "Telecommunications"
    | "Travel and Transportation"
    | "Utilities"
    | "Wholesale Distribution"
  ) &
    string)[];
  /**
   * Optional list of related EntityType Resources.
   *
   * MUST be a valid reference to an [EntityType Resource](#entity-type) ORD ID.
   */
  relatedEntityTypes?: string[];
  /**
   * Optional list of API Resources that expose the functionality of the agent. Typically using the A2A protocol, but other protocols are possible as well.
   *
   * MUST be a valid reference to an [API Resource](#api-resource) ORD ID.
   */
  exposedApiResources?: ExposedAPIResource[];
  /**
   * Optional list of integration dependencies that the agent relies on.
   *
   * MUST be a valid reference to an [Integration Dependency](#integration-dependency) ORD ID.
   */
  integrationDependencies?: string[];
  /**
   * Optional list of machine-readable definitions that describe the Agent itself, independently of its exposed API protocols.
   * See also [Resource Definitions](../index.md#resource-definitions) for more context.
   *
   * Every entry MUST describe the *same* underlying Agent.
   * Different definition `type` values MAY describe different aspects or concerns of the Agent,
   * and `purpose` MAY distinguish complementary variants.
   * Entries that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * This list MUST NOT be used to bundle multiple distinct Agents under a single ORD resource.
   *
   * The entry without a `purpose` value is the primary/default definition for its `(type, effective visibility)`;
   * it MAY be provided in multiple equivalent `mediaType` serializations.
   * There SHOULD be a default definition without `purpose` for each `(type, effective visibility)` combination
   * (at most one per `mediaType`).
   * Consumers that don't filter by `purpose` MUST fall back to a default entry with the highest `visibility`
   * they are entitled to see, if one is present.
   *
   * To uniquely identify and select a concrete definition entry, the combination of `type`, `mediaType`,
   * effective `visibility` (including inheritance from the Agent), and `purpose` (where omitted `purpose` is treated
   * as the absence of a purpose) MUST be unique within the list.
   *
   * A2A Agent Cards MUST be provided through the exposed API Resource's `resourceDefinitions`.
   *
   * Changes to pre-delivered definitions MUST increment the Agent's `version`.
   * Runtime customizations follow [Versioning and Lifecycle](../concepts/versioning-and-lifecycle.md#the-version-field).
   */
  definitions?: AgentDefinition[];
  /**
   * Generic Links with arbitrary meaning and content.
   */
  links?: Link[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
}
/**
 * Reference to an API Resource that exposes the functionality of an agent.
 *
 * This is a complex object to allow additional properties / selections to be attached in the future.
 */
export interface ExposedAPIResource {
  /**
   * The API Resource ORD ID that this reference points to.
   *
   * MUST be a valid reference to an [API Resource](#api-resource) ORD ID.
   */
  ordId: string;
}
/**
 * Reference to machine-readable information describing the Agent itself, independently of its exposed API protocols.
 */
export interface AgentDefinition {
  /**
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id) identifying the Agent definition format.
   */
  type: string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   *
   * Entries in a definitions list that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * For example, an OpenAPI 3 definition MAY be provided in both `application/json` and `text/yaml` with equivalent content.
   *
   * If no Media Type is registered for the referenced file,
   * `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   */
  mediaType: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the resource definition file.
   *
   * It is RECOMMENDED to provide a relative URL.
   * If relative, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
  /**
   * List of supported access strategies for retrieving metadata from the ORD provider.
   * An ORD Consumer/ORD Aggregator MAY choose any of the strategies.
   *
   * The access strategies only apply to the metadata access and not the actual API access.
   * The actual access to the APIs for clients is described via Consumption Bundles.
   *
   * If this property is not provided, the definition URL will be available through the same access strategy as this ORD document.
   * It is RECOMMENDED anyway that the attached metadata definitions are available with the same access strategies, to simplify the aggregator crawling process.
   *
   * @minItems 1
   */
  accessStrategies?: [MetadataDefinitionAccessStrategy, ...MetadataDefinitionAccessStrategy[]];
  /**
   * The visibility states who is allowed to "see" and access the resource definition, in case it differs from the resource visibility.
   *
   * If not given, the resource definition has the same visibility as the resource it describes.
   * The visibility of a resource definition MUST be lower (more restrictive) than the visibility of the resource it describes.
   * E.g. a public resource can have metadata definitions that are internal only. An internal resource can't declare to have a public metadata definition.
   *
   * This makes it also possible to provide both a public and an internal metadata description of the resource,
   * in case that some metadata must only be made accessible to internal consumers.
   */
  visibility?: "public" | "internal" | "private";
  /**
   * Marks a definition entry as a *complementary* variant intended for a specific purpose, aspect, or concern
   * (for example, an AI-enriched variant or an agent-security-permissions view).
   * All entries in the definitions list, with or without `purpose`, MUST describe the same
   * underlying resource; see the list property for the full modelling rules.
   *
   * Together with effective `type` (`customType` when `type` is `"custom"`), `mediaType`, and effective `visibility`,
   * `purpose` forms the uniqueness and selection key for entries in the definitions list.
   *
   * MUST be a valid [Concept ID](../concepts/identifiers.md#concept-id). The `ord:` namespace is reserved for
   * values standardized by the ORD specification itself; custom values MUST use a vendor- or
   * product-specific namespace prefix (e.g. `foo.bar:my-purpose`).
   */
  purpose?: (string | "ord:ai-enrichment" | "ord:agent-security-permissions") & string;
}
/**
 * An Overlay Resource is a standalone, versioned resource that references a metadata patch file.
 * Overlays enrich / patch resource definition files (e.g. OpenAPI) without modifying the originals, e.g. to add AI-optimized descriptions, apply governance annotations, or adapt definitions for a specific audience / purpose.
 *
 * Use an Overlay Resource for independently managed enrichment, governance annotations, or audience-specific adaptations.
 * New overlay publications SHOULD use an Overlay Resource, including producer-owned overlays that patch a single resource.
 * Attaching overlays as API or Event resource definitions is deprecated; existing publications remain valid.
 */
export interface Overlay {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title?: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Optional purpose of the resource definition produced by applying this overlay.
   * This describes the output; `targets[].resourceDefinition.purpose` selects the input.
   * If omitted, the output definition has no purpose.
   */
  purpose?: (string | "ord:ai-enrichment" | "ord:agent-security-permissions") & string;
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * Required explicit selection of the input resource definition patched by the referenced overlay files.
   * MUST contain exactly one target so consumers can resolve the input from the ORD Document.
   * If an overlay file also provides target metadata, it MUST identify the same input.
   *
   * @minItems 1
   * @maxItems 1
   */
  targets: [OverlayResourceTarget];
  /**
   * Optional legacy list of API Resources whose definition files this overlay patches.
   * Consumers use the required `targets` entry for input-definition selection.
   * Existing related-resource lists remain valid but do not replace that selection.
   * Use `relationType: ord:patches` to express the patching relationship.
   */
  relatedApiResources?: RelatedAPIResource[];
  /**
   * Optional legacy list of Event Resources whose definition files this overlay patches.
   * Consumers use the required `targets` entry for input-definition selection.
   * Existing related-resource lists remain valid but do not replace that selection.
   * Use `relationType: ord:patches` to express the patching relationship.
   */
  relatedEventResources?: RelatedEventResource[];
  /**
   * List of overlay definition files referenced by this ORD Overlay Resource.
   * Each entry points to an overlay document that contains the actual patches for this Overlay Resource's declared `targets` entry and `purpose`.
   *
   * Entries that differ only in `mediaType` MUST convey semantically equivalent patches;
   * only the serialization format differs.
   * To uniquely identify and select a concrete overlay definition entry, the combination of `type`, `mediaType`,
   * and effective `visibility` (from `Overlay.visibility`, or a legacy `OverlayDefinition.visibility` override)
   * MUST be unique within the list.
   */
  definitions?: OverlayDefinition[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
}
/**
 * Selects one ORD resource and one concrete input resource definition in the aggregation context.
 * Consumers MUST resolve exactly one input definition; zero or multiple matches MUST report an error.
 * This selection does not change the target resource's identity or the overlay's output visibility and purpose.
 */
export interface OverlayResourceTarget {
  /**
   * ORD ID of the resource whose definition is patched.
   */
  ordId: string;
  resourceDefinition: OverlayTargetResourceDefinition;
}
/**
 * Exact matching criteria for the input definition, independent of the overlay's output visibility and purpose.
 * `type`, `mediaType`, and effective `visibility` MUST match the input definition.
 * Effective visibility includes visibility inherited from the target resource.
 * If `purpose` is omitted, select the primary definition without a purpose; omission is not a wildcard.
 * For legacy input definitions with `type: custom`, match `type` against the input's `customType`.
 */
export interface OverlayTargetResourceDefinition {
  /**
   * Type of the input resource definition, using its resource-definition type vocabulary.
   */
  type: (
    | string
    | "openapi-v2"
    | "openapi-v3"
    | "openapi-v3.1+"
    | "raml-v1"
    | "edmx"
    | "csdl-json"
    | "graphql-sdl"
    | "wsdl-v1"
    | "wsdl-v2"
    | "a2a-agent-card"
    | "sap-rfc-metadata-v1"
    | "sap-sql-api-definition-v1"
    | "sap-csn-interop-effective-v1"
    | "asyncapi-v2"
    | "sap.mdo:mdi-capability-definition:v1"
    | "oas-overlay-v1"
    | "arazzo-v1"
  ) &
    string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   *
   * Entries in a definitions list that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * For example, an OpenAPI 3 definition MAY be provided in both `application/json` and `text/yaml` with equivalent content.
   *
   * If no Media Type is registered for the referenced file,
   * `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   */
  mediaType: string;
  /**
   * Required effective visibility of the input definition, including inheritance from its resource.
   * MUST be provided explicitly; there is no default visibility for target selection.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Optional purpose of the input definition; omit to select a definition without a purpose.
   */
  purpose?: (string | "ord:ai-enrichment" | "ord:agent-security-permissions") & string;
}
/**
 * Link to a machine-readable [ORD Overlay](../../spec-v1/interfaces/OrdOverlay) document.
 */
export interface OverlayDefinition {
  /**
   * Type of the overlay definition
   */
  type: ("ord:overlay:v1" | "oas-overlay-v1" | string) & string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   *
   * Entries in a definitions list that differ only in `mediaType` MUST convey semantically equivalent content;
   * only the serialization format differs.
   * For example, an OpenAPI 3 definition MAY be provided in both `application/json` and `text/yaml` with equivalent content.
   *
   * If no Media Type is registered for the referenced file,
   * `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   */
  mediaType: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the resource definition file.
   *
   * It is RECOMMENDED to provide a relative URL.
   * If relative, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   */
  url: string;
  /**
   * List of supported access strategies for retrieving metadata from the ORD provider.
   * An ORD Consumer/ORD Aggregator MAY choose any of the strategies.
   *
   * The access strategies only apply to the metadata access and not the actual API access.
   * The actual access to the APIs for clients is described via Consumption Bundles.
   *
   * If this property is not provided, the definition URL will be available through the same access strategy as this ORD document.
   * It is RECOMMENDED anyway that the attached metadata definitions are available with the same access strategies, to simplify the aggregator crawling process.
   *
   * @minItems 1
   */
  accessStrategies?: [MetadataDefinitionAccessStrategy, ...MetadataDefinitionAccessStrategy[]];
  /**
   * The visibility states who is allowed to "see" and access the resource definition, in case it differs from the resource visibility.
   *
   * If not given, the resource definition has the same visibility as the resource it describes.
   * The visibility of a resource definition MUST be lower (more restrictive) than the visibility of the resource it describes.
   * E.g. a public resource can have metadata definitions that are internal only. An internal resource can't declare to have a public metadata definition.
   *
   * This makes it also possible to provide both a public and an internal metadata description of the resource,
   * in case that some metadata must only be made accessible to internal consumers.
   */
  visibility?: "public" | "internal" | "private";
}
/**
 * An [Integration Dependency](../concepts/integration-dependency) states that the described system (self) can integrate with external systems (integration target) to achieve an integration purpose.
 * The purpose could be to enable a certain feature or integration scenario, but it could also be a mandatory prerequisite for the described system to work.
 *
 * The integration dependency includes a list of individual **aspects** that the integration consists of.
 * Aspects are an "ingredient" for the integration scenario (and are logically combined with AND condition).
 * Each aspect can express alternatives (OR condition) on what API and event resources can be used to achieve the same outcome.
 *
 * The direction of connection establishment, data flow is not directly implied and needs to be inferred from the referenced resources.
 *
 * It is not in scope for the Integration Dependency to describe scenarios that external consumers have with the own exposed resources.
 * This would overstep the boundary of self-description.
 *
 * If an integration scenario consists of two sides integration with each other, each need to describe its own part in it as an Integration Dependency.
 * Therefore, if an integration with multiple types of systems need to be setup, this SHOULD be separated into distinct Integration Dependencies.
 *
 * An integration dependency is also not meant to describe a bigger process.
 * Instead it focuses on the technical necessaries to create an integration for one particular purpose.
 *
 * To learn more about the concept, see [Integration Dependency](../concepts/integration-dependency).
 */
export interface IntegrationDependency {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription?: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * Defines which Package the resource is part of.
   *
   * MUST be a valid reference to a [Package](#package) ORD ID.
   *
   * Every resource MUST be part of one package.
   */
  partOfPackage: string;
  /**
   * Defines which groups the resource is assigned to.
   *
   * The property is optional, but if given the value MUST be an array of valid Group IDs.
   *
   * Groups are a lightweight custom taxonomy concept.
   * They express a "part of" relationship to the chosen group concept.
   * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
   *
   * All resources that share the same group ID assignment are effectively grouped together.
   *
   * **Visibility:** Groups and Group Types may carry a `visibility`. Aggregators and consumers MUST NOT expose
   * group assignments to audiences whose access level exceeds the referenced Group's (or Group Type's) visibility.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  partOfGroups?: string[];
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility: "public" | "internal" | "private";
  /**
   * Defines the maturity level and stability commitment for the resource's API contract (interface, behavior, data models).
   *
   * This indicates whether the resource may undergo backward-incompatible changes. It helps consumers understand the risk
   * of depending on the resource and whether it's suitable for production use.
   *
   * Note: This is independent of `visibility` and does not imply availability guarantees or SLAs - it concerns only the API contract stability.
   *
   * See [Lifecycle](../concepts/versioning-and-lifecycle.md#lifecycle) and [Compatibility](../concepts/versioning-and-lifecycle.md#compatibility) for more details.
   */
  releaseStatus: "development" | "beta" | "active" | "deprecated" | "sunset";
  /**
   * The sunset date defines when the resource is scheduled to be decommissioned / removed / archived.
   *
   * If the `releaseStatus` is set to `deprecated`, the `sunsetDate` SHOULD be provided (if already known).
   * Once the sunset date is known and ready to be communicated externally, it MUST be provided here.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  sunsetDate?: string;
  /**
   * The successor resource(s).
   *
   * MUST be a valid reference to an ORD ID.
   *
   * If the `releaseStatus` is set to `deprecated`, `successors` MUST be provided if one exists.
   * If `successors` is given, the described resource SHOULD set its `releaseStatus` to `deprecated`.
   */
  successors?: string[];
  /**
   * If true, the Integration Dependency is mandatory for the described system to function.
   */
  mandatory: boolean;
  /**
   * List of integration aspects that make up the Integration Dependency.
   *
   * Each mandatory aspect is a dedicated, constituent part that needs to be fulfilled (AND condition).
   * System-type aspects can be combined with more detailed API-resource, event-resource or capability aspects.
   */
  aspects?: Aspect[];
  /**
   * If an Integration Dependency conceptually belongs or related to another Integration Dependency, this can be indicated here.
   * One situation would be where two systems each have an Integration Dependency to describe a two-sided integration from each side.
   */
  relatedIntegrationDependencies?: string[];
  /**
   * Generic Links with arbitrary meaning and content.
   */
  links?: Link[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
}
/**
 * An (integration) aspect is the constituent part that makes up an Integration Dependency.
 *
 * Each aspect can list references to resources, which could be owned and defined by the integration target or by the described system itself.
 * In case the reference links to own resources, it is implied that they are to be used by the integration target to fulfill the Integration Dependency.
 *
 * If multiple dependencies are given within an aspect, including across `systemTypes`, `apiResources`, `eventResources` and `capabilities`, they are considered alternatives to each other (OR condition).
 * In case an AND condition is needed, multiple aspects need to be added to the Integration Dependency.
 */
export interface Aspect {
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title?: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * If true, the aspect is mandatory to realize the Integration Dependency it contains.
   */
  mandatory: boolean;
  /**
   * If true, the references resources can be provided by multiple system instances.
   * If not, only one integration target is supported.
   */
  supportMultipleProviders?: boolean;
  /**
   * List of API Resource Dependencies.
   */
  apiResources?: ApiResourceIntegrationAspect[];
  /**
   * List of Event Resource Dependencies.
   */
  eventResources?: EventResourceIntegrationAspect[];
  /**
   * List of Capability Dependencies.
   */
  capabilities?: CapabilityIntegrationAspect[];
  /**
   * List of alternative system types that can fulfill this aspect without requiring a specific API resource, event resource or capability (OR condition).
   *
   * Each entry identifies a [system type](../index.md#system-type) by its system namespace and can optionally require a minimum system version.
   * Use separate aspects when multiple system types are required (AND condition).
   * System-type aspects can be combined with more detailed resource or capability aspects in the same Integration Dependency.
   *
   * @minItems 1
   */
  systemTypes?: [SystemTypeIntegrationAspect, ...SystemTypeIntegrationAspect[]];
  labels?: Labels;
}
/**
 * API resource related integration aspect
 */
export interface ApiResourceIntegrationAspect {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Minimum version of the references resource that the integration requires.
   *
   */
  minVersion?: string;
  /**
   * Narrows the dependency to only the listed API operations (or MCP tools) that are required to achieve the aspect.
   *
   * If `subset` is not provided, the dependency implies that all operations of the referenced resource may be used.
   * If `subset` is provided, only the listed operations are required — consumers MUST NOT assume that other operations are available or permitted.
   *
   * For more details and examples, see [Integration Dependency](../concepts/integration-dependency).
   */
  subset?: APIResourceIntegrationAspectSubset[];
  labels?: Labels;
}
/**
 * Defines that the API Resource Integration Aspect only requires a subset of the referenced contract.
 *
 * For APIs, this is a list of the operations or tools that need to be available in order to make the integration work.
 * Without a `subset`, the dependency implies access to the full resource.
 * With a `subset`, only the listed operations are required, allowing consumers to understand /load only the minimal surface area needed.
 *
 * For more details and examples, see [Integration Dependency](../concepts/integration-dependency).
 */
export interface APIResourceIntegrationAspectSubset {
  /**
   * The ID of the individual API operation or tool.
   *
   * This MUST be an ID that is understood by the used protocol and resource definition format.
   * E.g. for OpenAPI this is the `operationId`, for MCP this is the tool `name`.
   */
  operationId: string;
}
/**
 * Event resource related integration aspect
 */
export interface EventResourceIntegrationAspect {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Minimum version of the references resource that the integration requires.
   *
   */
  minVersion?: string;
  /**
   * List of individual events or messages that are sufficient to achieve the aspect.
   */
  subset?: EventResourceIntegrationAspectSubset[];
  /**
   * In case that the event subscriptions are limited to known [system types](../index.md#system-type), they can be listed here as [system namespaces](../concepts/identifiers.md#system-namespace).
   *
   * If given, only system types of the defined namespaces are supported as integration partners.
   * If not given, there is no restriction which system type provides the events.
   *
   * @minItems 1
   *
   * Items: Valid [system namespace](../concepts/identifiers.md#system-namespace).
   *
   */
  systemTypeRestriction?: [string, ...string[]];
  labels?: Labels;
}
/**
 * Defines that Event Resource Integration Aspect only requires a subset of the referenced contract.
 *
 * For events, this could be a list of the events that need to be subscribed in order to make the integration work.
 * This information helps to narrow down what is really necessary and can help optimize the integration, e.g. by only publishing the events that are really needed.
 */
export interface EventResourceIntegrationAspectSubset {
  /**
   * The type ID of the individual event or message.
   *
   * This MUST be an ID that is understood by the used protocol and resource definition format.
   * E.g. for CloudEvents, the [type](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md#type) can be used.
   */
  eventType: string;
}
/**
 * Capability related integration aspect
 */
export interface CapabilityIntegrationAspect {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Minimum version of the references resource that the integration requires.
   *
   */
  minVersion?: string;
  /**
   * List of skills within the referenced capability that are required.
   *
   * This is primarily intended for bundling capabilities such as `agent-plugin`, which package multiple agent skills.
   * If `subset` is not provided, the dependency implies the whole capability (e.g. the consumer installs the entire plugin).
   * If `subset` is provided, only the listed skills are required, letting consumers load only the minimal surface area into the harness / context.
   */
  subset?: CapabilityIntegrationAspectSubset[];
  labels?: Labels;
}
/**
 * Defines that the Capability Integration Aspect only requires a subset of the referenced capability.
 *
 * For bundling capabilities such as `agent-plugin`, this is the list of contained skills that need to be available to make the integration work.
 * Without a `subset`, the dependency implies the whole capability (e.g. the entire plugin).
 * With a `subset`, only the listed skills are required, allowing consumers to understand / load only the minimal surface area needed.
 */
export interface CapabilityIntegrationAspectSubset {
  /**
   * The name of the individual skill within the referenced capability.
   *
   * This MUST be a name that is understood within the referenced capability's definition (e.g. the skill `name` inside an `agent-plugin` bundle).
   * Where the referenced capability uses the Agent Skills format, `skillName` MUST match the `name` field in the referenced skill's `SKILL.md` frontmatter.
   */
  skillName: string;
}
/**
 * System-type related integration aspect.
 */
export interface SystemTypeIntegrationAspect {
  /**
   * The [system namespace](../concepts/identifiers.md#system-namespace) that identifies the required system type.
   */
  systemNamespace: string;
  /**
   * Minimum [system version](../index.md#system-version) that the integration requires.
   * The target system version MUST be greater than or equal to this value according to Semantic Versioning precedence.
   */
  minSystemVersion?: string;
}
/**
 * The vendor of a product or a package, usually a corporation or a customer / user.
 *
 * The vendor of a `Package` is the authoritative statement of the current ownership attribution for the content of the Package.
 * It is independent of the namespaces of the resource ORD IDs and MUST NOT be derived from them.
 * The vendor of a `Product` is the owner of the product.
 *
 * If ownership of the Package contents is attributed to the customer / user of the described system, `customer:vendor:Customer:` MUST be used as vendor.
 *
 * A Vendor can be registered either under its [vendor namespace](../concepts/identifiers.md#vendor-namespace)
 * or under an [authority namespace](../concepts/identifiers.md#authority-namespace).
 * The namespace of the Vendor ORD ID identifies the authority that registers the Vendor entity.
 * A vendor namespace acts as its own authority when it is used as the namespace of a Vendor ORD ID.
 *
 * A Vendor MAY declare multiple vendor namespaces for which it is responsible through `vendorNamespaces`.
 * A Vendor registered under a vendor namespace implies that vendor namespace;
 * if it declares `vendorNamespaces`, the array MUST include the namespace of its ORD ID.
 *
 * Each declared or implied vendor namespace MUST resolve to exactly one Vendor entity in an ORD aggregate.
 * The authority that registers the Vendor entity is responsible for ensuring this uniqueness.
 *
 * For example, the SAP Vendor is `sap:vendor:SAP:`. An authority-registered partner Vendor can use
 * `example.partners:vendor:partner-123:`.
 */
export interface Vendor {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Optional list of top-level vendor namespaces for which this Vendor is responsible.
   *
   * Each entry MUST be a valid [vendor namespace](../concepts/identifiers.md#vendor-namespace).
   * When provided, the list MUST be non-empty and MUST NOT contain duplicate entries.
   * When the Vendor ORD ID uses a vendor namespace, this list, if provided, MUST include that namespace.
   * When the Vendor ORD ID uses an authority namespace, this list identifies the vendor namespaces independently
   * of the authority namespace.
   *
   * If this property is absent, an authority-registered Vendor makes no vendor namespace claim.
   * The Vendor remains globally identified by its ORD ID and its ownership attribution is expressed through
   * references from `Package.vendor` or `Product.vendor`.
   *
   * @minItems 1
   */
  vendorNamespaces?: [string, ...string[]];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Optional list of partner vendors, referenced through their ORD ID.
   *
   * MUST be a valid reference to a [Vendor](#vendor) ORD ID.
   *
   * This property can be used to indicate partnership relations between vendors.
   */
  partners?: string[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
}
/**
 * A [**Product**](../concepts/grouping-and-bundling#product) in ORD is understood as a software product or service offering (whether commercial or free).
 *
 * It is a high-level entity for structuring the software portfolio from a portfolio / software logistics perspective.
 * While **system type** is a technical concept, **product** covers the portfolio and marketing view.
 *
 * Please note that the ORD concept of a product is very simple on purpose.
 * There is no distinction between products and services and concepts like product versions, variants, etc.
 *
 * ORD assumes that this is handled by specialized systems and that ORD only provides the means to correlate to them.
 *
 * To learn more about the concept, see [Product](../concepts/grouping-and-bundling#product).
 */
export interface Product {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * Vendor / organization that is responsible for the Product.
   *
   * MUST be a valid reference to a [Vendor](#vendor) ORD ID.
   */
  vendor: string;
  /**
   * Optional product parent ORD ID, if a hierarchical product structure needs to be expressed.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   */
  parent?: string;
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
}
/**
 * A [**Package**](../concepts/grouping-and-bundling#package) organizes a set of related resources together, by publishing and catalog presentation concerns.
 *
 * The Package can also indicate which vendor owns the packaged resources and which products they are part of.
 * For partner or customer content, the Package indicates current ownership attribution through `vendor`.
 * The independent `partOfProducts` assignment indicates the associated product offerings.
 *
 * A Package SHOULD contain at least one resource. Avoid empty Packages.
 *
 * The Package assignment of a resource MAY change, so consumers MUST not rely on this to be stable.
 *
 * A Package does not have a `visibility` property.
 * Whether it is displayed is decided by the fact, whether it contains any visible resources according to the visibility role of the aggregator.
 *
 * To learn more about the concept and further guidance, see [Package](../concepts/grouping-and-bundling#package).
 */
export interface Package {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description: string;
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version: string;
  /**
   * The [policy level](../../spec-extensions/policy-levels/) (aka. compliance level) that the described resources need to be compliant with.
   * Depending on the chosen policy level, additional expectations and validations rules will be applied.
   *
   * The policy level can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   */
  policyLevel?: (string | "none" | "custom") & string;
  /**
   * If the fixed `policyLevel` values need to be extended, an arbitrary `customPolicyLevel` can be provided.
   * The policy level is inherited from packages to resources they contain, but can be overwritten at resource level.
   *
   * MUST only be provided if `policyLevel` is set to `custom`.
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  customPolicyLevel?: string;
  /**
   * A list of [policy levels](../../spec-extensions/policy-levels/) that the described resources need to be compliant with.
   * For each chosen policy level, additional expectations and validations rules will be applied.
   *
   * Policy levels can be defined on ORD Document level, but also be overwritten on an individual package or resource level.
   *
   * A policy level MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   */
  policyLevels?: string[];
  /**
   * Links with semantic meaning that are specific to Packages.
   */
  packageLinks?: PackageLink[];
  /**
   * Generic links with arbitrary meaning and content.
   *
   * `packageLinks` MUST be preferred if applicable.
   */
  links?: Link[];
  /**
   * Generic list of files with arbitrary meaning and content. Meant to be used for linking PDFs, Word or similar content. This option MUST NOT be used for linking the actual metadata files like OpenAPI, AsyncAPI, CSN, etc.
   */
  files?: File[];
  /**
   * Standardized identifier for the license.
   * It MUST conform to the [SPDX License List](https://spdx.org/licenses).
   */
  licenseType?: string;
  /**
   * Optional information that should be provided when creating a support ticket for the resources bundled in this Package.
   * This can for example be a "component" name that needs to be chosen in the support portal.
   *
   * Notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * Please also note that if you want to provide link(s) where you can find support information,
   * you can use `packageLinks` with a link of type `support`.
   */
  supportInfo?: string;
  /**
   * Vendor / organization to which ownership of the resources in the `Package` is currently attributed.
   * This value is authoritative for current ownership attribution and is independent of the namespaces of the resource ORD IDs.
   * It MUST NOT be derived from those namespaces.
   *
   * MUST be a valid reference to a [Vendor](#vendor) ORD ID.
   *
   * MUST be set to `customer:vendor:Customer:` if ownership of the Package contents is attributed to the customer / user.
   *
   * MUST be set to a registered partner vendor if ownership of the Package contents is attributed to a partner / third party.
   */
  vendor: string;
  /**
   * List of products this package and its resources are a part of.
   *
   * MUST be a valid reference to a [Product](#product) ORD ID.
   *
   * `partOfProducts` assigned to a `Package` are inherited by all ORD resources it contains.
   * Resource-level `partOfProducts` assignments MUST be merged with the inherited Package assignments without duplicates.
   *
   * Every ORD resource SHOULD be assigned to at least one product, either directly or inherited from its package.
   * Setting `partOfProducts` on the package is the preferred approach, as it propagates automatically to all contained resources.
   *
   * @minItems 0
   */
  partOfProducts?: string[];
  /**
   * List of countries that the Package resources are applicable to.
   *
   * MUST be expressed as an array of country codes according to [IES ISO-3166 ALPHA-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).
   *
   * `countries` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  countries?: string[];
  /**
   * List of line of business tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `lineOfBusiness` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  lineOfBusiness?: ((
    | string
    | "Asset Management"
    | "Commerce"
    | "Finance"
    | "Human Resources"
    | "Manufacturing"
    | "Marketing"
    | "R&D Engineering"
    | "Sales"
    | "Service"
    | "Sourcing and Procurement"
    | "Strategy, Compliance, and Governance"
    | "Supply Chain"
    | "Sustainability"
    | "Metering"
    | "Grid Operations and Maintenance"
    | "Plant Operations and Maintenance"
    | "Maintenance and Engineering"
  ) &
    string)[];
  /**
   * List of industry tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * `industry` that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  industry?: ((
    | string
    | "Aerospace and Defense"
    | "Agribusiness"
    | "Automotive"
    | "Banking"
    | "Building Materials"
    | "Chemicals"
    | "Consumer Industries"
    | "Consumer Products"
    | "Defense and Security"
    | "Discrete Industries"
    | "Energy and Natural Resources"
    | "Engineering Construction and Operations"
    | "Fashion"
    | "Financial Services"
    | "Future Cities"
    | "Healthcare"
    | "High Tech"
    | "Higher Education and Research"
    | "Industrial Machinery and Components"
    | "Insurance"
    | "Life Sciences"
    | "Media"
    | "Mill Products"
    | "Mining"
    | "Oil and Gas"
    | "Professional Services"
    | "Public Sector"
    | "Public Services"
    | "Real Estate"
    | "Retail"
    | "Service Industries"
    | "Sports and Entertainment"
    | "Telecommunications"
    | "Travel and Transportation"
    | "Utilities"
    | "Wholesale Distribution"
  ) &
    string)[];
  /**
   * If provided, all resources that are part of this Package can only run on the listed runtime.
   *
   * MUST be a valid [system namespace](../concepts/identifiers.md#system-namespace).
   */
  runtimeRestriction?: string;
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
}
/**
 * Links with specific semantic meaning that are related to `Package`.
 *
 * If a generic [Link](#link) can also be expressed via a Package Link, the latter MUST be chosen.
 */
export interface PackageLink {
  type: (
    | string
    | "terms-of-service"
    | "license"
    | "client-registration"
    | "payment"
    | "sandbox"
    | "service-level-agreement"
    | "support"
    | "custom"
  ) &
    string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * [URL](https://tools.ietf.org/html/rfc3986) to the PackageLink.
   *
   * The link target MUST be absolute and SHOULD be openly accessible.
   */
  url: string;
  [k: string]: unknown;
}
/**
 * File that can be attached on ORD package level.
 *
 */
export interface File {
  /**
   * Human readable title of the file.
   *
   * MUST be unique within the collection of files provided.
   */
  title: string;
  /**
   * [URL](https://tools.ietf.org/html/rfc3986) of the link.
   *
   * The file target MAY be relative or absolute.
   * If a relative URL is given, it is resolved against the ORD Document's root [`baseUrl`](#ord-document_baseurl) (the ORD provider base URL).
   * If an absolute URL is given, then it MUST be openly accessible.
   */
  url: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * The [Media Type](https://www.iana.org/assignments/media-types/media-types.xhtml) of the definition serialization format.
   * A consuming application can use this information to know which file format parser it needs to use.
   *
   * If no Media Type is registered for the referenced file, `text/plain` MAY be used for arbitrary plain-text and `application/octet-stream` for arbitrary binary data.
   *
   */
  mediaType: string;
  [k: string]: unknown;
}
/**
 * A [**Consumption Bundle**](../concepts/grouping-and-bundling#consumption-bundle) groups APIs and Events together that can be consumed with the same credentials and auth mechanism.
 * Ideally it also includes instructions and details on how to request access and credentials for resources.
 *
 * For more documentation and guidance on how to use this correctly, see [Consumption Bundle](../concepts/grouping-and-bundling#consumption-bundle).
 *
 * A Consumption Bundle SHOULD have at least one association with a resource (0..n). Avoid empty Consumption Bundles.
 * A Consumption Bundle MUST NOT contain APIs and Events that are NOT defined in the ORD document(s) returned
 * by the system instance that defines the Consumption Bundle.
 *
 * Please note that some ORD consumer use cases MAY depend on Consumption Bundle assignments to work with the resources.
 *
 * To learn more about the concept, see [Consumption Bundle](../concepts/grouping-and-bundling#consumption-bundle).
 */
export interface ConsumptionBundle {
  /**
   * The ORD ID is a stable, globally unique ID for ORD resources or taxonomy.
   *
   * It MUST be a valid [ORD ID](../concepts/identifiers.md#ord-id) of the appropriate ORD type.
   */
  ordId: string;
  /**
   * The locally unique ID under which this resource can be looked up / resolved in the described system itself.
   * Unlike the ORD ID it's not globally unique, but it may be useful to document the original ID / technical name.
   *
   * It MAY also be used as the `<resourceName>` fragment in the ORD ID, IF it can fulfill the charset and length limitations within the ORD ID.
   * But since this is not always possible, no assumptions MUST be made about the local ID being the same as the `<resourceName>` fragment in the ORD ID.
   *
   * The local ID is defined by the described system.
   * It MUST NOT contain line breaks or exceed 4096 characters.
   */
  localId?: string;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * Human-readable title.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  title: string;
  /**
   * Plain text short description.
   *
   * MUST NOT exceed 255 chars.
   * MUST NOT contain line breaks.
   */
  shortDescription?: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  /**
   * The complete [SemVer](https://semver.org/) version string.
   *
   * It MUST follow the [Semantic Versioning 2.0.0](https://semver.org/) standard.
   * It SHOULD be changed if the ORD information or referenced resource definitions changed.
   * It SHOULD express minor and patch changes that don't lead to incompatible changes.
   *
   * When the `version` major version changes, the [ORD ID](../concepts/identifiers.md#ord-id) `<majorVersion>` fragment SHOULD be updated to be identical.
   * If a resource definition file also contains a version number (e.g. [OpenAPI `info.version`](https://spec.openapis.org/oas/v3.1.1.html#info-object)), it SHOULD match the resource `version` whenever possible.
   * If the native version does not follow SemVer, it MUST be converted to valid SemVer for ORD, preserving its ordering and compatibility semantics as closely as possible.
   *
   * If the resource has been extended by the user, the change MUST be indicated via `lastUpdate`.
   * The `version` MUST not be bumped for changes in extensions.
   *
   * The general [Version and Lifecycle](../concepts/versioning-and-lifecycle.md) flow MUST be followed.
   *
   * Note: A change is only relevant for a version increment, if it affects the ORD resource or ORD taxonomy directly.
   * For example: If a resource within a `Package` changes, but the Package itself did not, the Package version does not need to be incremented.
   */
  version?: string;
  /**
   * Optional, but RECOMMENDED indicator when (date-time) the last change to the resource (including its definitions) happened.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   *
   * When retrieved from an ORD aggregator, `lastUpdate` will be reliable there and reflect either the provider based update time or the aggregator processing time.
   * Therefore consumers MAY rely on it to detect changes to the metadata and the attached resource definition files.
   *
   * If the resource has attached definitions, either the `version` or `lastUpdate` property MUST be defined and updated to let the ORD aggregator know that they need to be fetched again.
   *
   * Together with `perspectives`, this property SHOULD be used to optimize the metadata crawling process of the ORD aggregators.
   */
  lastUpdate?: string;
  /**
   * Defines metadata access control - which categories of consumers are allowed to discover and access the resource and its metadata.
   *
   * This controls who can see that the resource exists and retrieve its metadata level information.
   * It does NOT control runtime access to the resource itself - that is managed separately through authentication and authorization mechanisms.
   *
   * Use this to prevent exposing internal implementation details to inappropriate consumer audiences.
   */
  visibility?: "public" | "internal" | "private";
  /**
   * Defines the supported strategies for how the consumption credentials can be exchanged.
   *
   * Ideally, the system type supports a strategy that can automate the exchange.
   */
  credentialExchangeStrategies?: CredentialExchangeStrategy[];
  /**
   * Generic links with arbitrary meaning and content.
   */
  links?: Link[];
  /**
   * List of free text style tags.
   * No special characters are allowed except `-`, `_`, `.`, `/` and ` `.
   *
   * Tags that are assigned to a `Package` are inherited to all of the ORD resources it contains.
   */
  tags?: string[];
  labels?: Labels;
  documentationLabels?: DocumentationLabels;
}
/**
 * The credential exchange strategy specifies how a set of credentials for a particular usage
 * of the APIs in the Consumption Bundle can be obtained.
 * Until a SAP-wide strategy for obtaining such credentials exists and is agreed upon,
 * both LoBs and aggregators (namely Unified Customer Landscape) can define their own strategy specifications.
 *
 * While the actual flow in term of API calls can differ between the different strategies,
 * the end goal would always be the possibility for automatically obtaining credentials for each client
 * that would like to use the APIs from a particular bundle.
 */
export interface CredentialExchangeStrategy {
  /**
   * The type of credential exchange strategy.
   */
  type: (string | "custom") & string;
  /**
   * If the fixed `type` enum values need to be extended, an arbitrary `customType` can be provided.
   *
   * MUST be a valid [Specification ID](../concepts/identifiers.md#specification-id).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customType?: string;
  /**
   * Human-readable description about how the credential exchange is achieved, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * MUST only be provided if `type` is set to `custom`.
   */
  customDescription?: string;
  /**
   * [URL reference](https://tools.ietf.org/html/rfc3986#section-4.1) (URL or relative reference) to the credential exchange callback endpoint.
   *
   * This allows requesting a set of credentials that can be used for consuming all the APIs and Events that are part of the bundle.
   *
   * The interface contract/protocol is dependent and defined by the chosen `type`.
   *
   * Whenever a client wants to consume a resource within a particular bundle, this endpoint can be called to obtain the credentials that this client can use.
   *
   * The returned credentials MUST be valid for all resources that are part of the respective bundle.
   * The endpoint SHOULD return a different set of credentials on each invocation.
   */
  callbackUrl?: string;
}
/**
 * Group (instance) that resources can be assigned to.
 *
 * Groups are a lightweight custom taxonomy concept.
 * They express a "part of" relationship to the chosen group concept.
 * If an "identity / equals" relationship needs to be expressed, use the `correlationIds` instead.
 *
 * To learn more about the concept, see [Group Concept Documentation](../concepts/grouping-and-bundling#groups).
 */
export interface Group {
  /**
   * The Group ID consists of two [Concept IDs](../../spec-v1/#concept-id) separated by a `:`.
   *
   * The first two fragments MUST be equal to the used Group Type ID (`groupTypeId`).
   * The last two fragments MUST be a valid [Concept ID](../../spec-v1/#concept-id), indicating the group instance assignment.
   *
   * The ID concept is a bit unusual, but it ensures globally unique and conflict-free group assignments.
   */
  groupId: string;
  /**
   * Group Type ID.
   *
   * MUST match with the first two fragments of the own `groupId`.
   */
  groupTypeId: string;
  /**
   * Human readable title of the group assignment (for UI).
   */
  title: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  labels?: Labels;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * A group (instance) can logically be part of another group, for example in hierarchical taxonomies or graph relationships.
   * Assigning a group to be part of another group is a lightweight and flexible approach to express such relationships.
   *
   * This relationship does not imply inheritance, but can be interpreted as such for specific group types and scenarios.
   */
  partOfGroups?: string[];
  /**
   * Defines who is allowed to discover and access this Group and its metadata.
   * Defaults to `public` if not set.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  visibility?: "public" | "internal" | "private";
  [k: string]: unknown;
}
/**
 * A Group Type defines the semantics of [group assignments](#group).
 * What the Group Type means and how it is to be used correctly SHOULD be described in the `description` (which may include markdown links).
 *
 * Group Types can be defined centrally (ownership by an authority namespace or another shared owning namespace) or decentrally (defined by the application / service itself).
 *
 * To learn more about the concept, see [Group Concept Documentation](../concepts/grouping-and-bundling#groups).
 * For the distinction between system-scoped and system-independent shared taxonomy, see [Shared Taxonomy, Resources and Contracts](../concepts/shared-resources).
 */
export interface GroupType {
  /**
   * GroupType ID, which MUST be a valid [Concept ID](../../spec-v1/#concept-id).
   */
  groupTypeId: string;
  /**
   * Human readable title of the group type.
   */
  title: string;
  /**
   * Full description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description SHOULD not be excessive in length and is not meant to provide full documentation.
   * Detailed documentation SHOULD be attached as (typed) links.
   */
  description?: string;
  labels?: Labels;
  /**
   * Correlation IDs can be used to create a reference to related data in other repositories (especially to the system of record).
   *
   * They express an "identity" / "equals" / "mappable" relationship to the target ID.
   *
   * If a "part of" relationship needs to be expressed, use the `partOfGroups` assignment instead.
   *
   * MUST be a valid [Correlation ID](../concepts/identifiers.md#correlation-id).
   */
  correlationIds?: string[];
  /**
   * A group type can logically be part of another group type, for example in hierarchical taxonomies or graph relationships.
   * Assigning a group type to be part of another group type is a lightweight and flexible approach to express such relationships.
   *
   * This relationship does not imply inheritance, but can be interpreted as such for specific group types and scenarios.
   */
  partOfGroupTypes?: string[];
  /**
   * Defines who is allowed to discover and access this Group Type and its metadata.
   * Defaults to `public` if not set.
   * See [Visibility of Groups and Group Types](../concepts/grouping-and-bundling#visibility-of-groups-and-group-types).
   */
  visibility?: "public" | "internal" | "private";
  [k: string]: unknown;
}
export interface Tombstone2 {
  /**
   * [ORD ID](../concepts/identifiers.md#ord-id) of the ORD resource/taxonomy that has been removed.
   */
  ordId?: string;
  /**
   * Group ID of the group that has been removed.
   */
  groupId?: string;
  /**
   * Group Type ID of the group type that has been removed.
   */
  groupTypeId?: string;
  /**
   * The date when the ORD resource/taxonomy was removed.
   * This is related to the `sunsetDate` that can be set to announce a resource as deprecated *before* the removal and setting of a tombstone.
   *
   * The date format MUST comply with [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339#section-5.6).
   */
  removalDate: string;
  /**
   * Optional description, notated in [CommonMark](https://spec.commonmark.org/) (Markdown).
   *
   * The description of a Tombstone MAY be added to the changelog of the removed resource by an ORD aggregator.
   */
  description?: string;
  [k: string]: unknown;
}
