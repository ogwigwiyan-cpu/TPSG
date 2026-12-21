# TPSG agent handoff

## Start here

Before changing code, read these files in order:

1. [README.md](README.md) — project summary and prototype limits.
2. [docs/architecture.md](docs/architecture.md) — TPSG vision, pillars, modules, system boundaries, roles, proposed data model, integration research, safeguards and open decisions.
3. [docs/implementation-plan.md](docs/implementation-plan.md) — phases, pilot exit criteria, delivery approach and measures.

Treat the user's TPSG master project brief as the source of product intent. Do not replace it with a generic civic portal plan.

## What TPSG is

TPSG means **The People Shall Govern**. It is a citizen-led civic operating system and accountability initiative for South Africa. It helps people identify shared priorities, organise lawful participation and practical solutions, and follow public commitments through evidence, institutional response and verification.

Its three pillars are:

- **Citizen Agenda** — surface needs, deliberate, prioritise and shape agendas from community to national level.
- **Citizen Power** — organise participation, skills, resources and economic choices while preserving each person's independent rights.
- **Citizen Oversight** — track public commitments, budgets, projects, service reports, institutional responses and corrective action.

TPSG is not a political party, an election/voting system, a petition-only site, or a government authority. It must not claim powers held by Parliament, courts, municipalities or public institutions.

**NSD** (National Skills Database) and **ZAR** (citizen economic power) are distinct systems. Keep separate purposes, records, authorisation and privacy notices. Any identity link or data exchange must be narrow, explicit, consented and revocable.

## What is in the repository now

This status snapshot describes the foundation work in the current draft PR:

- The README introduces TPSG and states the prototype boundaries.
- The architecture document maps all ten modules, roles, proposed entities, security principles, source integrations and open governance decisions.
- The implementation plan sets out the public prototype, governed pilot, public-data integrations and separate NSD/ZAR connections.
- The root static prototype consists of index.html, styles.css and app.js. It has responsive navigation and sample views for the three pillars, legislation, community projects, NSD, ZAR and the knowledge library.
- Prototype draft, support, follow and area-label actions operate in the current page only. They are not submitted, sent to a service, or persisted after reload.
- The UI uses sample content and no live citizen records, real ward lookup, public-source ingestion, authentication, backend, uploads, analytics or integration credentials.
- GitHub Pages settings have not been changed. A static site can be hosted there if the repository owner enables it.
- Supabase account access is connected. The existing TPSG project was restored and most recently reported ACTIVE_HEALTHY. It has one recorded migration named tpsg_foundation_core, existing custom schemas, and no tables in the public schema. No schema changes were made during connection setup. The prototype is not yet wired to this database.
- GitHub's Vercel integration now reports a `tpsg` project. PR #1's preview deployment failed; PR #2's `codex/tpsg-public-foundation` preview is reported Ready at https://tpsg-git-codex-tpsg-public-foundation-ogwigwiyan-cpus-projects.vercel.app. The Vercel API connector still returns 404 for project/deployment lookup and cannot fetch the preview, so detailed runtime inspection remains unavailable.

Treat all technical choices and integration candidates as recommendations unless marked confirmed in the architecture document. No government API connection, NSD service or ZAR service is configured by this work.

## What remains to be done

Before real public participation or personal data collection:

1. Decide TPSG's process governance, moderator and evidence-review responsibilities.
2. Define eligibility, participation rules, result methodology, appeals and publication thresholds.
3. Complete privacy, lawful-basis, consent, retention, deletion, security and incident-response decisions.
4. Decide pilot community, languages, translation process and community testing plan.
5. Select a backend, data host, region and operators based on cost, privacy, security, continuity and support capacity.
6. Implement a small pilot workflow, then enforce access at the database/API layer and verify allowed and denied paths.
7. Add one source integration at a time with provenance, coverage, data-quality and staleness labels.
8. Define and build the separate NSD and ZAR integration contracts only after their owners and data boundaries are confirmed.
9. Inspect the Ready preview from PR #2 and resolve Vercel API access before any production deployment.

Do not represent these items as complete because a screen, link or sample interaction exists.

## Agent working rules

- The user requires project artifacts and changes to be saved in GitHub. Do not create or edit project files on the user's computer. Make changes through GitHub.
- Use a codex/ branch for new work and keep changes reviewable in a draft pull request unless the user gives a different direction.
- Keep the UI and documentation explicit about prototype status, data sources, dates, coverage and verification.
- Never put credentials, private citizen data or real evidence in this public repository or browser code.
- Do not fabricate official figures, community support, institutional responses or verified facts.
- Keep TPSG, NSD and ZAR distinct.
- When project material says “Manus”, read it as “Codex”, per the user's instruction.
- Explain what changed, where it lives in GitHub, what was verified and what remains a prototype or open decision.
