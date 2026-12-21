# TPSG — The People Shall Govern

TPSG is a citizen-led civic operating system for participation, collective action and continuous public accountability in South Africa.

## Three pillars

- **Citizen Agenda** — surface needs, deliberate, prioritise and shape public agendas.
- **Citizen Power** — coordinate participation, skills, resources and economic choices.
- **Citizen Oversight** — follow public commitments, budgets, projects, responses and evidence.

NSD (National Skills Database) and ZAR are independent systems with distinct purposes and data boundaries. Any identity or data link must be narrow, consented and revocable. See the [ZAR technical specification](docs/zar-master-spec-v1.md) for its detailed review scope.

## Current build

The public preview lives on `codex/tpsg-public-foundation`, based on the repository's existing `feature/geographic-foundation` Next.js branch. It includes:

ZAR is currently a specification and review plan. There are no implemented ZAR workflows, live economic data integrations, or payment flows.

- A public home page connecting the three pillars.
- Informational pages for Citizen Agenda, Citizen Power and Citizen Oversight.
- A visible preview notice. No live reports, submissions, voting or evidence uploads are collected.
- Authentication routes that remain closed unless a server-side feature flag is explicitly enabled.

## Supabase status

The existing TPSG Supabase project is active. Its applied `tpsg_foundation_core` migration defines 22 domain tables across `system`, `geography`, `identity`, `civic`, `taxonomy` and `audit`. RLS is enabled but those domain tables have no policies. The live database has no public `profiles` table.

The current app branch contains separate migrations for `public.profiles` and a different geography structure. They are not applied. Do not enable account access or apply those migrations until the app and live schema are reconciled and access policies are reviewed.

## Vercel status

GitHub's Vercel integration reported a Ready preview deployment for this branch. [Open the preview](https://tpsg-git-codex-tpsg-public-foundation-ogwigwiyan-cpus-projects.vercel.app). The Vercel API connector still returns 404 for project and deployment lookup, so it could not independently fetch the page or inspect runtime details.

## Project documents

- [Master platform blueprint v2](docs/master-platform-blueprint-v2.md) — full TPSG brief translation, sitemap, journeys, source register, and review gates.
- [ZAR master technical specification v1](docs/zar-master-spec-v1.md) — independent economic intelligence and citizen action scope, data/source rules, system boundaries, phased plan, and architecture review gate.
- [Product principles](docs/product-principles.md)
- [Architecture and product foundation](docs/architecture.md)
- [Implementation plan](docs/implementation-plan.md)
- [Agent handoff](AGENTS.md)

Never place secrets, private citizen information or real evidence in this public repository.
