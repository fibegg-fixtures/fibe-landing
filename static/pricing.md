# Pricing & Licensing — Fibe

> Self-hosted Docker Compose Playgrounds and always-on 24/7 Cloud Agents on your own Linux servers.
> Both editions are self-hosted so your code, containers, databases, and secrets stay on your own Hosts. Optional personal Fibe Community beta environments are available through Early Access at https://fibe.gg/early-access/.
> Canonical site: https://fibe.gg/

## Fibe Community

- **Price:** $0 (free to self-host)
- **Deployment:** Single Docker container with built-in SQLite and local storage on your own Linux server
- **Workspace:** Personal workspace
- **Included features:**
  - Hosts (remote SSH Linux servers or local server, configurable Playground concurrency 1–16)
  - Multi-repository Docker Compose Specs (with `x-fibe.gg` launch variables and `fibe.gg/*` service labels) and live Playgrounds with automatic HTTPS
  - 24/7 Cloud Agents (`ghcr.io/fibegg/fibe-agent-go` supporting Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, and Pi / local models)
  - OpenID Connect (OIDC) sign-in, custom PNG provider icons, and account linking (1 identity provider for the administrator), plus TOTP 2FA and passkeys
  - Opt-in mobile push notifications for Fibe Agents (iOS & Android via `push.fibe.gg`, opaque metadata by default; optional per-device signed reply previews never stored by the relay)
  - Resource-scoped Fibe API keys (per-record permissions, opt-in created-resource grants, and per-key GitHub App repository grants)
  - `fibe` CLI, Go SDK, and both local and hosted stateless `/mcp` MCP server
- **Guide:** https://fibe.gg/community/
- **Install:** https://fibe.gg/getting-started/docker-compose-community/

## Fibe Enterprise

- **Licensing model:** Licensed self-hosted edition for teams. **Pay only per Host and per Team.**
- **No seat tax:** $0 per team member — add engineering, QA, PM, and operations users freely.
- **No compute tax:** $0 per CPU core or compute markup — size your own servers freely.
- **Pricing inquiries & licensing:** Email support@fibe.gg or join Early Access at https://fibe.gg/early-access/
- **Deployment:** Scales on PostgreSQL, Redis, S3-compatible storage, and bundled private Gitea; Keygen-verified license activated in Admin -> License (up to 3 installation activations per key, with self-service deactivation)
- **Included features:**
  - Everything in Fibe Community
  - Multiple OpenID Connect (OIDC) identity providers, built-in Google sign-in, domain invitations, and OIDC claim-to-Team automatic enrollment (including verified email domains `@example.com`)
  - Teams with role-based administration, invitations, separate quotas, shared workspace Host and Agent access, and scoped Team GitHub grants
  - Logical workspace export/import (`fibe-enterprise operator transfer` and import Tasks)
  - Library (versioned Templates, Agent Presets, ENV packs, Artefacts, Mutters, Feedbacks, Conversations, Memories)
  - Bazaar (catalog to publish and launch Templates and Agent Presets)
  - Tasks with schedules, Git triggers, and CI/CD automation
  - Secret Vault, ENV packs, Job ENV, Webhooks, Inbox & browser push notifications, Data Backup, and Audit Logs
  - Bundled private Gitea (internal-only by default, with optional linked-session web SSO via `FIBE_GITEA_WEB_ORIGIN` + `Allow Gitea web access`) and repository mirroring for private VPC and air-gapped networks
- **Guide:** https://fibe.gg/enterprise/
- **Install:** https://fibe.gg/getting-started/docker-compose-enterprise/

## AI Models & Subscriptions

- **Markup:** $0 from Fibe — bring your own AI subscriptions (`fibe-oauth`), provider API keys, or local GPU models (Ollama / vLLM via OpenCode or Pi).

## Early Access & Companion Apps

- **Hosted beta:** Request a personal Fibe Community beta environment (evaluation only; no automatic backups) alongside companion app invites at https://fibe.gg/early-access/
- **Apps:** Unified Fibe Agents (combining guided Mac/Linux/Windows Host setup and Agent control; standalone Fibe Hosts retired) across iPhone, iPad, Mac, Android, Windows 11, and Ubuntu Linux (Apple Watch and Wear OS coming soon)
- **Access:** Request early access at https://fibe.gg/early-access/ or email beta@fibe.gg
