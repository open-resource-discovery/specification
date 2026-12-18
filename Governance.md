# Governance

The Open Resource Discovery (ORD) project is governed by the **ORD Steering Committee** under the [NeoNephos Foundation](https://neonephos.org/projects), a [Linux Foundation Europe](https://linuxfoundation.eu) project.

The authoritative governance materials: committee composition, decision-making process, charter, meeting cadence, and contribution policies: are maintained in the dedicated steering repository:

> **[github.com/open-resource-discovery/steering](https://github.com/open-resource-discovery/steering)**

This document summarizes how that governance interacts with the Community Specification License process for the specification developed in this repository.
The Community Specification procedures below are a proposal requiring reconciliation with the project charter.

## Charter Authority

The [official ORD Technical Charter](https://lfx-cdn-prod.s3.us-east-1.amazonaws.com/project-artifacts/open-resource-discovery/open-resource-discovery_Charter.pdf?v=1782924071086) states that it was adopted on June 16, 2026.
Its repository publication location is [steering/CHARTER.md](https://github.com/open-resource-discovery/steering/blob/main/CHARTER.md).
Section 2 assigns technical oversight to the TSC.
Section 3 distinguishes consensus from TSC voting, requires at least fifty percent of voting members for meeting quorum, and sets the applicable voting thresholds.
Section 7.c requires a two-thirds vote of the entire TSC for license exceptions.
Section 8.a requires a two-thirds vote of the entire TSC and LF Europe approval for charter amendments.
Publication of the charter does not itself grant Working Group Approval or approve this licensing proposal.

## 1. Roles

- **Steering Committee**: Technical oversight under Section 2 of the charter.
  See the [TSC roster](https://github.com/open-resource-discovery/steering/blob/main/OWNERS.md) for current membership.
- **Maintainers**: Day-to-day technical stewardship of the specification, review of pull requests, consensus determinations, and coordination of appeals.
- **Editor**: Ensures that the specification accurately reflects approved decisions and follows the project's formatting and content rules.
- **Contributors**: Anyone who submits a Contribution under the project's accepted contribution terms.
- **Participants**: All Contributors collectively, subject to the Community Specification License.

The Working Group must formally designate one or more Maintainers and an Editor. Their appointments and the canonical roster remain open governance items listed below.

## 2. Decision Making

**2.1. Consensus-based.** Decisions on the specification are made through a consensus process among Working Group Participants. Maintainers organize that process and determine consensus in good faith based on the dominant view of the Participants and the substance of support and objections. The agreement of all Participants is preferred but not required. Evidence of consensus must be recorded in a public pull request, issue, or published meeting minutes.

**2.2. Appeals.** A decision may be appealed via a GitHub issue or pull request. Appeals are considered by the Maintainers in good faith and receive a written response within a reasonable time. Unresolved appeals may be escalated to the Steering Committee.

## 3. Ways of Working

The project follows the consensus-based due process principles described in [Section 3 of the Community Specification Governance Policy 1.0](https://github.com/CommunitySpecification/Community_Specification/blob/8a05e46d768ac0525af882b619c42f3380a9e869/05-governance.md): openness, lack of dominance, balance, coordination and harmonization, consideration of views and objections, and written procedures.

Information disclosed in connection with public Working Group activities, including meetings, Contributions, and submissions, is not confidential regardless of any marking to the contrary. If the Working Group uses a private repository, its contents must not be publicly disclosed without Working Group Approval.

## 4. Specification Development Process

ORD follows the four stages defined by the Community Specification process: **Pre-Draft**, **Draft Specification**, **Working Group Approval**, and **Publication**. Technical releases are cut from `release/vX.Y.Z` branches, tagged, and recorded in [`CHANGELOG.md`](./CHANGELOG.md). The procedure for granting Working Group Approval and publishing an Approved Specification remains an open governance item.

No Draft Specification or Approved Specification may be submitted to an external standards development organization (e.g., ISO/IEC or OASIS) without Working Group Approval. Any additional approval required by the Steering Committee remains applicable.

## 5. Code of Conduct

All participants are subject to the [LF Europe Code of Conduct](https://linuxfoundation.eu/policies/code-of-conduct). See [`Notices.md`](./Notices.md) for the designated points of contact.

## 6. Open Governance Items

The following items remain unresolved and should be completed and recorded as part of ORD's Community Specification adoption:

- Appoint one or more Maintainers and an Editor, and publish the canonical roster.
- Decide how contributors record assent to the Community Specification contribution terms.
- Define the exact approval, review, exclusion, publication, and immutable-release procedure for Draft and Approved Specifications.
- Reconcile the proposed Working Group roles, approval process, license boundaries, and contribution terms with the official project charter, and record any required TSC or LF Europe approvals.
- Appoint two project-specific confidential Code of Conduct reporting contacts in [`Notices.md`](./Notices.md).

## 7. Amendments

Changes to this governance document require TSC approval recorded in the [steering repository](https://github.com/open-resource-discovery/steering).
Any change that amends the project charter must also satisfy Section 8.a: a two-thirds vote of the entire TSC and LF Europe approval.
