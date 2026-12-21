# TPSG agent handoff

## Start here

Read these files before changing product or application code:

1. [README.md](README.md) — current build status and boundaries.
2. [docs/master-platform-blueprint-v2.md](docs/master-platform-blueprint-v2.md) — full TPSG v2 product scope, sitemap, journeys, source register, architecture, and review gates.
3. [docs/zar-master-spec-v1.md](docs/zar-master-spec-v1.md) — ZAR product engines, economic metric rules, source register, conceptual architecture, and gated roadmap.
4. [docs/product-principles.md](docs/product-principles.md) — how the user's product-creation framework applies to TPSG.
5. [docs/architecture.md](docs/architecture.md) — pillars, modules, data boundaries, roles and integration safeguards.
6. [docs/implementation-plan.md](docs/implementation-plan.md) — delivery phases and current integration work.

Treat the user's TPSG master brief and cross-chat TPSG decisions as the source of product intent. The v2 blueprint translates that brief into a review draft. The separate ZAR specification translates the user's ZAR brief and keeps ZAR's purpose, records, and implementation gate distinct. Do not replace them with a generic civic portal plan or start extensive feature work before the relevant blueprint, ZAR architecture, and pilot rules are reviewed.

## Product purpose

TPSG means **The People Shall Govern**. It is a citizen-led civic operating system for South Africa that helps people set shared priorities, coordinate practical participation and follow public commitments through evidence, institutional response and verification.

Its three pillars are:

- **Citizen Agenda** — surface needs, deliberate, prioritise and shape agendas from community to national level.
- **Citizen Power** — coordinate participation, skills, resources and economic choices.
- **Citizen Oversight** — follow public commitments, budgets, projects, service reports, institutional responses and corrective action.

The **National Skills Database (NSD)** and **ZAR** are independent connected systems. NSD aims to map real skills and qualifications, test claimed shortages and improve access to opportunity. ZAR aims to connect economic intelligence, affordability, business-cost analysis, local production and lawful interventions to measurable outcomes. Its detailed requirements are in [docs/zar-master-spec-v1.md](docs/zar-master-spec-v1.md). Keep the systems' purposes, records, authorisation and privacy notices separate.

TPSG is not a political party, an election system or a government authority. Do not present a citizen report, support count or consultation response as an official decision or verified finding.

## Product principles

Apply the user's wishes → desires → wants → needs → necessities order through civic agency, dignity, belonging and the ability to follow through. Design for mobile use, low bandwidth, plain language, accessibility and South Africa's language diversity. Use prompt, clear feedback and source-linked explanations.

Use behavioural and AI capabilities to reduce cognitive load and support informed, voluntary participation. Do not build dark patterns, coercive engagement, political targeting, citizen scoring or hidden influence. AI may explain, summarise and surface source-linked information for human review; it must not determine credibility, suppress a political view, publish findings or submit on a person's behalf.

Prefer interoperability, source provenance, user control and public trust over lock-in. Never monetise private civic profiles or infer political views from employment, skills or purchasing.

## Repository and change rules

- All project work must be saved in GitHub. Do not create or edit project files on the user's computer.
- Use a `codex/*` branch for new work and keep it reviewable in a draft pull request.
- Do not merge directly into `main`.
- Never put credentials, private citizen data or real evidence in this public repository or browser code.
- Treat prototype content as illustrative. Do not fabricate official figures, participation, institutional responses or verification.
- Keep TPSG, NSD and ZAR distinct. Data exchange needs a narrow purpose and explicit, revocable user choice.
- When project material says “Manus”, read it as “Codex”, per the user's instruction.

## Current build state

This branch, `codex/tpsg-public-foundation`, starts from the existing `feature/geographic-foundation` application branch. It adds a public home page and pages for Citizen Agenda, Citizen Power and Citizen Oversight. They are informational preview pages with no live submissions or database integration.

ZAR remains at specification and architecture review. No ZAR workflows, live economic data feeds, or payment flows have been implemented.

Authentication is closed by default. It may only be enabled after a reviewed application/database mapping and access model are in place. Keep `TPSG_PILOT_AUTH_ENABLED=false` until then.

The active Supabase project `tpyifxlezcychyccqipv` is healthy. Read-only inspection found one applied migration, `tpsg_foundation_core`, with 22 domain tables across `system`, `geography`, `identity`, `civic`, `taxonomy` and `audit`. RLS is enabled and there are no policies on those domain tables. There are no public `profiles` tables. The application's existing profile migrations are separate and unapplied. Do not run them against the live project or make database changes until the schema and table-specific policies are reviewed.

GitHub's Vercel integration reported a Ready preview deployment for this branch: https://tpsg-git-codex-tpsg-public-foundation-ogwigwiyan-cpus-projects.vercel.app. The Vercel API connector still returns 404 for the project and deployment and could not fetch the page, so detailed runtime inspection remains unavailable.

