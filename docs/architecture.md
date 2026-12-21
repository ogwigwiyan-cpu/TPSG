# TPSG architecture and product foundation

> Read the [Master Platform Blueprint v2](master-platform-blueprint-v2.md) for the TPSG product map, full sitemap, journeys, and review gates. Read the separate [ZAR master technical specification](zar-master-spec-v1.md) for its economic intelligence engines, metric definitions, data/source boundaries, and gated delivery plan. Both are review drafts; neither approves live data collection or extensive feature development.

## Purpose

TPSG (The People Shall Govern) is a citizen-led civic operating system for participation, collective action and continuous public accountability in South Africa. Its purpose is to help people understand public decisions, set shared priorities, organise lawful action, and follow public commitments through to evidence of delivery.

The product is organised around three connected pillars:

1. **Citizen Agenda** — people surface needs, deliberate, prioritise and shape community-to-national agendas.
2. **Citizen Power** — people coordinate participation, skills, resources and economic choices while keeping their individual rights and choices.
3. **Citizen Oversight** — people compare public commitments with reported delivery, expenditure and evidence, and follow matters through response and verification.

TPSG is not a political party, an election tool, or a government authority. It can organise and inform participation; it cannot claim powers held by Parliament, courts, municipalities or public institutions.

## Status legend

- **Confirmed by the master brief:** a requirement stated directly in the brief.
- **Recommended:** a product or technical choice for review, not an approved organisational policy.
- **Open decision:** requires TPSG governance, legal, community or technical agreement before it becomes a production rule.

## Product boundaries

- Keep TPSG, the National Skills Database (NSD) and ZAR distinct systems with clear purposes and separate data stores.
- Use consented, purpose-limited identity linking where a person chooses to use more than one system. Do not copy full profiles between systems.
- Show the source, date, geography, method and verification status for consequential facts.
- Label citizen reports, allegations, estimates, official data and verified findings differently.
- Do not make a public report, support count or consultation result look like an official decision or a binding vote.
- Give people a way to correct, withdraw or challenge their own participation and personal information.
- Treat all sample content in the current interface as prototype data. It is not a report about a real ward, municipality, project or public official.

## Module map

| Module | Main pillar | Supporting pillars and purpose |
| --- | --- | --- |
| Public home page | All three | Explains TPSG, participation, the three pillars, NSD and ZAR in plain language. |
| Registration and profiles | Enabling service | Minimal identity, chosen location and interests; feeds participation only with consent. |
| Citizen Agenda | Agenda | Needs, proposals, consultations, prioritisation, manifesto and constitution drafting. |
| Collective Voting Block | Power + Agenda | Shared national agenda, transparent aggregation, equal party/candidate response, public commitments, and post-election accountability; individual ballots and preferences remain private. |
| Participation and collective action | Power | Initiatives, surveys, collaboration, volunteer and resource mobilisation. |
| Oversight dashboard | Oversight | Commitments, projects, budgets, procurement, service reports, evidence and escalation history. |
| Legislation and policy | Agenda + Oversight | Plain-language guides, source documents, deadlines, submissions and status tracking. |
| ZAR economic participation | Power | Local business discovery, purchasing information, collective purchasing and impact. |
| NSD skills and employment | Power | Skills, training, qualification, employment and labour-market services. |
| Community development | Agenda + Power + Oversight | Propose, organise and monitor practical local solutions. |
| Knowledge and transparency library | All three | Searchable rights, government responsibilities, budgets, plans, laws and participation guides. |

The dashboard should make the link between a citizen priority, a public commitment, a project or budget item, a citizen report, an institutional response, corrective action and verification visible as one traceable journey.

## Ecosystem relationship

TPSG owns civic participation and accountability workflows. NSD owns skills intelligence and employment services. ZAR owns economic participation and purchasing services. A shared sign-in may be offered later, but each system keeps independent authorisation, records and privacy notices. Data exchange must use a narrow, documented contract and an explicit user choice. A TPSG account must not imply membership in NSD or ZAR.

## Roles and permissions

| Role | Can do | Cannot imply |
| --- | --- | --- |
| Public visitor | Read public information, sources, published priorities and aggregate dashboards. | Identity verification or formal participation. |
| Citizen participant | Submit and edit their own proposals/reports, join consultations, follow matters and manage consent. | Authority to speak for a whole ward or community. |
| Community facilitator | Convene a defined process, help organise contributions and publish minutes under an auditable role. | Power to silently change citizen submissions or results. |
| Moderator | Apply published safety and content rules, hide risky material, record reasons and support appeals. | Proof that a disputed allegation is true. |
| Evidence reviewer | Review attachments and source quality, record verification status and notes. | Institutional investigation or legal finding. |
| Institutional responder | Reply on behalf of an organisation only after affiliation and authority are verified. | Endorsement by TPSG or independent verification. |
| Steward / administrator | Manage configured spaces, roles, retention and platform operations. | Ownership of citizen data or unilateral policy authority. |
| Auditor | Read access and audit history within an agreed scope. | Permission to alter the source record. |
| Integration service | Ingest named public sources through scoped credentials and preserve provenance. | Permission to access member-only personal information. |

Production permissions should be role-based, least-privilege and scoped by organisation, process and geography. Every privileged change needs an actor, timestamp, reason and before/after record.

## System architecture

### Interface layer

- Responsive, keyboard-accessible and low-bandwidth public site and member workspace.
- Plain-language explanations, original source links and clear labels for sample, official, reported and verified information.
- Progressive enhancement: core public information remains readable when JavaScript or a data integration is unavailable.
- Localization is a design requirement. The first language set and translation governance are open decisions.

### Civic workflow layer

Owns proposals, deliberation, consultation, initiative participation, issue reports, institutional responses, escalation and verification. Workflows are append-only where history matters: later corrections add a new event instead of erasing the fact that a status changed.

### Intelligence layer

Provides search, deduplication suggestions, summarisation and aggregate trend analysis. Any AI-generated text must link back to its source records, show that it was generated, expose uncertainty and allow human correction. AI must not decide who is credible, suppress a political view, score a citizen, make eligibility decisions, or publish or submit on a person's behalf.

### Execution and integration layer

Small adapters import or link source data and preserve the source URL, retrieval time, update cadence, licence/terms and transformation history. Start with read-only public sources. Do not scrape or automate a submission to a public institution without an approved integration and permission.

### Data and identity layer

Recommended production direction: PostgreSQL with a clear system boundary, separate schemas or projects for TPSG, NSD and ZAR, an identity mapping table that stores only purpose-specific opaque identifiers, and access policies enforced at the database/API boundary. An existing TPSG Supabase project is now connected to the Supabase account and active after restoration. Its recorded migration history contains tpsg_foundation_core; the current public schema query returned no tables, and existing custom schemas are present. The static prototype is not connected to this project. Inspect its migrations, schemas and access policies before making any schema change.

### Hosting and delivery

GitHub is the authoritative source for code, documentation and change history. The current prototype is plain HTML/CSS/JavaScript and can be served as a static site. GitHub Pages is a possible zero-cost public prototype host for this public repository. It must contain no secrets, personal information or private submissions. An authenticated application and evidence store need a separately reviewed host and backend. The master brief specifies Google Sites as the initial public portal, with independently hosted apps embedded where supported. Test the actual Vercel deployment because external sites can block embedding, and retain direct-link fallbacks. Google Sites must not become a second source of truth for application code.

## Data model

Recommended core records:

- **Account**: authentication subject and account lifecycle; no public profile fields by default.
- **Participant profile**: optional display name, contact preferences and consent receipts, stored separately from public submissions.
- **Geography reference**: stable codes for province, municipality and ward, with dataset version and effective dates.
- **Process / consultation**: purpose, owner, eligible participants, open/close dates, rules, source documents and result publication policy.
- **Proposal / priority**: author, text, category, location scope, status, support events and moderation/appeal history.
- **Institution / responsibility**: verified organisation and the responsibilities it represents in a process.
- **Commitment / deliverable / milestone**: responsible institution, source document, target, deadline, status and reporting cycle.
- **Project / budget snapshot / procurement record**: source identifier, planned and actual amounts where available, period, data quality and update time.
- **Service report / evidence item**: reporter, coarse location, category, private attachment reference, consent, redaction state and verification status.
- **Response / escalation / status event**: immutable timeline of submissions, replies, referrals, corrective action and verification.
- **Source record**: publisher, title, URL, publication date, retrieval date, coverage, licence/terms, method and limitations.
- **Audit event**: actor, action, target, time, reason and change details.

Candidate relationships:

```mermaid
erDiagram
  PROCESS ||--o{ PROPOSAL : contains
  PROFILE ||--o{ PROPOSAL : authors
  PROPOSAL ||--o{ SUPPORT_EVENT : receives
  INSTITUTION ||--o{ COMMITMENT : owns
  COMMITMENT ||--o{ MILESTONE : defines
  PROJECT ||--o{ BUDGET_SNAPSHOT : has
  PROJECT ||--o{ PROCUREMENT_RECORD : cites
  SERVICE_REPORT ||--o{ EVIDENCE_ITEM : includes
  SERVICE_REPORT ||--o{ RESPONSE : receives
  SERVICE_REPORT ||--o{ STATUS_EVENT : tracks
  SOURCE_RECORD ||--o{ COMMITMENT : supports
  SOURCE_RECORD ||--o{ BUDGET_SNAPSHOT : supports
  ACCOUNT ||--o{ CONSENT_RECEIPT : grants
```

This is a proposed conceptual model, not a migration or approved schema. Exact retention, identity assurance, location precision and public/private boundaries need a privacy and threat review before production data is collected.

## Integration shortlist

Research found credible public or open-source components. These are candidates for evaluation, not approved dependencies.

| Need | Candidate | Fit and constraint |
| --- | --- | --- |
| Participatory processes | [Decidim](https://docs.decidim.org/) | Open-source participation platform with proposals, deliberation and participatory budgeting. It is a mature Rails application, so compare deployment, governance workflow and operating capacity before adopting or integrating. |
| Community reporting | [Ushahidi documentation](https://docs.ushahidi.com/) | Designed around collecting reports with what/when/where context. Evaluate current product, licensing, moderation and support before use; citizen reports still require TPSG provenance and safety rules. |
| Public data catalogue | [CKAN](https://github.com/ckan/ckan) | Open-source data portal with catalogue and APIs. Consider it if the library grows into a maintained, searchable dataset service; it is likely too much for the first static prototype. |
| Municipal finance | [National Treasury Municipal Finance Data](https://municipaldata.treasury.gov.za/) and its [API documentation](https://municipaldata.treasury.gov.za/docs) | Machine-readable municipal financial information. Preserve period, data source and caveats; Treasury notes completeness and integrity are still being verified. |
| Public procurement | [National Treasury Transparency Portal](https://data.etenders.gov.za/) | Offers OCDS-compatible procurement data and a JSON API; the published data is a subset of eTender information. Do not present it as a complete procurement universe. |
| Ward and municipality references | [Municipal Demarcation Board Spatial Knowledge Hub](https://spatialhub-mdb-sa.opendata.arcgis.com/) | Official boundary and ward-map source. Pin dataset version/effective dates and verify the actual licence and update process before importing. |
| Legislative participation | [Parliament Have Your Say](https://www.parliament.gov.za/have-your-say) | Official submissions, petitions and oversight participation routes. TPSG can explain and link to these processes; do not imply a TPSG submission is an official filing. |

## Security, privacy and civic trust

- Complete a POPIA-informed purpose, lawful-basis and data-flow review before collecting identifiable participation or evidence. The [Protection of Personal Information Act](https://www.gov.za/documents/protection-personal-information-act) is the primary source; this document is a design checklist, not legal advice.
- Minimise collection. Ask for ward/municipality only when it is useful; do not require a street address for general participation.
- Treat political opinions, precise location, contact details and uploaded evidence as sensitive. Keep private by default, redact metadata and restrict access before publishing an attachment.
- Separate identity from public content where possible. Publish counts and aggregate results rather than participant lists unless a person explicitly chooses public attribution.
- Define data retention, export, correction, deletion, incident response, access logging, moderation appeals and child participation rules before launch.
- Enforce row-level access policies in production and test both allowed and denied paths. Never put database service-role secrets in browser code or a public repository.
- Use rate limits, abuse reporting, content review and protections against coordinated manipulation. A support count is a participation signal, not verified public consensus.
- Preserve minority positions and publish consultation rules, turnout/coverage limits, moderation actions and result methodology.
- AI is assistive only. Keep a human accountable for verification, decision and publication.

## Confirmed requirements versus open decisions

### Confirmed by the brief

- Three pillars: Citizen Agenda, Citizen Power and Citizen Oversight.
- Ten platform modules listed above.
- TPSG, NSD and ZAR remain distinct and may connect with explicit consent and access controls.
- Evidence provenance, verification labels, measurable accountability and citizen follow-through matter.
- Reuse of appropriate open-source software, APIs and public datasets should be assessed.
- GitHub is the authoritative code repository.

### Open decisions before real participation

1. Who governs TPSG spaces and who may create, close or moderate a public process?
2. What participation is open to anyone and what, if anything, requires identity/age/citizenship checks?
3. Which languages launch first, who approves translations and how are community terms handled?
4. What is the evidence standard for reports, verification, responses and escalation?
5. What lawful basis, consent text, retention schedule and appeal path apply to every personal-data flow?
6. Which official source is authoritative for each indicator, who maintains ingestion and what happens when it is stale?
7. How are NSD and ZAR identity links requested, revoked and audited?
8. Which data host, region and operators meet security, privacy, cost and continuity requirements?
9. Which consultation outcomes are descriptive signals versus formally authorised decisions?
10. Which pilot municipality/community and community partners will test usability and governance?

## Research references

- [South African POPIA source](https://www.gov.za/documents/protection-personal-information-act)
- [Decidim documentation](https://docs.decidim.org/)
- [Ushahidi platform documentation](https://docs.ushahidi.com/)
- [CKAN source repository](https://github.com/ckan/ckan)
- [National Treasury municipal finance portal](https://municipaldata.treasury.gov.za/)
- [National Treasury municipal finance API](https://municipaldata.treasury.gov.za/docs)
- [National Treasury eTender transparency portal](https://data.etenders.gov.za/)
- [Municipal Demarcation Board Spatial Knowledge Hub](https://spatialhub-mdb-sa.opendata.arcgis.com/)
- [Parliament Have Your Say](https://www.parliament.gov.za/have-your-say)
- [Supabase architecture](https://supabase.com/docs/guides/getting-started/architecture) and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)


## Current build and integration state

The Next.js implementation baseline comes from the existing `feature/geographic-foundation` branch. The `codex/tpsg-public-foundation` branch adds public pages for the three pillars and keeps account access closed by default. Those pages use product explanations only; they do not read from or write to Supabase.

A read-only inspection of the active TPSG Supabase project found one applied migration, `tpsg_foundation_core`, and 22 domain tables across the `system`, `geography`, `identity`, `civic`, `taxonomy` and `audit` schemas. RLS is enabled on those tables and none has an RLS policy. The database has no public `profiles` table. The existing application branch includes separate migrations for `public.profiles`, `public.profile_capabilities` and a second geography hierarchy; those migrations are not applied and do not match the live database model.

Do not connect registration, onboarding, public reports or evidence uploads to the live database until the application model, schema exposure, grants and row-level policies have been reconciled and reviewed. No Supabase schema changes were made during this inspection.

GitHub's Vercel integration reported a Ready preview deployment for this branch: https://tpsg-git-codex-tpsg-public-foundation-ogwigwiyan-cpus-projects.vercel.app. The Vercel API connector still returns 404 for project and deployment lookup, so detailed runtime inspection remains unavailable.
