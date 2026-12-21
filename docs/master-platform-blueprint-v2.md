# TPSG master platform blueprint — brief v2

**Status:** Review draft. This document translates the TPSG Master Platform Brief v2 into a product map and implementation sequence. It is not an approved legal policy, production data model, or permission to open public participation. The user-provided brief remains the source of product intent. ZAR's detailed independent product and technical review is in [docs/zar-master-spec-v1.md](zar-master-spec-v1.md); it also remains gated on audit and review.

## 1. Product definition

**TPSG — The People Shall Govern** is a permanent, citizen-led civic operating system and accountability initiative for South Africa. It helps people organise around shared national interests, set and communicate priorities, participate in public life, use economic opportunities, and follow public commitments through to evidence and response.

**Country first. People first.**

TPSG is not a conventional political party, electoral campaign, party-controlled voting bloc, government authority, or replacement for official public participation routes. It must let citizens organise without surrendering their constitutional rights, identities, beliefs, or political independence.

### Human value order

1. **Wishes:** agency, dignity, belonging, security, opportunity, and a meaningful part in the country's future.
2. **Desires:** confidence that shared priorities can be seen, considered, and followed through.
3. **Wants:** simple ways to organise, compare responses, find opportunities, and track progress.
4. **Needs:** accurate records, usable public information, clear process rules, privacy, accessibility, and reliable follow-up.
5. **Necessities:** secure access, explicit consent, fair moderation, correction and appeal routes, and dependable service.

Use motivation and habit research to make useful actions easier to repeat. Do not use coercive engagement, political targeting, hidden persuasion, or design that makes a person dependent on the platform.

## 2. Product system and boundaries

TPSG is a connected ecosystem with three independently governed product areas:

| System | Owns | Relationship to TPSG |
| --- | --- | --- |
| **TPSG civic platform** | Citizen Agenda, the Collective Voting Block, civic participation, public commitments, oversight, community solutions, and the knowledge library. | Core public-interest platform. |
| **NSD — National Skills Database** | Career, education, qualification, funding, labour-market, work-experience, and career mobility intelligence. | A separate platform with its own purpose, privacy notice, authorisation, and records. |
| **ZAR** | Local and national economic participation, business and producer discovery, supply-chain information, and purchasing opportunities. | A separate platform with its own purpose, privacy notice, authorisation, and records. |

A shared sign-in may be considered later. It must not silently share full profiles. Any cross-system connection must be purpose-specific, minimal, explicit, revocable, and auditable. Skills or purchasing activity must never be used to infer political views or target political messages.

### The three TPSG pillars

- **Citizen Agenda:** turn individual and community needs, wants, and aspirations into proposals and priorities; deliberate; identify common ground and disagreement; and shape ward, municipal, provincial, and national agendas, including Citizens' Manifesto and Citizens' Constitution work.
- **Citizen Power:** organise voluntary civic influence and collective action, coordinate skills and resources, and make the Collective Voting Block visible. Link to NSD and ZAR without collapsing their independent products into TPSG.
- **Citizen Oversight:** trace public commitments, plans, budgets, procurement, projects, reported service issues, institutional responses, evidence review, corrective action, and escalation.

The end-to-end accountability journey should be legible: **citizen priority → published agenda → institutional or party response → commitment → budget/project/deliverable → reported progress → response → evidence review → correction or escalation**.

### Collective Voting Block

Give this mechanism a dedicated, central experience within Citizen Power, connected directly to Citizen Agenda.

The platform should help citizens organise around shared national priorities and invite every political party and candidate to respond to the same published agenda under equal, visible rules. Publish responses, supporting documents, stated commitments, implementation plans, deadlines, and later accountability history.

Keep these concepts separate in the interface and data:

- TPSG membership or participation.
- Support for an agenda or proposal.
- Voter registration and voter education.
- Election participation and certified results.
- Political party or candidate responses.
- A person's private political preferences and actual vote.

No person should be required to disclose their vote. TPSG must not transfer or exercise an individual's voting rights, rank citizens by political views, or automatically endorse a party or candidate. A TPSG support count is a count of platform participation under a stated method; it is not a representative survey or an election result unless a suitable method and authority establish that.

Measure the size and characteristics of unaffiliated, undecided, dissatisfied, unregistered, and non-participating populations only from reliable, appropriately sampled evidence. Do not derive those populations from TPSG membership or turnout alone. IEC registration and election results can describe official registration and election outcomes, but they do not identify each non-voter's reason or party preference.

## 3. Proposed complete sitemap

This sitemap describes the intended ecosystem. It is a planning map, not a claim that these pages or services currently exist.

### TPSG public portal

- **Home**
  - TPSG purpose and “Country first. People first.”
  - Three-pillar overview and routes into the product.
  - How it works; current pilot status; what is and is not live.
  - Clear paths to NSD and ZAR.
- **About TPSG**
  - Principles, governance, organisational structure, public rules, and corrections.
  - What TPSG is and is not.
- **Citizen Agenda**
  - National agenda dashboard.
  - Needs, proposals, community problems, and aspirations.
  - Public consultations and deliberation spaces.
  - Priorities by ward, municipality, province, and country.
  - Citizens' Manifesto and Citizens' Constitution drafting, version history, and unresolved positions.
  - Method, participation coverage, moderation, and appeals.
- **Citizen Power**
  - Collective Voting Block overview and participation route.
  - Shared agenda and participation indicators by geography.
  - Party and candidate response tracker, equal-response rules, documents, commitments, and historical record.
  - Voter education and voter-registration guidance linking to the IEC.
  - Voluntary civic initiatives, skills mobilisation, and community collaboration.
  - ZAR entry point.
  - NSD entry point.
- **Citizen Oversight**
  - National, provincial, municipal, and ward views.
  - IDP, budget, expenditure, procurement, and infrastructure-project records.
  - Public commitments, KPIs, targets, deliverables, and milestones.
  - Service-delivery reports and complaint status.
  - Evidence, redaction, review, institutional response, corrective action, and escalation timeline.
  - Source, method, period, verification state, and known data gaps for each measure.
- **Community Solutions**
  - Proposals and collaboration for water, electricity, sanitation, waste, roads, housing, agriculture, safety, education, healthcare, local business, infrastructure, and facilities.
  - Skills, partners, resources, milestones, and implementation tracking.
- **Knowledge Library**
  - Constitution, legislation, government responsibilities, policies, IDPs, budgets, reports, economy, education, careers, rights, and participation guidance.
  - Original source documents beside accessible explanations.
- **Registration and community workspace**
  - Minimal account and profile controls, ward/municipality allocation, correction request, participation history, notifications, and chosen community spaces.
  - A person can read public content without creating an account.
- **Trust and transparency**
  - Sources and data freshness.
  - Verification labels and methodology.
  - Moderation policy, appeals, privacy/consent, retention, corrections, accessibility, and incident contact.
  - Change and audit history for published records.

### NSD platform

- Career navigator: explore an occupation from Grade 9 through school, post-school study, working life, career change, and retirement; show school subjects and marks, APS where applicable, institution-specific entry rules, qualifications, NQF levels, duration, indicative costs, funding, professional registration, practice requirements, entry roles, progression, salary bands, international routes, and outlook.
- Two-way career match: (A) a chosen career produces a pathway and requirements; (B) a person's chosen subjects, marks, qualifications, experience, and skills reveal possible careers and study routes.
- Qualifications and institution directory: universities, universities of technology, TVET and CET colleges, registered private institutions, SETA-linked learning, occupational qualifications, apprenticeships, professional bodies, and recognised qualifications. Keep provider registration/accreditation distinct from qualification registration. Show alternative entry, bridging, equivalence, and institution-specific requirements.
- Funding intelligence: NSFAS, missing-middle, government, SETA, private bursaries, scholarships, apprenticeships, learnerships, employer training, provincial/municipal opportunities, and international scholarships. For each, show source, current eligibility rules, income/academic thresholds, covered expenses, deadline, application path, and exclusions. Recommendations are estimates and never official approval.
- Salary and earning intelligence: entry, junior, mid-career, senior, specialist and management bands; public/private, contract/freelance, provincial, industry, and international differences. Show sample, source, date, method, reporting period, and confidence. Distinguish advertised pay, administrative pay scales, and survey estimates.
- Labour-market intelligence: workforce, vacancies, advertised demand, qualified supply, graduate output, measurable unemployment, employer recruitment difficulty, location, industry growth, forecasts, and training pipeline. Distinguish labour shortage, skills shortage, critical-skills designation, experience gap, geographic mismatch, occupational oversupply, and recruitment difficulty associated with pay or working conditions.
- Global career intelligence: South Africa, SADC, Africa, Asia, Europe, North America, South America, Middle East, and Oceania; qualification recognition, registration, experience, language, work authorisation, immigration routes, cost of living, and estimated net earning potential. Country data must be dated and separately sourced.
- Work and experience pipeline: internships, graduate programmes, in-service training, work-integrated learning, apprenticeships, learnerships, candidate professional programmes, practical training, volunteering, contracts, and mentorship. Show placement conditions, pay where known, requirements, deadlines, and progression to professional registration or employment.
- Private qualification and CV intelligence: optional secure uploads of certificates, transcripts, CVs, employment records, project portfolios, registrations, and other reports. Extract only after purpose and consent are clear; show extracted fields for user confirmation. Identify current matches, low-training alternatives, further-study paths, transferable skills, experience gaps, earning routes, and international options with reasons and source evidence. Never publish a document without an explicit separate action.
- Career mobility and matching: rank alternatives by user-selected criteria such as access to work, earning potential, time/cost to retrain, location, international mobility, or long-term development. Explain assumptions. Keep formal qualification eligibility separate from the probability of being hired.
- Industry and economic library: explain industry operations, revenue, contribution, supply chains, employers, roles, qualifications, skills, salary evidence, markets, investment/growth, risks, technology, and future requirements across the industries named in the master brief.
- Career forecasting: examine investment, infrastructure, technology/AI, energy transition, demographics, international demand, and training pipelines. Clearly label a forecast as a forecast, with model, date, scenario, and limitations.

### ZAR platform

- Local business and producer discovery.
- South African manufacturing and supply-chain opportunities.
- Responsible-business information and source-backed claims.
- Household and business purchasing opportunities, including optional collective purchasing where a lawful operator and clear terms exist.
- Locally identified production gaps and enterprise opportunities.
- Outcomes and impact reporting with definition, scope, source, and uncertainty.

The ZAR MVP must not imply a business is verified, locally owned, ethical, or producing locally unless a named source or documented review supports the label. Do not collect purchase history for political profiling.

## 4. Core journeys and dashboards

### A citizen joins the Collective Voting Block

1. Read TPSG's role, privacy boundary, and the distinction between agenda participation and voting.
2. Choose whether to join and which topics/geographic scope to follow.
3. Add, support, or discuss priorities under a published consultation method.
4. See how priorities were grouped, what is shared, what remains contested, and participation coverage/limits.
5. Review the published national agenda and each party/candidate response on equal terms.
6. Use IEC voter information independently if wanted; the platform never asks how the person voted.
7. After an election, follow commitments and public performance through Citizen Oversight.

### A community member follows an oversight issue

1. Select a service category and coarse location; explain what happened and what outcome is sought.
2. See whether the item is a citizen-submitted report, independently corroborated, institution-reported, or officially verified.
3. Attach evidence only after seeing visibility, redaction, retention, and consent choices.
4. Receive a reference and a visible status/timeline; correct or withdraw the contribution according to the published rules.
5. A moderator may apply safety rules with a reason and appeal path; moderation is not proof that an allegation is true.
6. An institution may respond only with verified affiliation and authority; the response is labelled as the institution's response.
7. Evidence reviewers record what they checked and what they cannot establish.
8. Publish a result, corrective action, or escalation with source links and a complete event history.

### A learner plans a career

1. Choose a career and the learner's stage, location, constraints, and goals.
2. See subjects, institution-specific admission rules, qualifications, time and cost, funding, and experience steps.
3. Compare alternative routes and explain assumptions, missing data, and confidence.
4. Save a private plan and track deadlines only with explicit account consent.
5. Verify current requirements and apply at the institution or funder's official service.

### A career changer explores options

1. Enter existing experience, competencies, qualifications, and chosen objectives; document upload is optional.
2. Review and correct extracted profile fields.
3. Compare career matches, transferable skills, extra training, experience gaps, pay evidence, and location/international requirements.
4. See qualifications and hiring probability as separate concepts.
5. Follow source links before taking a financial or career decision.

### Dashboard audiences

- **Public:** published priorities, aggregated participation, party responses, commitments, budget/project sources, reports and statuses, data freshness, and limitations.
- **Participant:** own submissions, selected scopes, notifications, consent, correction/withdrawal, and activity history.
- **Facilitator:** process rules, accessible contribution queue, minutes, representation/coverage, and publication checklist.
- **Moderator/evidence reviewer:** scoped private queue, redaction tools, evidence state, reasoned decisions, appeals, and audit history.
- **Institutional responder:** only the organisation's verified scope, open requests, response deadlines, documents, and past commitments.
- **NSD learner/career user:** private career plan, matches, qualifications, saved opportunities, and source alerts.
- **ZAR household/business user:** local opportunity, supplier evidence, and optional purchasing actions.

No dashboard should publish named participant lists by default or imply that a ward representative speaks for every resident.

## 5. Information integrity and source model

Every consequential public or career record needs a source record with, where applicable:

- Original title and URL/document, publisher, and source owner.
- Publication and collection/retrieval dates.
- Geography and population/occupation/institution coverage.
- Reporting period and definitions.
- Methodology, sample size where supplied, transformations, and limitations.
- Licence/terms and reuse decision.
- Verification classification, reviewer, last-reviewed date, and next refresh.
- Version or archived snapshot sufficient to explain later changes.

Use separate classifications; do not collapse them into one quality score:

1. Officially verified.
2. Independently verified.
3. Employer-reported.
4. Institution-reported.
5. Citizen-submitted and unverified.
6. Estimated.
7. Forecast.
8. Historical.
9. Not currently available.

For an unsupported or missing field display exactly: **“Information currently unavailable — awaiting a reliable source.”** An unknown is not zero. No fake salaries, vacancy counts, shortage claims, admission rules, funding thresholds, testimonials, businesses, employers, partnerships, or institutional responses.

AI can explain or summarise real records, but each important statement needs a source link. Store the original source facts separately from generated text. Show uncertainty and allow correction. A human must own publication and contested verification.

### Labour-market and election claims

A Critical Skills List is a policy/designation source, not by itself a measured count of present nationwide vacancies. Keep the legal/immigration purpose, methodology, publication date, and any underlying shortage indicators visible. Do not convert a designation into a current “shortage” statistic.

The QLFS is a household sample survey and a source for official labour measures. It is not a census of vacancies for each occupation. Online advertised vacancies are a different measure and may omit offline hiring or duplicate posts. Employer reports, vacancy ads, graduate output, qualified supply, wages, conditions, and geography need separate definitions and periods before any shortage assessment.

Election turnout and registration are not evidence of an individual's party preference or reason for not voting. Do not project the preferences or behaviour of platform members onto the country.

### Initial authoritative source register

These are research starting points, not approved live connections. Confirm current access, licence/terms, completeness, refresh, and permissions for each dataset before importing it. A searchable website or downloadable file does not prove that an API exists.

| Use | Candidate source | What it can support | Caution / next check |
| --- | --- | --- | --- |
| Voting information, registration, election events/results | [IEC voter registration statistics](https://www.elections.org.za/pw/StatsData/Voter-Registration-Statistics) and [official results portal](https://results.elections.org.za/) | Official registration and certified election data with stated geographic/ballot scope. | Does not identify non-voters' reasons, political affiliation, or TPSG support. Record each election/ballot definition; check current download terms and format. |
| Ward and municipal allocation | [Municipal Demarcation Board Spatial Hub](https://spatialhub-mdb-sa.opendata.arcgis.com/) | Official ward and municipal boundary maps and GIS downloads. | Version boundaries and effective dates; verify licence, correction route, geocoding precision, and change process. |
| Labour force | [Stats SA QLFS](https://www.statssa.gov.za/?page_id=16408) and [ISIbalo QLFS data portal](https://isibaloweb.statssa.gov.za/pages/surveys/pss/qlfs/qlfsp.php) | Official labour-force measures, unit records/metadata and survey methodology. | Sample survey, not occupation-level vacancies; obey confidentiality and disclosure controls and explain geography/sample limits. |
| Qualifications and NQF | [SAQA registered qualifications and NLRD information](https://saqa.org.za/services/registration-of-qualifications/) | Qualification status and NQF reference. | SAQA says NLRD records may not contain all a person's achievements. Do not treat database absence as proof a credential is false; no API is assumed. |
| Occupational qualifications and provider accreditation | [QCTO qualifications](https://www.qcto.org.za/) and [learner/provider guidance](https://www.qcto.org.za/for-learners.html) | Occupational qualifications, part qualifications, skills programmes, provider/assessment information. | Check the qualification's registration and the provider's current accreditation separately; capture dates and exact scope. |
| Post-school institutions and system statistics | [DHET statistical reports and data](https://www.dhet.gov.za/Information%20Systems%20Management%20Documents/Statistical%20Reports%20and%20Data/Reports/) | Published post-school education/training counts and reports; official provider information. | Published reports have periods, coverage, and survey response limits; institutional admission rules remain institution-specific. |
| Student funding | [NSFAS official FAQs](https://www.nsfas.org.za/content/faqs.html), [bursary scheme](https://www.nsfas.org.za/content/bursary-scheme.html), and current funding guidelines | Current rules and application instructions from the funder. | Rules, amounts and deadlines change. Store valid-from/to and source date; present eligibility as an estimate and direct applicants to NSFAS. |
| Critical skills designation | [DHA Critical Skills List gazette](https://www.gov.za/sites/default/files/gcis_document/202310/49402rg11628gon3934.pdf) and [DHET critical-skills technical material](https://www.dhet.gov.za/Planning%20Monitoring%20and%20Evaluation%20Coordination/2022%20Technical%20Report%20Finalisation%20of%20the%20Critical%20Skills%20List.pdf) | The published designation and a documented methodology/report for that edition. | Check current gazette and list; do not treat visa designation as proof of a current measured shortage. |
| Municipal finance and budgets | [National Treasury Municipal Finance Data](https://municipaldata.treasury.gov.za/) and [API documentation](https://municipaldata.treasury.gov.za/docs) | Municipal finance records and reported periods. | Preserve data-quality and completeness caveats; do not backfill missing records as zero. |
| Public procurement | [National Treasury eTender transparency portal](https://data.etenders.gov.za/) | OCDS-compatible procurement subset and published JSON interface. | Not a complete procurement universe; preserve coverage and update limitations. |
| Parliamentary processes | [Parliament Have Your Say](https://www.parliament.gov.za/have-your-say) and [e-Petitions](https://www.parliament.gov.za/epetitions) | Official submissions/petition routes, notices, and deadlines. | TPSG can guide and link; a TPSG contribution is not an official filing unless submitted through the official route. |
| International occupations/labour | ILOSTAT, national statistical agencies, country qualification authorities, and recognised occupation frameworks such as ESCO/ISCO. | Country-specific classifications, labour measures, and occupational mapping candidates. | Research each country separately for licensing, definitions, update period, qualification recognition, and work-authorisation rules. Do not translate a foreign occupation label directly into a South African shortage claim. |
| Opportunities and salary | Employers, official public-service scales, SETAs, provider notices, and permitted job feeds. | Dated opportunities or pay observations with clear provenance. | No scraping or feed/API assumption. Keep advertisements, pay scales, surveys, offers, and realised earnings separate. |

For each source, maintain an integration record: owner, approved purpose, source URL, access method, licence/terms, fields, geography, schedule, last-successful retrieval, validation, failure/staleness state, transformation version, and contact/escalation path. Start with human-curated links and small, read-only imports.

## 6. System architecture

### Interface layer

Mobile-first, low-bandwidth, accessible, multilingual, plain-language portal with a public reading experience. Use progressive enhancement and show source and status labels where a claim is made. The first language set, translation governance, and offline/assisted channel are review decisions.

The brief specifies Google Sites for the initial public portal with independently hosted services embedded where supported. Google's Sites help confirms URL and full-page embeds are supported, but some external sites block embedding. Therefore keep a direct, accessible link fallback and test the actual Vercel page before relying on an iframe. Keep GitHub as the authoritative source for application code and technical documentation.

### Civic workflow layer

Owns proposals, consultations, participation events, commitments, reports, responses, moderation, evidence review, appeals, and status history. Keep history append-only for consequential state changes; corrections create a new event with reason and actor.

### Intelligence layer

Search, structured matching, source-grounded summaries, possible duplicate suggestions, and aggregate analysis. Start without autonomous actions. A human confirms extracted CV data, reviews verification, decides moderation, approves publication, and submits any official form.

### Integration and execution layer

Use small read-only adapters first. Store source IDs, retrieval timestamps, terms, coverage, source snapshots/versions where permitted, transformations, errors, and freshness. Do not automate submissions, scrape restricted sites, or depend on an unconfirmed API.

### Data and identity layer

Keep public reference data, private identity, civic submissions, private evidence, NSD records, and ZAR records logically separated. Minimise personally identifying data and use purpose-specific opaque linkage only when a person explicitly opts in. Protect private files through access controls, redaction, upload scanning, retention limits, and audit logs before accepting real uploads.

### Hosting and build direction

GitHub is the authoritative source repository. The current branch is a Next.js foundation with a Vercel preview; retain it as a reviewable application candidate. Supabase is an active backend candidate, not yet approved for application access. The live TPSG project has a canonical core migration with 22 tables in domain schemas, RLS enabled and no policies. Existing application migrations for public profiles and alternate geography are unapplied and do not match the live schema. Keep authentication closed and do not run migrations or write database data until the table map, grants, policy model, privacy design, and denied-access cases are reviewed.

The current service choices are not a long-term lock-in decision. Before a pilot, compare region/data-location needs, export/backup, cost at the expected load, recovery ownership, portability, operator skills, and the actual Vercel/Supabase project configuration. No secrets, service-role keys, private records, or real evidence belong in the public repo or browser bundle.

### Conceptual record groups

- **Civic:** process, scope/rules, proposal/priority, participation event, party response, institution, commitment, deliverable/milestone, project/budget/procurement snapshot, service report, evidence reference, response, escalation, status event, appeal.
- **Source:** source item, dataset/version, retrieval run, field definition, coverage/period, licence, transformation, quality/freshness state, verification review.
- **Identity and consent:** account subject, minimal profile, geographic assignment/correction, consent receipt and revocation, role grant, retention/deletion event.
- **NSD:** occupation, qualification, institution/programme, admission rule, funding offer, opportunity, salary observation, labour indicator, career pathway, user-private skill/credential claim.
- **ZAR:** business/producer, product/service, supply-chain relation, evidence/claim, opportunity, purchasing action, outcome measure.
- **Audit:** actor, action, target, time, reason, previous/new state, scoped organisation/process.

This is a conceptual map, not a database schema. It must be reconciled with the existing Supabase canonical model and a privacy/security review before implementation.

## 7. Security, privacy, and civic trust gates

Before a pilot collects identifiable data, decide and document purpose, lawful basis, consent text, age/guardian rules, retention/deletion, access, export/correction, incident response, data location, moderation/appeals, institution verification, and public/private evidence boundaries with qualified review.

Keep precise location and political preference private by default. Public participation should be aggregated and accompanied by scope/method/coverage. Verify organisations before they speak as official institutional responders. Restrict privileged access by role, organisation, geography, and task. Log changes with actor, time, reason, and before/after values.

This is a product-control checklist, not legal advice or a compliance certification. Obtain appropriate South African privacy, electoral, education, employment, and consumer-law review before production workflows.

## 8. Market and value hypotheses to validate

The master brief identifies scattered information, difficult pathways, unmeasured skills claims, disconnected civic processes, and poor follow-through as problems to solve. Treat these as product hypotheses until discovery interviews, task observation, source review, and community pilots confirm how often they occur and for whom.

### Initial landscape map

- **Official civic/election portals** publish authoritative processes, notices, registration information, results, and submissions. They remain the official route for these actions.
- **Participatory platforms** such as Decidim provide proposals and deliberation workflows that TPSG can evaluate before building its own.
- **Community reporting tools** such as Ushahidi demonstrate report intake and location-based issue workflows.
- **Open-data catalogues** such as CKAN manage datasets and APIs; use only if a maintained catalogue solves a real user task.
- **Career, qualification, and recruitment services** cover parts of career exploration, provider listings, training, vacancies, and CV matching. NSD's opportunity is to connect sourced qualification requirements, funding, experience, labour-market evidence, and mobility in one explainable pathway.

This is an initial category scan, not a complete competitor benchmark. It does not establish competitor market share, user complaints, or unmet demand. Before product expansion, compare user tasks, access cost, language/accessibility, source traceability, freshness, geography, appeals, data portability, and integration options against leading services in each category.

### Value hypothesis

TPSG's strongest differentiation hypothesis is a traceable route from a citizen priority to agenda, equal institutional/party responses, commitments, budgets/projects, evidence, and correction. NSD's strongest differentiation hypothesis is a sourced pathway from a person's existing skills and school/study position to qualifications, funding, experience, work, and mobility. ZAR's strongest differentiation hypothesis is helping purchasing and local production information connect to evidence-backed opportunities.

Treat “10x better” as a target for measurable workflow improvement, not a marketing claim. Measure time-to-find a reliable route, task completion, repeated information entry, source coverage, user comprehension, and follow-through against existing journeys before claiming an improvement. Test rural and low-bandwidth access, youth and adult career transitions, language needs, disability access, and unregistered/unaffiliated civic participation directly with prospective users.

## 9. Reuse and build strategy


Evaluate existing software before building a replacement:

- [Decidim](https://docs.decidim.org/) for deliberation, proposals, participatory processes, and participatory budgeting.
- [Ushahidi](https://docs.ushahidi.com/) for community reports and what/when/where workflows.
- [CKAN](https://github.com/ckan/ckan) for maintained public datasets and catalogue APIs.
- Existing official portals and feeds in the source register for records that should be linked or imported, not recreated.
- Open occupational frameworks or datasets only after confirming licence, country fit, and mapping quality.

These are candidates, not approved dependencies. Compare security/update history, licence, hosting burden, languages/accessibility, moderation model, data export, API fit, and whether adoption is cheaper and safer than building the workflow. Record an explicit build/reuse decision per module.

## 10. Sustainable economics, growth, and scaling plan

Keep access to core public participation, published sources, civic accountability records, and essential career/funding information free to the person using them. Explore funding from grants, transparent public-interest partnerships, and optional services where they do not determine whose voice is heard or whether a person can see an official requirement.

Potential models to test, not approved pricing:

- **Free access:** public agenda, source library, oversight records, basic career navigation, and core ZAR discovery.
- **Optional NSD premium:** explainable enhanced planning, document processing, or human-supported career services. Keep official criteria, deadlines, and alternative pathways visible without payment; do not imply guaranteed placement, funding, or income.
- **ZAR services:** clearly priced optional business listings, analytics, logistics, or purchasing facilitation, with a firewall between payment and verification/ranking.
- **Institutional/enterprise:** operational dashboards, data integration, or training services under published contracts. A buyer cannot purchase favourable coverage, suppress a public record, or obtain private citizen profiles.
- **Pay-as-you-go:** consider low-cost usage credits for optional compute-heavy tools. Research local mobile-money and airtime-payment feasibility, fees, refunds, access, and regulation before choosing a provider. Never charge for democratic participation.

Do not use political preference or civic behaviour for targeted ads. Do not sell private citizen profiles. If sponsorship or contextual advertising is ever considered, publish the sponsor and placement rules and keep it away from political views, eligibility decisions, evidence review, and public rankings.

Build to the smallest measured workflow. Cache and version public data; batch refreshes; avoid upstream calls on each page view; use AI only where a tested task benefits; measure inference/storage/egress cost; and keep exportable source records. Verify current hosting, database, payment, and API quotas before relying on free tiers. A read-only prototype can be operated with minimal spend; secure accounts, private documents, and national-scale service need a named operator and budget.

Scale through gated capacity:
- **Community pilot:** one defined agenda and oversight workflow; manually curated source records; small, named operator team.
- **Multi-community:** repeat only after measuring moderation load, source freshness, accessibility, and cost per completed workflow.
- **National coverage:** automate selected integrations after rights, monitoring, recovery, data quality, and support ownership are proven.
- **Regional/global career intelligence:** add countries and occupations one at a time with local source, credential, employment, and work-authorisation review.

Growth should compound through shareable source-linked public records, community collaboration, reusable templates, open participation routes, and institutional response history. Measure durable value through repeat use, completed processes, timely responses, resolved issues, and source freshness. Keep user exports and public links portable.

## 11. Delivery roadmap and review gates

### Phase 0 — requirements and architecture review

Deliver this blueprint, a traceable source register, role/dashboard map, conceptual data map, privacy/security boundary, integration inventory, and unresolved-decision list. Review with TPSG governance and representative prospective users. Resolve the first pilot workflow, scope, language, permissions, moderation/evidence rules, and relationship between the Google Sites portal and hosted apps.

**Gate:** no extensive feature development or live personal-data collection until the blueprint and pilot rules are reviewed.

### Phase 1 — public explanation and usability prototype

Keep the existing public foundation as a labelled concept. It may show product explanations and sample-only interactions; it must not claim real participation, reports, business partnerships, responses, or measurements. Test sitemap comprehension, mobile/low-bandwidth use, language comprehension, accessibility, and the Google Sites/embed route.

### Phase 2 — source-backed public information

Create a manually reviewed source catalogue and a small set of useful, dated, public reference pages. Validate terms, source records, refresh ownership, correction and staleness display. No accounts or sensitive documents are necessary for this phase.

### Phase 3 — governed civic pilot

After Phase 0 approval, choose one bounded agenda consultation and one service-issue lifecycle. Implement the smallest necessary account and data model, explicit consent, scoped roles, RLS policies, private evidence controls, moderation/appeal, audit history, backups, and incident response. Begin with public-source links/read-only integrations. Test both allowed and denied access before opening the pilot.

### Phase 4 — NSD and ZAR pilots

Pilot one NSD career pathway with institution-specific requirements and current source records, plus one ZAR discovery/purchasing workflow with validated business evidence and a clear transaction boundary. Keep the applications independent. Expand only where user research and data coverage demonstrate value.

### Phase 5 — national coverage and ecosystem integrations

Add source connectors, geography, institutional response workflows, broader NSD content, and ZAR supply chains incrementally. Use versioned APIs and purpose-specific consent. Scale operations only after measured demand, cost, security, source quality, and named owners support it.

### Measures

Measure whether people can explain the three pillars and the NSD/ZAR boundary; find an official route; trace a priority/report to response; identify the source and age of a claim; correct or appeal content; and complete tasks on a mobile device with limited bandwidth. Track source coverage, freshness, data-quality failures, process completion, safety/appeals, and cost per served workflow. Never present signups, support clicks, or platform submissions as representative national opinion.

## 12. Open decisions for review

1. Which citizen community/municipality and user group should be the first governed pilot?
2. Who has authority to define and moderate a Collective Voting Block process, and what equal party-response rules apply?
3. Which participation actions are anonymous, account-based, age-restricted, or identity-verified, and why?
4. What consultation method and coverage statement is sufficient for a published national agenda?
5. Which first languages and assisted/offline participation routes must be available?
6. Who owns evidence verification, institution affiliation checks, appeals, and source freshness?
7. Which NSD career/occupation and funding pathways should be sourced first?
8. Which ZAR evidence and purchasing partner model is feasible without overstating local impact?
9. Should Google Sites be the initial public front door, with the existing Next.js/Vercel app linked or embedded? Test embed restrictions and accessibility first.
10. Which data source terms allow storage, transformation, display, and commercial reuse?
11. Who is the data controller/operator for each system, and who owns incident response, deletion, and backups?
12. Which existing Supabase tables are canonical, and what application-to-database mapping and RLS design should replace the conflicting unapplied profile/geography migrations?

## Research notes

Official and product references used to prepare this draft:

- [Google Sites embed help](https://support.google.com/sites/answer/90569)
- [IEC voter-registration statistics](https://www.elections.org.za/pw/StatsData/Voter-Registration-Statistics) and [results](https://results.elections.org.za/)
- [MDB Spatial Hub](https://spatialhub-mdb-sa.opendata.arcgis.com/)
- [Stats SA QLFS](https://www.statssa.gov.za/?page_id=16408) and [ISIbalo portal](https://isibaloweb.statssa.gov.za/pages/surveys/pss/qlfs/qlfsp.php)
- [SAQA qualifications/NLRD](https://saqa.org.za/services/registration-of-qualifications/) and [SAQA NLRD FAQ](https://saqa.org.za/frequently-asked-questions/)
- [QCTO](https://www.qcto.org.za/)
- [DHET post-school education statistics](https://www.dhet.gov.za/Information%20Systems%20Management%20Documents/Statistical%20Reports%20and%20Data/Reports/)
- [NSFAS FAQs](https://www.nsfas.org.za/content/faqs.html)
- [DHA Critical Skills List gazette](https://www.gov.za/sites/default/files/gcis_document/202310/49402rg11628gon3934.pdf)
- [National Treasury municipal finance data](https://municipaldata.treasury.gov.za/), [API documentation](https://municipaldata.treasury.gov.za/docs), and [eTender data](https://data.etenders.gov.za/)
- [Parliament Have Your Say](https://www.parliament.gov.za/have-your-say) and [e-Petitions](https://www.parliament.gov.za/epetitions)
- [Protection of Personal Information Act](https://www.gov.za/documents/protection-personal-information-act)
- [Decidim](https://docs.decidim.org/), [Ushahidi](https://docs.ushahidi.com/), and [CKAN](https://github.com/ckan/ckan)
