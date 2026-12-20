# Pricing & Licensing — Fibe

> Self-hosted Docker Compose Playgrounds and always-on 24/7 Cloud Agents on your own Linux servers.
> Fibe is strictly self-hosted: your code, containers, databases, and secrets stay on your own Hosts.
> Canonical site: https://fibe.gg/

## Fibe Community

- **Price:** $0 (free to self-host)
- **Deployment:** Single Docker container with built-in SQLite and local storage on your own Linux server
- **Workspace:** Personal workspace
- **Included features:**
  - Hosts (remote SSH Linux servers or local server)
  - Multi-repository Docker Compose Specs (with `x-fibe.gg` launch variables and `fibe.gg/*` service labels) and live Playgrounds with automatic HTTPS
  - 24/7 Cloud Agents (Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, and Pi / local models)
  - OpenID Connect (OIDC) sign-in and account linking (1 identity provider for the administrator), plus TOTP 2FA and passkeys
  - Opt-in mobile push notifications for Fibe Agents (iOS & Android via `push.fibe.gg`, opaque metadata by default; optional per-device signed reply previews never stored by the relay)
  - Resource-scoped Fibe API keys
  - `fibe` CLI, Go SDK, and built-in MCP server
- **Guide:** https://fibe.gg/community/
- **Install:** https://fibe.gg/getting-started/docker-compose-community/

## Fibe Enterprise

- **Licensing model:** Licensed self-hosted edition for teams. **Pay only per Host and per Team.**
- **No seat tax:** $0 per team member — add engineering, QA, PM, and operations users freely.
- **No compute tax:** $0 per CPU core or compute markup — size your own servers freely.
- **Pricing inquiries & licensing:** Email support@fibe.gg or join Early Access at https://fibe.gg/early-access/
- **Deployment:** Scales on PostgreSQL, Redis, and S3-compatible storage; Keygen-verified license activated in Admin -> License
- **Included features:**
  - Everything in Fibe Community
  - Multiple OpenID Connect (OIDC) identity providers, built-in Google sign-in, domain invitations, and OIDC claim-to-Team automatic enrollment
  - Teams with role-based administration, invitations, separate quotas, and shared workspace Host and Agent access
  - Library (versioned Templates, Agent Presets, ENV packs, Artefacts, Mutters, Feedbacks, Conversations, Memories)
  - Bazaar (catalog to publish and launch Templates and Agent Presets)
  - Tasks with schedules, Git triggers, and CI/CD automation
  - Secret Vault, ENV packs, Job ENV, Webhooks, Inbox & browser push notifications, Data Backup, and Audit Logs
  - Managed Gitea and repository mirroring for private VPC and air-gapped networks
- **Guide:** https://fibe.gg/enterprise/
- **Install:** https://fibe.gg/getting-started/docker-compose-enterprise/

## AI Models & Subscriptions

- **Markup:** $0 from Fibe — bring your own AI subscriptions (`fibe-oauth`), provider API keys, or local GPU models (Ollama / vLLM via OpenCode or Pi).

## Companion Apps (Early Access)

- **Apps:** Fibe Hosts and Fibe Agents across iPhone, iPad, Mac, Android, Windows 11, and Ubuntu Linux (Apple Watch and Wear OS coming soon)
- **Access:** Request early access at https://fibe.gg/early-access/ or email beta@fibe.gg
