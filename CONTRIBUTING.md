# Contributing to Open Resource Discovery

## Code of Conduct

All members of the project community must abide by the [LF Europe Code of Conduct](https://linuxfoundation.eu/policies/code-of-conduct).
Only by respecting each other can we develop a productive, collaborative community.
Report abusive, harassing, or otherwise unacceptable behavior confidentially as described in [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) and [`Notices.md`](./Notices.md). Do not submit Code of Conduct reports through public GitHub issues.

## Contributor License Agreement

The normative Open Resource Discovery standard is developed under the [**Community Specification License 1.0**](./LICENSES/Community-Spec-1.0.txt). Normative YAML schema, OpenAPI, and UMS sources are additionally available under Apache-2.0, while generated implementation artifacts remain Apache-2.0-only. Before a first contribution can be merged, contributors must agree to the [Community Specification Contributor License Agreement](./Community_Specification_Contributor_License_Agreement.md), which binds participants to the specification's license, governance, and contribution policies, and the [LF Europe Code of Conduct](https://linuxfoundation.eu/policies/code-of-conduct).

> **Open question:** Whether agreement is captured via an automated CLA bot (e.g., EasyCLA) or via another mechanism is to be decided by the [ORD Steering Committee](https://github.com/open-resource-discovery/steering).

### Charter Requirements

The [official ORD Technical Charter](https://lfx-cdn-prod.s3.us-east-1.amazonaws.com/project-artifacts/open-resource-discovery/open-resource-discovery_Charter.pdf?v=1782924071086), adopted June 16, 2026, defines the project contribution requirements in Section 7.
All new inbound code contributions must carry a [Developer Certificate of Origin](https://developercertificate.org/) sign-off under Section 7.b.ii, in addition to the Apache-2.0 requirement in Section 7.b.i.
The proposed Community Specification agreement does not replace that DCO requirement.
The charter requires `CC-BY-4.0` for documentation and the Community Specification License for specifications.
The draft per-path license mapping and contribution workflow below still require reconciliation with the charter, including any license exceptions approved under Section 7.c.
See [License.md](./License.md#charter-requirements-and-pending-alignment) and [Governance.md](./Governance.md#charter-authority).

## Contributing with AI-generated code

See [CONTRIBUTING_USING_GENAI.md](./CONTRIBUTING_USING_GENAI.md).

## Steps to Contribute

- Before implementing your change, create an issue that describes the problem you would like to solve or the code that should be enhanced. Please note that you are willing to work on that issue.

- The team will review the issue and decide whether it should be implemented as a pull request. In that case, they will assign the issue to you. If the team decides against picking up the issue, the team will post a comment with an explanation.

Should you wish to work on an issue, please claim it first by commenting on the GitHub issue that you want to work on. This is to prevent duplicated efforts from other contributors on the same issue.

If you have questions about one of the issues, please comment on them, and one of the maintainers will clarify.

## Contributing Code or Documentation

You are welcome to contribute code in order to fix a bug or to implement a new feature that is logged as an issue.

The following rules govern contributions:

- Normative, human-readable specification content is contributed under the [Community Specification License 1.0](./LICENSES/Community-Spec-1.0.txt). The exact tracked paths are listed in [`REUSE.toml`](./REUSE.toml).
- Normative YAML schema, OpenAPI, and UMS sources are contributed under `Community-Spec-1.0 OR Apache-2.0`.
- Generated machine-readable schemas, TypeScript types and UMS artifacts, npm artifacts, examples, validators, build tooling, and site code are contributed solely under the [Apache License, Version 2.0](./LICENSES/Apache-2.0.txt).
- A change may update artifacts under different licenses. For example, a dual-licensed YAML schema change may produce a human-readable reference published under `Community-Spec-1.0` and generated JSON and TypeScript artifacts distributed under `Apache-2.0`.
- See [`License.md`](./License.md) and [`REUSE.toml`](./REUSE.toml) for the authoritative per-path licensing.

## Specification Releases

A pull request that changes the published specification MUST NOT be merged unless a release will be created immediately afterward.

The documentation site is built from main, while versioned consumers use the tagged and NPM-published specification.

Delaying the release makes the documentation describe a contract that consumers cannot obtain as a release.

Batch related specification changes before merging them, not on main after the first contract-changing merge.

Documentation corrections that do not change the contract do not require a release.

Maintainers should follow the [release skill](.agents/skills/release/SKILL.md) for the complete procedure.

## Generated Artifacts and Review Process

This repository checks in certain generated files (TypeScript types and UMS types). We intentionally commit these artifacts so pull requests clearly show the impact on those interfaces and downstream consumers during review.

- What is generated: TypeScript interfaces under `dist/generated/spec/v1` and `src/generated`, JSON Schemas and human-readable interface reference pages, and UMS types under `static/spec-v1/interfaces/`.
- How to generate: run `npm run generate` (this executes the spec toolkit and copies results via the postgenerate step).

### CI verification

To prevent accidental divergence, our CI runs `npm run generate` and fails if it produces changes that are not committed. This protects the main branch from merging updates that forgot to regenerate.

### Local pre-commit hook (optional)

We provide a pre-commit hook via [Lefthook](https://github.com/evilmartians/lefthook) that automatically runs `npm run generate` before each commit and re-stages any changed files. This helps ensure generated artifacts are always included.

Enable it locally:

```
npm i -D lefthook
npx lefthook install
```

## Issues and Planning

- We use GitHub issues to track bugs and enhancement requests.

- Please provide as much context as possible when you open an issue. The information you provide must be comprehensive enough to reproduce that issue for the assignee.
