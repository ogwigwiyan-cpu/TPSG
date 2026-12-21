# TPSG implementation plan

> The [Master Platform Blueprint v2](master-platform-blueprint-v2.md) is the TPSG requirements review draft. The separate [ZAR master technical specification](zar-master-spec-v1.md) covers the ZAR economic product and its Phase 0 audit. Keep the current public foundation as a sample-only concept; extensive work on either system remains gated on architecture, pilot, privacy, and source-access review.

This plan turns the master brief into a staged build. Requirements from the brief are treated as confirmed; implementation choices below remain recommendations until TPSG's governance and community process accepts them.

## Phase 0 — foundation and decisions

**Deliverables in this branch**
- A product and architecture map for all three pillars, ten modules, NSD/ZAR boundaries, user roles, proposed records, integrations and privacy controls.
- A responsive, interactive front-end prototype with clearly marked sample information.
- No account creation, public reports, voting, uploads, database, analytics or external API calls.

**Decisions to resolve before collecting real citizen data**
- Operating governance and moderator/evidence reviewer appointments.
- Consent and lawful basis for each data flow; privacy notice, retention and deletion schedule.
- Which content is public, what location precision is safe and whether any identity assurance is needed.
- Language priorities and translation approval process.
- Evidence and verification rules, appeals, consultation result methodology and publication thresholds.
- Pilot community and partner organisations.

## Phase 1 — public prototype

The current prototype demonstrates the navigation and information architecture across the home view, Citizen Agenda, Citizen Power, Citizen Oversight, legislation, community projects, NSD, ZAR and the knowledge library.

Use only sample records. Interactions such as supporting a priority, following a matter, entering an area label or drafting a report change the current page only. They do not write to a database, send a request or persist after reload. This is suitable for usability walkthroughs and stakeholder review, not public participation.

## Phase 2 — governed pilot workflows

After governance, privacy, legal and security review:

1. Choose a pilot workflow, preferably one agenda consultation and one service issue lifecycle.
2. Define publication rules, moderation appeals, evidence levels, institution responses and clear escalation destinations.
3. Select hosting and backend based on data location, access needs, operator capability, cost and incident response.
4. Implement authentication only for actions that need it; keep public information open.
5. Add Postgres records and database-enforced access policies. Supabase is a candidate, not a settled choice.
6. Keep participant identity separate from public content. Store consent receipts and changes.
7. Add private file storage only after upload scanning, redaction, retention and access rules are designed.
8. Test accessible, low-bandwidth and assisted/offline participation with community members.
9. Publish the data dictionary, moderation rules, consultation method and service-level expectations.

### Pilot exit criteria

- A participant can understand the purpose, eligibility and effect of each action before taking it.
- A participant can withdraw or correct their contribution and find the applicable privacy/contact route.
- Public displays distinguish proposals, reports, official responses and independently reviewed evidence.
- Moderation, privileged role changes and status changes create an auditable history.
- Database policies prevent users from reading or changing another person's private information.
- A tested incident-response and backup/recovery owner is named.

## Phase 3 — public data and institutional workflows

Add one integration at a time, starting read-only:
- Link municipal budget and finance records to a source, reporting period and data-quality note.
- Link public procurement records through the National Treasury portal and preserve its coverage limitations.
- Version and refresh official municipality and ward references.
- Link legislative consultations to Parliament's source notice, deadline and official submission route.
- Add a catalogue or map only when a concrete user workflow needs it.

Every adapter needs an owner, update schedule, error/staleness state, source terms and reconciliation process. Do not convert incomplete public data into a complete-looking score.

## Phase 4 — ecosystem connections

Offer deliberate, separately consented entry points to NSD and ZAR. Define a versioned API contract and minimum data exchange. Keep the three systems independently operable, with distinct access controls, notices and retention. Add aggregated cross-system measures only after measurement definitions and privacy safeguards are approved.

## ZAR delivery sequence

The detailed ZAR scope is documented in [docs/zar-master-spec-v1.md](zar-master-spec-v1.md). Its first phase is an asset, Supabase, Vercel, source-permission, privacy, and architecture audit. Subsequent phases cover an evidence-based affordability MVP, confidential business-cost intelligence, source-linked legal/policy interventions, and carefully defined macroeconomic modelling. The PPR measure remains undefined until its owner supplies a definition. Do not add ZAR schema or payment workflows to the current TPSG foundation during the review phase.

## Delivery and cost approach

- Keep code and decisions in GitHub. The static prototype has no package dependencies and can be hosted as a public GitHub Pages site if that setting is enabled.
- Do not place credentials, service keys or personal information in GitHub, browser code or demo fixtures.
- Use free or low-cost hosted services only after checking current limits, location, backup, egress and upgrade costs. Current price and quota values change, so confirm before deployment.
- Cache public source data and store provenance so dashboard views do not call upstream APIs on every page load.
- Add a small, purposeful service only when a tested workflow requires it. Avoid operating a national-scale stack for a prototype.

## Measures for the pilot

Measure whether people can:
- Explain the difference between the three pillars and the role of NSD/ZAR.
- Find a relevant participation route and its deadline.
- Trace a priority or report from submission to response and verification.
- Identify a source, update time and limitations for a displayed public claim.
- Correct, withdraw or appeal a contribution.
- Complete the central tasks using a mobile device and a low-bandwidth connection.

Reach, submissions and support counts should be reported with coverage and participation-method limits. They must not be presented as a representative survey unless the method supports that conclusion.


## Current implementation track

The first build slice is a public-facing, mobile-responsive explanation of Citizen Agenda, Citizen Power and Citizen Oversight. It establishes the product journey from citizen priority to public commitment, reported progress, institutional response and evidence review. The content is illustrative and does not claim live coverage, participation or institutional activity.

Account routes remain closed unless the server-side `TPSG_PILOT_AUTH_ENABLED=true` flag and Supabase public configuration are present. Keep the flag false while the current application schema and the active database schema are being reconciled. Do not run the branch's existing public-profile migrations against the live project as part of this work.

Next delivery work should:
1. Decide the first governed pilot workflow and its participation, moderation, appeal and publication rules.
2. Map the current Next.js data model onto the existing canonical TPSG schemas or document a reviewed migration path.
3. Define table-specific access rules and exposed-schema grants; do not apply a blanket `auth.uid()` policy to every table.
4. Confirm private/public data boundaries and test allowed and denied access paths before opening registration.
5. Restore Vercel API project access, then compare API diagnostics with the Ready preview status reported by GitHub.
