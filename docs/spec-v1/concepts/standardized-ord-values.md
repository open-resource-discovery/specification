---
sidebar_position: 9
title: Standardized ORD Identifiers
description: Registry of identifiers and keys standardized or reserved by the ORD specification.
---

# Standardized ORD Identifiers

The ORD specification reserves the `ord:` namespace for identifiers it defines in extensible fields.
Vendors MUST NOT define custom values in this namespace.

This page registers standardized `ord:` identifiers and other reserved ORD entries.
An identifier is not standardized merely because it uses the `ord:` namespace.

General namespace, Vendor, and Product registration belongs in separate registries.
This page covers only specification-defined identifiers and reserved entries, including `customer:vendor:Customer:`.
Vendor-specific labels are defined by their namespace owners and are outside this registry.

## Concept IDs

| Property | Value | Meaning |
| --- | --- | --- |
| Resource definition or Overlay `purpose` | `ord:ai-enrichment` | An AI-enriched representation of the same underlying resource. |
| Resource definition or Overlay `purpose` | `ord:agent-security-permissions` | Security permissions an AI agent requires to access the resource. |
| `relationType` | `ord:orchestrates` | A workflow Capability orchestrates the target API Resource as part of a multi-step workflow. |
| `relationType` | `ord:patches` | The source ORD Overlay patches the related resource. |

## Labels (on ORD Resources)

No label key in the `ord:` namespace is currently standardized.
Future standardized label keys MUST be registered on this page before providers use them.

## Specification IDs

| Property | Value | Meaning |
| --- | --- | --- |
| Resource definition or Overlay definition `type` | `ord:overlay:v1` | An ORD Overlay document. |

## Group Types

No Group Type in the `ord:` namespace is currently standardized.
Future standardized Group Types MUST be registered on this page before providers use them.

## Reserved Vendor and Product Entries

| Kind | ORD ID | Meaning |
| --- | --- | --- |
| Vendor | `customer:vendor:Customer:` | Ownership is attributed to the customer or user of the described system. |

No Product ORD ID is currently reserved by the ORD specification.
Future reserved Vendor or Product entries MUST be registered on this page.
