# ZAR — Master technical specification and build directive

**Version:** 1.0 review draft  
**Status:** Architecture and data-source review required. This document records product intent from the user-provided ZAR brief and translates it into a reviewable build plan. It is not approval to collect live data, enable accounts, run migrations, or launch commerce workflows.

## 1. Product definition

**ZAR** is an economic intelligence and citizen action system for South Africa. It helps people and businesses understand economic pressure, investigate evidence-supported causes, compare practical options, coordinate lawful interventions, and track whether those interventions produced measurable results.

ZAR is not only a shopping comparison service, business directory, campaign tool, or dashboard. It connects observation to action:

**economic condition → evidence and cause analysis → household or business option → collective or institutional intervention → response → implementation → measured outcome**

The first responsibility is citizen and business self-help. System-level action follows when evidence, authority, and a lawful route support it.

### Value order

- **Wishes:** dignity, greater economic agency, security, opportunity, and the ability to shape a more prosperous country.
- **Desires:** see where money and effort can have a meaningful effect; understand why costs change; see whether a proposed remedy worked.
- **Wants:** compare essentials, find credible local producers, reduce avoidable business friction, combine demand, and follow institutional responses.
- **Needs:** comparable data, source-linked explanations, useful tools, privacy, accessible journeys, and dependable records.
- **Necessities:** consent, accurate labels, correction and withdrawal routes, safe handling of business information, and clear separation between facts, reports, estimates, and forecasts.

Growth should come from usefulness, trusted evidence, and voluntary collaboration. Do not use coercive engagement, hidden persuasion, political targeting, or pressure to disclose sensitive information.

## 2. Boundaries and relationship to TPSG

ZAR has its own product purpose, records, access rules, and privacy notice. It is a connected but independent system beside TPSG and NSD.

- **TPSG** owns civic participation and public accountability workflows.
- **NSD** owns skills, education, employment, and career mobility services.
- **ZAR** owns economic intelligence, affordability, business cost analysis, purchasing, production opportunities, and the economic intervention record.

A user may choose a narrow connection between systems. Any identity or data exchange must have a specific purpose, be minimal, explicit, revocable, and auditable. Never infer or target political views from a person's purchases, employment, skills, location, or ZAR activity.

ZAR may link a documented economic problem to a TPSG Citizen Oversight record where that institution-facing workflow is appropriate. ZAR retains its economic observations, business records, and purchasing activity in its own boundary.

## Current baseline

The TPSG branch contains a public foundation and product documents; it does not contain a ZAR application or live ZAR workflow. No ZAR price feed, business-cost collection, economic dashboard, purchase flow, or payment integration is implemented.

The connected TPSG Supabase project is active and has an applied canonical migration with 22 domain tables. Row-level security is enabled and those domain tables have no policies. The current application has separate profile/geography migrations that are not applied and do not match the live schema. Do not enable account access or apply migrations until the database and application models have been reconciled and table-specific policies reviewed.

GitHub's Vercel integration reports successful preview checks on the TPSG branch. The Vercel management connector cannot access the project by its known ID or team, so its settings and environment variables cannot be independently inspected or changed from this session. This leaves the application-to-Supabase runtime connection unverified. No ZAR database or Vercel environment configuration has been created.

## 3. Goals, measures, and interpretation

ZAR should help users investigate:

1. Household affordability and real purchasing power.
2. The costs of living across food, housing, electricity, water, transport and fuel, healthcare, education, telecoms, insurance and finance, and municipal services.
3. Avoidable or disproportionate costs of doing business, while recognizing legitimate taxes, regulation, worker protections, safety rules, and public obligations.
4. Local production and supply-chain opportunities grounded in observed demand, imports, capability, input cost, logistics, and realistic economics.
5. Lawful, evidence-based changes to policy, administration, procurement, competition, infrastructure, or service delivery.
6. Measurable implementation and outcomes, without claiming that ZAR alone caused a change.

### Metric guardrails

- **Purchasing power parity (PPP)** is a statistical method for comparing national or aggregate economic quantities after adjusting for price-level differences. It is not the same as an exchange rate and is not a household affordability score.
- **Household affordability and real purchasing power** need their own stated basket, income or expenditure measure, time period, geography, assumptions, and limitations. Do not derive them from a national PPP number.
- **PPR** is an important strategic measure in the source brief, but its meaning, unit, population, formula, and data source are intentionally undefined. Do not invent or publish a PPR value until the owner defines and approves it.
- **HDI** is an external development indicator with defined dimensions. ZAR can show relevant context and explore relationships; it cannot claim to control or directly cause HDI.
- **R7 per US dollar** is an aspiration for scenario modelling only. Never present it as a forecast, promise, target the product can guarantee, or isolated measure of prosperity. Show assumptions and distinguish domestic levers from global conditions.
- Every metric must show source, reference period, publication/retrieval date, geographic coverage, method, revision status, and limitations. If coverage is unknown or unavailable, say so.
- Do not publish ward or municipal estimates unless the underlying method and sample support that level. Do not turn gaps into zeroes or implied rankings.

## 4. Product engines

### 4.1 National Economic Intelligence

Combine clearly labelled official, independently verified, institution-reported, business-reported, citizen-submitted, modelled, and forecast information to help users explore:

- Household income, expenditure, and essential costs.
- Retail and producer prices, production, supply chains, imports, and trade.
- Business inputs, energy, transport, finance, skills, productivity, employment, and wages.
- Government charges, infrastructure constraints, taxes, and regulatory costs.
- Competition and market concentration only where suitable evidence exists.
- Affordability at national, provincial, municipal, or ward level only where source resolution supports it.

Users should be able to trace a displayed figure to its source and understand what it does and does not establish.

### 4.2 Cost-of-Living Observatory

- Store price observations with currency, date, seller/source, location coverage, product identity, package size, unit, unit conversion, quality/specification, and verification state.
- Compare only like-for-like or explain the adjustment. A smaller pack, different grade, promotion, delivery charge, or unavailable item must not silently appear as a direct match.
- Support configurable household baskets and show basket assumptions and item coverage.
- Provide a calculator for a user's chosen quantities and prices. Keep entered household financial details private and optional; do not retain them by default.
- Separate nominal price movement from affordability relative to an explicitly defined income or expenditure reference.
- Show uncertainty and possible explanations without attributing price changes to a company or institution without adequate evidence.

### 4.3 Cost-of-Doing-Business Observatory

- Invite voluntary business cost observations for defined inputs and workflows.
- Keep submitted costs confidential and non-identifiable by default. Publish an aggregate only after an approved minimum-cohort and disclosure-risk rule; obtain explicit permission before attributing a record to a business.
- Compare by industry, size band, geography, period, and methodology only when sample coverage allows.
- Investigate sourcing, local production, demand aggregation, procurement, logistics, energy, skills, administration, finance, infrastructure, and other evidenced friction.
- Do not label a cost avoidable or excessive without a transparent comparison and explanation.

### 4.4 Citizen Economic Power

- Classify a product's relationship to South African production carefully: locally manufactured, assembled, processed, grown, or extracted; imported and resold; or imported by a South African-owned business. Ownership is not proof of local production.
- Support collective purchasing by aggregating demand, obtaining real supplier quotes, displaying price and terms, and only then enabling a separately reviewed fulfilment/payment flow. Show minimum quantities, delivery, fees, expiry, refunds, and cancellation terms. Do not claim savings until a valid comparison confirms them.
- Assess local production opportunities with evidence for demand, current supply/imports, inputs, skills, technology, finance, logistics, standards, energy, competition, and estimated unit economics.
- Support campaigns and community action using evidence, clear goals, voluntary participation, and lawful channels. No harassment, discrimination, unlawful boycott coordination, deceptive claims, or market manipulation.
- Do not assume local products are cheaper, safer, or higher quality without product-specific evidence.

### 4.5 Policy, legal, and government intervention

- Maintain a versioned library of legislation, regulations, official policies, strategies, budgets, plans, mandates, and institution records, each linked to the publisher and original source.
- Map a documented problem to potentially relevant rules and responsible institutions. Distinguish binding legal duties from policy, guidance, commentary, and ZAR recommendations.
- For each proposed intervention, show the issue, evidence, affected geography/group, responsible institution, lawful route, requested change, alternatives, costs, risks, and outcome indicators.
- Provide drafts of source-linked submissions, petitions, complaints, or correspondence for human review. Do not submit automatically.
- AI must not invent legal powers, assert that an institution is compelled to act without a supported legal basis, give a legal conclusion as official advice, or present a policy preference as law.
- Support multi-level responsibility. A municipal, provincial, national, regulator, or private-sector actor should be named only where the source and mandate support it.

### 4.6 Government Performance and Outcome Accountability

Give each intervention a stable reference and a traceable record of:

- Problem statement, geography, affected group, evidence, and source history.
- Responsible institution and the basis for assigning responsibility.
- Requested action and submission/complaint/petition route.
- Submission date, acknowledgement, response, commitments, milestones, owner, and expected date.
- KPI definition, baseline, target, update cadence, verification evidence, and status changes.
- Outcome review, attribution limits, corrections, and unresolved disputes.

Distinguish an announcement from implementation, a completed activity from an outcome, and a correlation from an attributable effect. Record who verified a milestone and what evidence they used. A ZAR-associated outcome requires evidence and must state other plausible contributors.

## 5. Dashboards and user journeys

### Public national dashboard

Show only sourced or explicitly unavailable values for macro PPP context, approved PPR when defined, HDI context, household affordability, government interventions, local production, campaigns, and verified outcomes. Give every tile its definition, period, coverage, source, and limitations. Do not fill the dashboard with fabricated or stale statistics.

### Core journeys

1. **Household:** select an optional basket → adjust quantities and location → review comparable prices and data coverage → see a private affordability calculation → save or share only what the user chooses.
2. **Business:** read the confidentiality terms → submit a voluntary cost observation → review any proposed aggregation → compare a sufficiently covered peer group → explore an evidenced sourcing or process option.
3. **Collective purchase:** create or join a demand group → confirm quantities → request supplier quotes → review total price and conditions → choose whether to proceed → track fulfilment and any dispute.
4. **Production opportunity:** inspect demand and trade evidence → review local capability and input requirements → test scenario assumptions → identify partners or gaps → record the decision and subsequent evidence.
5. **Intervention:** document an issue → attach sources → confirm jurisdiction and institution → select a lawful route → review and submit the draft independently → record response, milestones, and verified outcome.

Public visitors should be able to read source material without an account. Registration should be requested only for an action that requires it.

## 6. Conceptual data and technical architecture

The following is a review map, not an approved schema or migration. Resolve relationships, retention, access, retention of source snapshots, and aggregation rules during Phase 0.

### Candidate records

- Identity mapping, user consent, access roles, businesses, suppliers, and verification events.
- Products, specifications, units, locations, price observations, source records, and household basket definitions.
- Optional business cost observations, industry/geography cohorts, disclosure review, and aggregate releases.
- Economic indicators, definitions, series values, source snapshots, methods, revisions, and forecast/scenario assumptions.
- Trade/production series, supply-chain relationships, production opportunity assessments, and scenario versions.
- Demand groups, supplier quotes, order/fulfilment status, price/terms snapshots, disputes, and cancellation/refund events.
- Legal documents, provisions, policies, institution mandates, problem records, evidence, proposals, submissions, responses, commitments, milestones, and outcomes.
- Verification records, appeals, corrections, audit events, AI research runs, and generated drafts.

### Source and confidence classifications

Use explicit, non-interchangeable labels:

- Official published.
- Independently verified.
- Institution-reported.
- Business-reported.
- Citizen-submitted unverified.
- Modelled estimate.
- Forecast or scenario.
- Historical.
- Disputed or conflicting.
- Unavailable.

A label can change only through an auditable review that states who changed it, when, why, and on what evidence. Source metadata should include publisher/data owner, title and URL, publication and retrieval dates, reference period, geography, method, licence/terms, transformation history, confidence, known revisions, and limitations.

### Proposed technical direction

- **GitHub:** source of truth for product decisions, code, migration proposals, and handoff.
- **Supabase/Postgres:** candidate managed database, authentication, and storage platform. Existing TPSG project assets must be inspected before any reuse or separation decision. Prefer a distinct ZAR project or a technically and operationally enforceable separate boundary; do not assume shared TPSG tables or policies are suitable.
- **Vercel:** candidate application hosting and preview pipeline, subject to confirming access to the existing project and its configuration.
- **Public portal:** the original brief names Google Sites as an initial public portal; verify embed, accessibility, analytics, source ownership, and direct-link behaviour before adopting it. GitHub remains the source of truth.
- Use modular APIs, exportable formats, documented interfaces, cacheable public data, background refreshes, and scoped adapters. Check source terms and API permissions before ingestion.
- Keep model/provider choice open until accuracy, source attribution, privacy, cost, latency, and portability are compared. AI must cite retrieved records, disclose uncertainty, and preserve a human decision point.
- Treat mapping, WhatsApp, and email as optional integrations with explicit data and consent rules.

### Data protection and security

Apply POPIA and other applicable requirements through an appropriate review before live collection. Minimise personal data. Collect exact location or financial information only when a documented function needs it. Use clear purpose-specific consent, role-based access, least privilege, database-enforced row policies, encryption, secret management, rate limits, audit records, deletion/correction processes, backups, and restore/export procedures. Test negative as well as positive access paths. Keep service-role credentials off the client and out of GitHub. Business confidentiality needs a separately documented threat and disclosure model.

## 7. Primary source register for Phase 0

These are candidate sources, not approved integrations. Check the current terms, API permissions, publication cadence, geographic resolution, revisions, and licence before use.

| Topic | Candidate primary source | Appropriate use and limitation |
| --- | --- | --- |
| International PPP concepts and data | [World Bank ICP methodology](https://www.worldbank.org/en/programs/icp/methodology), [ICP data](https://www.worldbank.org/en/programs/icp/data) | Aggregate international comparisons by reference year and method; not an exchange rate or household affordability measure. |
| HDI | [UNDP Human Development Data Center](https://hdr.undp.org/data-center/human-development-index) | Published HDI and defined dimensions; external context, not a ZAR outcome claim. |
| Household expenditure | [Stats SA Income and Expenditure Survey 2022/23](https://isibaloweb.statssa.gov.za/pages/surveys/pss/ies/2023/ies2023.php) | Survey-based income/expenditure distributions with published coverage and sampling limits; not a live ward household feed. |
| Consumer prices | [Stats SA CPI overview](https://www.statssa.gov.za/?p=955), [CPI publication archive](https://www.statssa.gov.za/?PPN=P0141&SCH=6035&page_id=1861) | Official price-change indices and published geographical tables; CPI movement is not the price of every household's basket. |
| Food prices and value chains | [NAMC food price and agro-food chain publications](https://www.namc.co.za/our-services/markets-and-economic-research-centre-merc/agro-food-chains/) | Food baskets, price monitoring, and selected farm-to-retail spreads; published basket and commodity coverage only. |
| Producer/input prices | [Stats SA PPI publications](https://www.statssa.gov.za/?PPN=P0142.1&SCH=415&page_id=1866) | Producer and input price series; not a quote for a specific business or a full cost-of-doing-business measure. |
| Exchange rates and economic series | [South African Reserve Bank data API](https://custom.resbank.co.za/SarbWebApi/swagger/index.html) | Candidate historical series/API; validate access conditions, definitions, stability, and reference periods before integration. |
| Imports and exports | [SARS trade statistics](https://www.sars.gov.za/customs-and-excise/trade-statistics/), [explanations and notes](https://www.sars.gov.za/customs-and-excise/trade-statistics/explanations-and-notes/) | Trade context with classification, revision, coverage, and download limitations; imports do not alone prove a viable local replacement opportunity. |
| Municipal finance | [National Treasury Municipal Money API](https://municipaldata.treasury.gov.za/docs) | Reported municipal finance data; completeness, timeliness, and quality vary by submitting municipality. |
| Electricity tariffs and decisions | [NERSA electricity information](https://www.nersa.org.za/electricity/overview), [regulator decisions](https://www.nersa.org.za/regulator-decisions/150) | Approved tariff/decision context by entity and period; do not assume one national municipal tariff. |
| Fuel prices | [Department of Energy petroleum prices](https://www.energy.gov.za/files/esources/petroleum/petroleum_fuelprices.html), [monthly pump prices](https://www.energy.gov.za/files/media/Petroleum_Products.html) | Published regulated price information by product/zone and date; verify the current monthly publication and underlying price components. |
| Competition evidence | [Competition Commission reports](https://www.compcom.co.za/reports/) | Inquiry and market reports with their own scope and dates; do not infer present conduct outside the evidence. |
| Company identity and verification | [CIPC APIVerse](https://developer.cipc.co.za/) | Read-only company search requires API subscription/authorisation; company registration does not prove supplier quality, capacity, or local production. |
| Laws and official policy | [South African Government documents](https://www.gov.za/documents), [Parliament](https://www.parliament.gov.za/) | Primary publication and participation sources; preserve version, status, responsible institution, dates, and official route. |

## 8. Delivery roadmap

### Phase 0 — audit and design review

No extensive feature build or live data collection. Deliver:

1. Repository and existing app audit, including branch, deployment, dependencies, UI reuse, environment variable names, and security posture.
2. Supabase project/schema/migration/RLS/storage audit and an explicit reuse-versus-separate-project recommendation. No migration or policy changes during inspection.
3. Vercel project and GitHub integration audit, including environment configuration and preview/production boundaries.
4. ZAR architecture, data-flow diagram, conceptual ERD, source registry, license/terms register, and source freshness plan.
5. Metric definitions, with PPR unresolved until owner definition; PPP/affordability/HDI/R7/USD separation.
6. Privacy, business confidentiality, legal, security, abuse, verification, appeals, and retention review.
7. UX information architecture and pilot workflow, followed by acceptance criteria, cost estimate, backup/export plan, and a sequenced roadmap.

### Phase 1 — evidence-based MVP

After Phase 0 review: public landing page; source registry; sourced dashboard shell with honest unavailable states; configurable basket and private calculator; comparable price observations; carefully defined buy-local classifications; and a non-transactional collective-purchase quote workflow. Use real sourced data only where access and terms are confirmed. Avoid taking payments until fulfilment, refunds, complaints, tax, consumer, and provider responsibilities are designed.

### Phase 2 — business intelligence

Add opt-in confidential business observations, safe cohort comparison, sourcing and logistics analysis, and local production opportunity assessments after sample and disclosure rules are approved.

### Phase 3 — legal and policy intervention

Add source-linked laws and mandates, problem-to-institution mapping, human-reviewed draft submissions, and a traceable intervention timeline. Legal accuracy and institutional responsibility review precede publication.

### Phase 4 — economic modelling

Add versioned PPP/affordability definitions, macro scenarios, trade and production models, and sensitivity analysis. Add PPR only after its owner-approved definition and source method exist. Present R7/USD solely as a scenario assumption, never an output promise.

### Phase 5 — responsible expansion

Expand geographic coverage, source adapters, integrations, and community access only as data quality, governance, service capacity, and measured pilot outcomes allow. Reassess cost, privacy, and exportability before scale.

## 9. Build acceptance criteria and open decisions

A pilot is ready for review when:

- Each number has a definition, source, period, coverage, method, and limitations.
- Product and supplier comparisons account for product identity, quantity, delivery, and terms.
- No unsupported claim assigns blame, cause, savings, legal duty, or ZAR impact.
- Business data cannot be re-identified through the displayed cohorts under the approved disclosure model.
- A participant can understand, correct, withdraw, or challenge their own data and find a contact route.
- Privileged access, corrections, source upgrades, quote changes, intervention milestones, and verification events are auditable.
- Public availability, accessibility, source freshness, backup/export, and failure states have been reviewed.
- Any purchase flow has independently reviewed provider responsibility, order handling, fulfilment, refunds, disputes, and applicable consumer/payment obligations.

Resolve these questions during Phase 0: PPR definition and owner; target pilot users and geography; first approved indicators and basket method; local-product classification rules; business cohort minimums; source/API reuse terms; intervention and outcome verification governance; language/accessibility priorities; whether purchasing will stop at quote comparison or progress to payment; and whether ZAR should share any infrastructure with TPSG while preserving independent data boundaries.

**Build directive:** Use Codex in place of any Manus references in the original brief. First inspect and document existing assets. Do not overwrite the app, apply migrations, enable account access, connect payment providers, or publish a production service until the architecture and reuse review is complete.
