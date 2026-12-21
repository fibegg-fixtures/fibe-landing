# Product

<!-- impeccable:product-schema 1 -->

Inferred from this repository on 2026-12-06; the owner asked for no interview.

## Platform

web

## Users

Developers, operators and builders deciding whether to run Fibe, plus people already using an installation who
need the guide. Administrators also send teammates here (`fibe.gg/llms.txt`) so an AI assistant can set
them up.

## Product Purpose

fibe.gg is Fibe's public site: product pages (home, Cloud Agents, Use cases, Agents, Security, Ecosystem, Questions, Roadmap, Early access, Privacy, Terms) and the
user guide in two sections, Community (everything both editions share) and Enterprise (what Enterprise adds).

## Positioning

Fibe is a self-hosted platform for running 24/7 configurable cloud Agents (backed by AI subscriptions, provider API keys, or local models, with custom skills, MCP servers, files, and tools) alongside Docker Compose Playgrounds on your own hardware—accessible from the web app, Fibe Agents and Fibe Hosts across iPhone, iPad, Mac, Android, Windows, and Linux, CLI, Go SDK, or MCP.

## Capabilities and Constraints

- Community: SQLite and built-in local storage, one application image, single-account Personal workspace (with optional OpenID Connect sign-in and account linking), Hosts (remote
  SSH or this server, with configurable Playground concurrency), Repositories, Specs, Fibe Templates, Playgrounds (including one-time scheduled Stop), Agents (including Pi and opt-in mobile push notifications via `push.fibe.gg`), automatic updates, SDK, CLI and MCP.
- Enterprise: everything in Community on PostgreSQL, Redis and S3, plus multiple OpenID Connect providers, built-in Google sign-in, domain invitations and OIDC claim-to-Team mappings, Teams (with shared workspace Host and Agent access), Library, Bazaar, Agent Presets, Agent
  Defaults, Tasks with schedules and triggers, ENV packs, Secret Vault, webhooks, Inbox and browser push notifications, quotas and Audit Logs.
- Ecosystem covers Fibe Hosts and Fibe Agents, the fibe CLI and Go SDK, fibe-agent-go (Go + React Agent runtime) and fibe-oauth.
  The Apple apps use TestFlight. Android, Windows and Linux screenshots show early-access builds.
  Confirm public availability separately before adding store or download links.
  Community and Enterprise marketplace images for AWS and DigitalOcean are coming soon.
- Fibe is strictly self-hosted (no managed/SaaS `fibe.gg` hosting); Early Access covers betas for Fibe Hosts and Fibe Agents across Apple and Kotlin platforms plus release updates via newsletter or beta@fibe.gg.
- Docusaurus 3 site, English only, deployed to Cloudflare Pages on every push to `main`.

## Brand Commitments

- Product terms: Host, Spec, Repository, Team, Task, Agent, Library, Audit Logs, Playground.
- All product pages, guides, and handbooks share one direct, engaging second-person voice ("you", "your") with clear task instructions.
- The Fibe mark: Flourish, a violet-to-cyan tilde crossing a curved white slash on a midnight tile (`static/img/fibe.svg`).
- The footer keeps its Ukraine support note, social links and legal links.

## Evidence on Hand

Web captures live in `static/img/screens/`. The iPhone, Android, Windows and Ubuntu examples live in `static/img/ecosystem/`. There are
no customer logos, testimonials, benchmarks or prices; never invent them.

## Product Principles

1. The guide is the product's contract: documentation meaning never changes for the sake of presentation.
2. Show the real interface rather than describing it.
3. One idea per screen; every capability stays reachable.
