# Licenses

This repository intentionally uses different licenses for the normative ORD
standard and for its machine-readable interfaces and implementation material.
The license follows the artifact, not the directory name or whether the
artifact contains technical requirements.

## Charter Requirements and Pending Alignment

The [official ORD Technical Charter](https://lfx-cdn-prod.s3.us-east-1.amazonaws.com/project-artifacts/open-resource-discovery/open-resource-discovery_Charter.pdf?v=1782924071086) states that it was adopted on June 16, 2026.
The [steering charter page](https://github.com/open-resource-discovery/steering/blob/main/CHARTER.md) provides the repository publication location.

Section 7.b.i and 7.b.iii require Apache-2.0 for new inbound and outbound code, and Section 7.b.ii also requires a Developer Certificate of Origin sign-off for new inbound code.
Section 7.b.iv requires Creative Commons Attribution 4.0 International (`CC-BY-4.0`) for documentation, and Section 7.b.v requires the Community Specification License for specifications.
Section 7.c permits alternative licenses on an exception basis, with approval by a two-thirds vote of the entire TSC.

The boundaries below remain a draft proposal requiring reconciliation with those requirements.
In particular, the Apache-2.0 default for non-normative documentation differs from Section 7.b.iv, and the Apache-2.0 alternative for normative schema sources requires confirmation of their code/specification classification or a recorded Section 7.c exception.
Do not treat publication of the charter as approval of either departure or of the license transition.
The effective release, treatment of legacy contributions, contributor assent, and any required approval records remain unresolved.

## Normative ORD Specification

The normative ORD standard is available under the **Community Specification
License 1.0** (`Community-Spec-1.0`). This currently comprises:

- the core specification and concept pages under `docs/spec-v1/`;
- the human-readable interface reference published from those sources; and
- the registered specification-extension documents under
  `docs/spec-extensions/`.

Normative YAML schema, OpenAPI, and UMS sources under `spec/v1/` and
`spec-extension/models/` are dual-licensed as
**`Community-Spec-1.0 OR Apache-2.0`**. The Community Specification alternative
places their normative requirements within the Specification; the Apache
alternative supplies the license used for generated implementation artifacts.

The exact tracked source paths and license expressions are enumerated in
[`REUSE.toml`](https://github.com/open-resource-discovery/specification/blob/main/REUSE.toml).
Navigation, examples, generated diagrams, and the interactive schema explorer
are not made normative merely because they are published on the documentation
site.

The full license text is available in
[`LICENSES/Community-Spec-1.0.txt`](./LICENSES/Community-Spec-1.0.txt).
The patent commitments apply only within the scope defined by
[`Scope.md`](https://github.com/open-resource-discovery/specification/blob/main/Scope.md);
the copyright license assigned to an artifact does not expand that patent
scope.

## Schemas, Packages, Examples, and Tooling

The following are licensed solely under the **Apache License, Version 2.0**
(`Apache-2.0`):

- every generated JSON Schema and machine-readable copy of the normative YAML
  sources, including files
  under `src/generated/`, `dist/`, `static/spec-v1/interfaces/`, and
  `static/spec-extension/`;
- generated TypeScript types and the
  `@open-resource-discovery/specification` npm package;
- examples, generated example pages, and generated schema diagrams;
- validators, build tooling, Docusaurus/site code, configuration, automation,
  and other implementation material.

Unless a file is explicitly listed as normative specification material or
carries another license marker, Apache-2.0 is the repository default. The full
Apache-2.0 text is in
[`LICENSES/Apache-2.0.txt`](./LICENSES/Apache-2.0.txt).

## Derived Artifacts

The generated Markdown/HTML interface reference is published as part of the
human-readable normative specification under `Community-Spec-1.0`. Its YAML
sources remain available under both licenses; generated JSON Schemas,
TypeScript declarations, UMS artifacts, and npm distributions use the
`Apache-2.0` alternative. This distinction is intentional and lets the
human-readable specification and machine-readable implementation artifacts
follow different distribution terms without removing the Apache grant from
the source.

## Per-File Licensing

There is no rule that one of these licenses takes priority over the other.
The applicable license is determined per artifact. Tracked-file license and
copyright information is recorded in
[`REUSE.toml`](https://github.com/open-resource-discovery/specification/blob/main/REUSE.toml);
the [REUSE compliance report](https://api.reuse.software/info/github.com/open-resource-discovery/specification)
checks that mapping.

## Implementing ORD

The Apache-2.0 license of the npm package and generated interfaces does not
record Community Specification License acceptance on behalf of an implementer.
Section 2.1.3 of the Community Specification License describes the acceptance
routes for its direct patent grants: include the license with a source
implementation, include it in the notices or documentation accompanying a
non-source distribution, or have an authorized representative submit a pull
request or commit to this repository's
[`Notices.md`](https://github.com/open-resource-discovery/specification/blob/main/Notices.md)
identifying the implementer and ORD version.

Review the reciprocal patent grant in Section 2.1.2 and the separate licensing
commitment in Section 2.2 before selecting an acceptance route. Contributor
assent and implementer acceptance serve different purposes; a DCO sign-off
alone does not record assent to these specification terms.
