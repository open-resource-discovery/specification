---
sidebar_position: 1
description: What problems is ORD solving and why create a new standard for this.
---

import { AlignmentDiagram } from "@site/src/components/OrdDiagrams";

# Why ORD?

ORD gives applications and services one way to describe their resources and capabilities, and gives consumers one way to discover them.
This page explains why that needs a standard of its own and what each role gains from it.
For a visual walkthrough, see the [ORD presentation](https://open-resource-discovery.github.io/presentation/) or the [ORD Introduction](../../introduction.mdx).

## Why create a new Standard?

Open standards already describe individual resources well.
[OpenAPI](https://www.openapis.org/) and [OData CSDL](http://docs.oasis-open.org/odata/odata/v4.0/odata-v4.0-part3-csdl.html) describe APIs, [AsyncAPI](https://www.asyncapi.com/) describes Events, and A2A Agent Cards describe agents.
None of them describes a whole application, service, or system landscape.

Consider an API catalog that lists the resources of many systems.
Each system exposes APIs and Events over different protocols, such as REST, OData, SOAP, or CloudEvents, and describes them in different definition formats.
The catalog has to answer questions that no single definition format answers:

- Which resources does a given system actually offer?
- Which definition formats describe them, and where can they be retrieved?
- How do the resources relate to each other, to products, and to business concepts?

Definition formats also differ in how much high-level information they carry, such as taxonomy, documentation links, or relationships between resources.
Without a common model, every consumer needs a custom adapter for every source, and static documentation can drift from what a running system exposes.

An API catalog is only one example.
A developer may want to understand a single system in its current state from one entry point.
An application may want to inspect a concrete system landscape and react to it, for example by finding available resources, generating clients, or establishing connectivity between systems.

> **ORD adds the missing high-level information and standardizes discovery.
> It complements existing open standards and does not replace them.**

## What ORD adds

ORD is a **decentralized** standard with no single system of record.
Each system describes itself, references its detailed definitions in their native formats, and makes this self-description crawlable from a single entry point.
The description can reflect what a system type offers in general, and also what a running system instance exposes, including its configuration and extensions.
See [Perspectives](../../spec-v1/concepts/perspectives.md) for how ORD separates these views.

ORD also specifies how [ORD Aggregators](../../spec-v1/index.md#ord-aggregator) bring the distributed descriptions together into a connected view of a system landscape.
Consumers can then understand individual systems and how the systems in a landscape relate to each other.
This enables automation, central platform services, and other metadata-driven use cases, and lets responsibilities be shared instead of being solved by every system again.

## One standard instead of many integrations

Without an aligned standard, every consumer that needs metadata integrates separately with every provider it is interested in.
Each new consumer adds work for every provider, and each new provider adds work for every consumer.

With ORD, a provider implements one interoperability standard, and consumers read the combined metadata from an ORD Aggregator.
The integration effort per provider no longer grows with the number of consumers, and the effort per consumer no longer grows with the number of providers.

<AlignmentDiagram />

## The ORD Ecosystem

The value of ORD grows with the ecosystem that adopts it.
The more providers publish ORD and the more consumers build on it, the more each party gains.
What an adopter gains depends on its role:

- An application or service that publishes its metadata through ORD is an [ORD Provider](#benefits-to-ord-providers).
- An application or service that uses ORD metadata is an [ORD Consumer](#benefits-to-ord-consumers).

A system can take both roles.

## Benefits to ORD Providers

<a id="reduce-total-cost-of-ownership-for-metadata-integration"></a>

### Publish once for many use cases

At SAP, many applications and services rely on machine-readable metadata about a system's capabilities and resources.
Without ORD, describing and exchanging this metadata would require a separate integration and service provider interface (SPI) for each interested consumer.
With ORD, a provider implements **one aligned standard** that serves many use cases, which reduces the number of APIs and integrations to build and maintain.

The same description supports two perspectives:

- The **static catalog** view describes what a system type or version offers, for example for the [SAP Business Accelerator Hub](https://api.sap.com/).
- The **runtime** view describes what a specific system instance exposes, including customer-specific configuration and extensions.

<a id="profit-from-having-less-integrations"></a>

### Fewer integrations to maintain

Providers publish to a small number of ORD Aggregators instead of integrating with each consumer.
At SAP, these are the SAP Business Accelerator Hub for the static catalog and the Unified Metadata Service (UMS) for the combined static and dynamic view.
Consumers retrieve the information from the aggregators, so providers avoid point-to-point integrations.
See [SAP: shared metadata, connected views](../../introduction.mdx#sap-shared-metadata-connected-views) for the architecture.

<a id="profit-from-ord-consumer-use-cases"></a>

### Benefit from consumer use cases

Providers automatically benefit from the use cases that [ORD Consumers](#benefits-to-ord-consumers) build for shared customers.
ORD Consumers often solve problems that many applications share, and provide a more consistent and integrated experience to customers.
Some of this work would otherwise fall to each provider.

## Benefits to ORD Consumers

<a id="reduce-total-cost-of-ownership-for-metadata-integration-1"></a>

### One shared standard to support

ORD is an **aligned interoperability standard** that serves as a common denominator of shared understanding.
Providers may manage their metadata differently internally, but they express it the same way for external consumers.
A consumer supports one shared standard instead of many application-specific ones.

ORD Aggregators collect and expose the ORD information centrally.
This saves consumers from point-to-point integrations with each provider they are interested in.

<a id="benefit-from-already-established-standard-and-integrations"></a>

### Extend an established standard

If a consumer needs information that ORD does not cover yet, it can propose aligning it through the ORD standard.
This avoids inventing a new SPI and convincing every provider to build another integration.
Because providers and aggregators already implement ORD, adding information is much cheaper for all parties.

[Capabilities](../../spec-v1/interfaces/Document.md#capability) further reduce the effort to introduce new capability and metadata discovery scenarios.

## Where to go next

- [ORD Introduction](../../introduction.mdx) for how ORD works end to end.
- [Specification overview](../../spec-v1/index.md) for roles, transport, and the ORD document.
- [ORD presentation](https://open-resource-discovery.github.io/presentation/) for a guided visual walkthrough.
