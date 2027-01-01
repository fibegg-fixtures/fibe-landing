# Product Marketing Context

**Document version:** v14
**Last updated:** 2027-01-01

## Product Overview
**One-liner:** Run Docker Compose Playgrounds and AI Agents on your own servers. Guide the work from your browser, iPhone, iPad, Mac, Android, Windows, or Linux.
**What it does:** Launch a Playground from your Docker Compose files, including services across multiple repositories. An Agent (`ghcr.io/fibegg/fibe-agent-go`) can keep working on your Host after you close your laptop. Connect an individual Agent to a private service through Tailscale, NetBird, ZeroTier or WireGuard. Configure Host HTTPS with Automatic ACME, Provided PEM certificates, or External proxy origin certificates. Personal workspaces can read public GitHub Repositories without connecting an account, at a lower request limit; installation-wide GitHub integration uses GitHub App readiness (with no shared installation-wide PAT). Receive opt-in mobile push alerts through `push.fibe.gg` (metadata-only by default, with optional per-device signed reply previews never persisted by the relay), inspect 3D `.glb` models or file deliverables inline, answer a question, or steer the next change with unified **Fibe Agents**—which also handles guided Mac (Lima), Linux (Incus/KVM or direct), and Windows (Hyper-V) setup over Local Network Only private HTTPS (with QR device pairing) or Internet via Cloudflare Tunnel (standalone Fibe Hosts has been retired). Use a supported AI subscription, provider API key, or configured local model, scope each Agent's Fibe API key (per-record permissions, opt-in created-resource grants, and per-key GitHub App repository grants), connect remote MCP clients directly via the hosted stateless `/mcp` endpoint, and sign in with a password, passkey, or OpenID Connect (OIDC). Unified Fibe Agents is in Early Access on iPhone and iPad (TestFlight `1.0 (65)` with a paired Apple Watch companion), Mac (Catalyst build `64`), Android (`1.0.10 (11)` live on Google Play open testing `beta` track, kit `f30974a0`), Windows 11, and Ubuntu Linux. Public watch availability is still planned.
**Product category:** Self-hosted Docker Compose Playground & 24/7 Cloud AI Agent platform
**Product type:** Self-hosted software (Docker Compose deployment + unified native Apple and Kotlin Multiplatform Fibe Agents app in Early Access + open-source CLI, Go SDK, hosted & local MCP, and Go+React Agent runtime). Both editions are self-hosted on your own Linux servers; `/early-access/` additionally offers optional personal Fibe Community beta environments (provisioned via Fibe SaaS `saas-d7fd542-kit0a2d095e` live on `playgrounds.dev`, `console.playgrounds.dev`, and `saas.fibe.live`; evaluation only with no automatic backups) alongside Fibe Agents beta invites.
**Business model:** Two-edition self-hosted open-core model:
- **Fibe Community:** Free to self-host on your own servers (single container, built-in SQLite and local storage, Personal workspace, 1 OpenID Connect identity provider with custom PNG icon, External proxy HTTPS origin certificates, hosted stateless `/mcp`, scoped API keys with per-key GitHub and created-resource grants, opt-in Fibe Agents mobile push notifications, Host updater 1.1.0+ self-updates).
- **Fibe Enterprise:** Licensed self-hosted edition for teams (scales on PostgreSQL, Redis, S3-compatible storage, and bundled private Gitea with optional linked-session web SSO via `FIBE_GITEA_WEB_ORIGIN` + `Allow Gitea web access`; Keygen-verified license supporting up to three installation activations per key with self-service deactivation in **Admin → License**; multiple OpenID Connect providers with custom PNG icons, Google sign-in, and OIDC claim + verified email domain `@example.com` Team mappings; logical workspace export/import via `fibe-enterprise operator transfer`; Host updater 1.1.0+ private service adoption and self-Host bootstrap). **Pay only per Host and per Team** (concrete pricing TBD). No per-seat / per-team-member fees and no CPU-core or compute markups.

**Published releases on 1 January 2027.** Production Docker Hub carries Fibe Community `1.0.66` (build `67`) and Fibe Enterprise `1.0.81` (build `82`). The Enterprise installation at `app.fibe.gg` serves build `82`. Fibe SaaS runs `saas-d7fd542-kit0a2d095e`. The current CLI, Go SDK and MCP release is `v0.4.16`. Fibe Agents for iPhone and iPad is in internal and external TestFlight testing at `1.0 (65)`. Google Play open testing carries `1.0.10 (11)`. Both use installer kit `f30974a0`. Mac Catalyst remains on build `64`.

**Signed Beta releases.** Community `1.0.67` (build `68`) and Enterprise `1.0.82` (build `83`) are available for Linux on AMD64 and ARM64. Live ARM64 upgrades from Production builds `67` and `82` also updated the Host updater from `1.1.0` to `1.1.1`. Label route withdrawal, Task commit selection and Team automation checks as Beta in demos. Public API downloads and handbooks still describe Production.

**Agent automation in Community 1.0.53 and Enterprise 1.0.71.** Both editions can use a signed webhook or selected Git events to start or prompt an Agent. Teams can reuse the same review instructions while each Agent pins its own skill and system prompt versions and supplies project parameters. Wake and idle shutdown are independent opt-ins. Enterprise adds signed Task launches and Playground sign-in for members and approved preview-only reviewers. Check the installed version before a demo or proposal.

**Rollout demonstrations.** Use a stateless web service with an accurate readiness check. Keep requests flowing through the public Host name while you apply a change. Point out the running build and the newly built image separately. The proxy needs time to discover healthy replacements and withdraw old replicas. Avoid promising uninterrupted traffic on an untested Host or a service without drain support.

**Enterprise automation.** Pin a Task to a verified Repository commit for a reproducible check. Show the selected revision alongside the result. A Team member assigning a different runtime key to an Agent needs matching permissions and resource grants, or unrestricted key management where allowed. A Repository trigger also checks access to the Job ENV entries and Secrets it uses.

## Target Audience
**Target companies:** Solo builders, indie founders, small businesses, lean product startups, engineering teams, and security-conscious or regulated organizations (including private-VPC and air-gapped environments) and AI researchers.
**Decision-makers:**
- *Community:* Solo developers, indie founders, technical operators, and domain experts turning workflows into software.
- *Enterprise:* CTOs, VPs of Engineering, Engineering Managers, Platform/DevOps leads, and Security/Infrastructure leads.
**Primary use case:** Run a multi-service Playground from Docker Compose and have an Agent work on it on your own Host. Check the result, answer a question, or change direction from another device.
**Jobs to be done:**
- Launch a Playground from Docker Compose across multiple repositories (with one-time scheduled Stop or automatic expiry, and per-Host simultaneous deploy concurrency controls). Steer an Agent from the web, iPhone, iPad, Mac, Android, Windows, or Linux.
- Run automated 24/7 Agents on your own hardware and existing AI subscriptions to check Sentry, review pull requests, update dependencies, analyze marketing/ops, and handle team requests.
- Roll out shared Playgrounds and AI Agents across an entire engineering team without paying per seat or per CPU core, while controlling network isolation, resource-scoped API keys, secrets, quotas, and Audit Logs—all the way to air-gapped operation.
**Use cases:**
- Live Playgrounds paired with interactive 24/7 Agents making and verifying changes in real time
- Automated maintenance and ops Agents (Sentry triage, PR reviews, dependency updates, CI fixes)
- Multi-repository, arbitrarily complex multi-service staging, UAT, and per-branch / per-PR Playgrounds
- Business and org Cloud Agents (inbox/email briefings, marketing campaign analysis, org state updates, shared team desk)
- Production self-hosting of web apps, APIs, internal business tools, and open-source software
- Private VPC or fully offline / air-gapped Agent workflows using local models (Ollama / vLLM)
- Weekend prototypes, games, and build-in-public demos

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| **User** (Developer / Builder / Ops User) | Fast deploys, multi-repo Compose parity, keeping their own AI subscriptions/rules/skills, steering work from anywhere | Server/SSL plumbing eats weekends; local Agents stop when the laptop closes; switching providers or tools breaks workflow | Launch a Playground and steer an always-on Agent from web, phone, desktop, CLI, or MCP—with opt-in mobile push alerts, widgets, scoped search, 3D GLB previews, and your own `docker-compose.yml`, skills, MCPs, and AI subscriptions |
| **Champion** (Senior Engineer / Platform Lead / Technical Founder) | Shipping faster with a lean team, eliminating shared-staging bottlenecks, automating routine engineering chores | Ad-hoc VPS scripts don't scale; shared staging blocks QA; repetitive Sentry checks, PR reviews, and dependency updates drain focus | Reusable Specs for complex multi-repo stacks, ephemeral Playgrounds, automated Enterprise Tasks & Agents, and standardized Agent Presets/Defaults |
| **Decision Maker** (CTO / VP Engineering / Small Business Owner) | Team velocity, predictable costs as the team grows, governance without lock-in | Per-seat SaaS pricing penalizes broad adoption; local AI scripts lack visibility, secret hygiene, and audit trails | Shared Team workspaces, multi-provider OIDC SSO with claim and verified email domain Team enrollment, per-key GitHub repository grants, logical workspace transfer CLI, Secret Vault, Audit Logs, and self-hosted ownership—paying only per Host and per Team, never per member |
| **Technical Influencer** (Security / Infra Engineer) | Choosing the exact security posture, network boundaries, least privilege, auditability, offline capability | Coding Agents running on laptops with unrestricted SSH keys and egress, or SaaS tools requiring code to leave the perimeter | Full dial from cloud simplicity to strict private VPC security groups, per-Agent resource-scoped & GitHub-scoped API keys (with opt-in created-resource grants), hosted stateless `/mcp`, internal Git, local models, and open-source Go + React runtime (`fibe-agent-go`) |
| **Financial Buyer** (Founder / Engineering Leadership) | Predictable TCO, using existing servers and AI subscriptions without seat or compute taxes | Per-user SaaS pricing and per-core / PaaS compute markups compound as teams and workloads scale | Free Community edition; Enterprise charges only per Host and per Team—no per-team-member fees, no CPU-core pricing, bring your own hardware and AI subscriptions |

## Problems & Pain Points
**Core problem:** Launching multi-service apps on your own hardware takes repetitive server plumbing, local AI Agents stop the moment your laptop closes, and existing cloud/self-hosting tools force you to choose between simple SaaS lock-in and manual infrastructure—without combining Playgrounds and always-on Agents.
**Why alternatives fall short:**
- Self-hosted PaaS tools deploy apps, but don't pair live Playgrounds with 24/7 configurable multi-provider Agents, mobile steering, or Enterprise Agent governance.
- Hosted SaaS PaaS and cloud coding Agents lock you into their infrastructure, pricing, or single model provider, struggle with arbitrarily complex multi-repo Docker Compose topologies, and cannot run fully offline.
- Local coding Agents stop when your laptop sleeps, can't run automated background jobs (Sentry, PRs, dependency updates), and carry unrestricted access to your laptop's credentials.
- Per-seat and per-core licensing punishes growing teams and discourages giving QA, PMs, and operators direct access.
**What it costs them:** Lost weekends on server setup, manual babysitting of Sentry/PRs/dependencies, stalled staging reviews, compounding per-seat/per-core SaaS bills, and security exposure from Agents running on developer laptops.
**Emotional tension:** Frustration with infrastructure plumbing and tool sprawl; frustration with paying rent per seat or per core on your own hardware; anxiety over giving autonomous Agents unchecked access or sending private code to third-party clouds.

## Competitive Landscape
*(Internal positioning reference — do not directly name or compare competitors on the public website yet.)*
**Direct:** None identified that cover Fibe's combined core (Docker Compose simplicity + always-on Agents on your own hardware and AI subscriptions + live Playgrounds paired with Agents + fully offline operation when needed + native multi-repository and arbitrary multi-service complexity).
**Indirect (partial alternatives):**
- **Vercel** — falls short on self-hosting, Docker Compose / arbitrary multi-service backends, private VPC / offline operation, and 24/7 configurable Agents on your own hardware.
- **Dokploy** — falls short because it focuses on app deployment without integrated 24/7 multi-provider Cloud Agents, mobile steering, or Enterprise Agent governance (Presets, Library, resource-scoped Agent API keys).
- **Coolify** — falls short for the same reason: self-hosted deployment without tightly coupled 24/7 configurable Cloud Agents, bring-your-own-subscription multi-provider Agent orchestration, or Enterprise Agent automation/governance.
- **Claude (Claude Code / hosted Claude)** — falls short as a standalone tool because local sessions stop when your laptop closes, hosted sessions lack your own multi-repo Docker Compose Playgrounds and private/offline hardware control, and it locks you to a single provider.
**Secondary:**
- **DIY Linux VPS + SSH + Docker Compose + reverse proxy scripts** — falls short on repeatable multi-Playground lifecycles, automatic HTTPS, mobile control, and Agent automation.
- **Local laptop Agents + shared staging servers** — falls short on 24/7 uptime, background triggers (Sentry, PRs, dependencies), and workstation isolation.

## Differentiation
**Key differentiators:**
- **Playgrounds + 24/7 Cloud Agents working together:** Launch a live Playground and steer an always-on Agent making changes inside it from web, iPhone, iPad, Mac, Android, Windows, or Linux—plus run automated Agents for Sentry checks, PR reviews, and dependency updates.
- **Docker Compose simplicity for real-world complexity:** Standard `docker-compose.yml` (with `fibe.gg/*` labels) that works natively across multiple GitHub repositories and services of arbitrary complexity.
- **Your hardware, your subscriptions, your tools:** Run Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode or Pi. Where supported, use existing AI subscriptions (`fibe-oauth`) or provider API keys. Pi uses keys or local endpoints.
- **Full control over the simplicity-vs.-security trade-off:** Dial anywhere from fast cloud convenience (automatic HTTPS, guided setup in Fibe Agents) to strict private VPCs, operator security groups, resource-scoped Fibe API keys, and completely offline / air-gapped operation.
- **Per-Host and per-Team Enterprise pricing (no seat or CPU-core tax):** Add your whole team—engineering, QA, PM, ops—and size your servers freely without paying per team member or per CPU core.
- **Assistant-driven onboarding & full scriptability:** Connect via `fibe.gg/llms.txt`, `fibe` CLI, Go SDK, or local and hosted stateless `/mcp` servers.
**How we do it differently:** A Playground and an Agent can run together on a Host you operate. Bring your Compose files, choose a supported provider, and review the work against running services.
**Why it matters:** You can close your laptop while the Agent works. When it needs input or finishes a reply, an opt-in push alert wakes Fibe Agents on your phone (sending signed opaque metadata by default through `push.fibe.gg`, with optional per-device signed reply previews) so you can answer, inspect diffs or 3D models, and move on without setting up a second development environment.
**Reasons to choose Fibe:** Run a Playground and its Agent on hardware you control, use your existing Compose files, and choose the provider and network access that fit the work.

## Objections
| Objection | Response |
|-----------|----------|
| **Will Enterprise pricing explode as we add teammates or bigger servers?** | No. Enterprise is licensed only per Host and per Team—we don't charge per team member or per CPU core. |
| **Where does my data go?** | You run Fibe on your own infrastructure. An Agent has full access to the Host it runs on. The model provider, identity provider, and tools you connect determine which data leaves it (opt-in mobile push notifications send signed opaque event IDs through `push.fibe.gg` by default, with optional per-device signed assistant reply previews that are never persisted by the relay and never include prompts). Choose the Host and review those connections before giving an Agent private work. |
| **How do we separate sensitive work?** | Choose separate Hosts and Teams for separate trust groups. An Agent on **This server** can access the installation machine. A Playground reader can see environment values in Compose and Debug. Within a Team, an Agent key with permission to read another Agent can see that Agent’s environment and startup configuration. |
| **Can I work offline?** | For an isolated deployment, plan for local models, repositories, images, and dependencies. A workflow that needs a remote provider or browser approval still needs access to that service. |
| **Do I need a heavy stack just to try it?** | No. Fibe Community is free and runs in a single Docker container (`curl -fsSL https://fibe.gg/install.sh \| sh` or `docker run ... viktorvsk/fibe-community`) with built-in SQLite and local storage. |
| **Do I have to pay extra AI markups or get locked into one model?** | No. Use the Claude, Codex, Gemini, or Antigravity subscriptions you already pay for, bring API keys (including OpenCode and Pi), or run local models on your own GPUs. |
| **Where do I run Fibe?** | Install Fibe on a Linux server you operate. You manage its access, network rules, updates, and backups. |

**Anti-persona:**
- Buyers who want a managed SaaS and refuse to run or connect any Linux Host.
- Organizations locked exclusively into Kubernetes-only workflows with no interest in Docker Compose.
- Buyers expecting bundled AI model subscriptions/credits included in the platform price.

## Switching Dynamics
**Push:** Losing time to server/SSL plumbing; local AI Agents stopping whenever the laptop closes; repetitive maintenance (Sentry checks, PR reviews, dependency updates); per-seat or per-core SaaS pricing; security blockers against cloud-hosted coding Agents or laptop-resident Agents.
**Pull:** Live multi-repo Docker Compose Playgrounds paired with 24/7 Agents steerable from web, iPhone, iPad, Mac, Android, Windows, and Linux; bring your own hardware and AI subscriptions; full control over simplicity vs. security (including offline); free single-container Community edition; Enterprise pricing only per Host and per Team.
**Habit:** Existing local Claude Code/Codex workflows; familiar SSH/Compose scripts; existing PaaS setups (Vercel, Coolify, Dokploy) or CI pipelines.
**Anxiety:** Worry that self-hosting means ongoing server maintenance; concern about autonomous Agents breaking things or accessing too much; Early Access status of native mobile and desktop apps; concrete Enterprise pricing numbers not yet public.

## Customer Language
**How they describe the problem:**
- *(Not yet captured — add verbatim quotes as beta requests, Slack threads, and user calls come in.)*
**How they describe us:**
- *(Not yet captured — add verbatim quotes as users describe Fibe in their own words.)*
**Words to use:** self-hosted, your own hardware, your own servers, your own subscriptions, automatic HTTPS, 24/7 Cloud Agents, Playground, Spec, Host, Repository, Task, Library, Bazaar, Team, Audit Logs, least privilege, resource-scoped API keys, private VPC, fully offline / air-gapped, pay only per Host and per Team (never per seat or CPU core).
**Words to avoid:** hosted Fibe SaaS / managed Enterprise cloud (both editions are self-hosted; only optional personal Community evaluation beta environments are provisioned via `/early-access/`); generic substitutes for fixed product nouns ("instance", "cluster", "bot", "project" instead of Playground, Host, Agent, Spec); empty hype ("seamless", "revolutionary", "all-in-one"); heavy technical jargon on top-level marketing pages.
**Glossary:**
| Term | Meaning |
|------|---------|
| **Host** | A Docker-capable Linux machine (remote SSH or "This server", with configurable Playground concurrency `1–16`, default `2`, and Automatic ACME, Provided, or External proxy HTTPS certificates) configured to run Fibe workloads. |
| **Repository** | A connected Git repository (GitHub in both editions via GitHub App readiness; bundled private Gitea with optional linked-session web SSO and mirroring in Enterprise) used as source or build input. |
| **Spec** | A saved Docker Compose definition and launch configuration used to deploy a Playground or run a Task. |
| **Playground** | A long-running, isolated environment deployed from a Spec on a Host, with automatic HTTPS URLs, one-time scheduled Stop or expiry, logs, and terminals. |
| **Agent** | An AI assistant running in its own Host container runtime, controlled through Bridge, Fibe Agents (iPhone, iPad, Mac, Android, Windows, and Linux), CLI, Go SDK, or MCP. |
| **Task** *(Enterprise)* | A finite job-mode run (manual, scheduled, or Git-triggered) that exits when watched services complete. |
| **Team** *(Enterprise)* | A shared workspace with role-based administration, invitations, domain/OIDC claim enrollment, separate quotas, and shared access to all workspace Hosts and Agents. |
| **Library** *(Enterprise)* | Workspace catalog for versioned Templates, Agent Presets, ENV packs, Artefacts, Mutters, Feedbacks, Conversations, and Memories. |
| **Bazaar** *(Enterprise)* | Public catalog where published Templates and Agent Presets can be discovered and launched. |
| **Secret Vault** *(Enterprise)* | Encrypted owner-bound storage for long-lived credentials injected at runtime. |
| **ENV pack** *(Enterprise)* | Reusable plain-text non-secret environment-variable map stored in the Library and attached to Playgrounds or job-mode Specs. |
| **Job ENV** *(Enterprise)* | Owner-wide or Repository-scoped environment entries injected into Task runs. |
| **Mutter** *(Enterprise)* | A short status, proof, blocker, or problem note posted by an Agent to the Library. |
| **Audit Logs** *(Enterprise)* | Read-only history of actions, sign-ins, and configuration changes across a workspace or installation. |
| **Fibe Compose label** | A `fibe.gg/*` service label configuring routing, source builds, zero-downtime rollouts, or Task watching. |
| **Bridge** | The web interface for interacting with running Agents. |

## Brand Values
*Each value: a short sayable phrase, one sentence of meaning, and what it costs us. (`Costs us` lines are left blank until explicitly confirmed—never invent them.)*

**1. You own the trade-off between simplicity and security.**
Use your own tools and dial anywhere from fast cloud convenience to strict permissions and fully offline operation—we never force that choice for you.
*Costs us:*

**2. Use your own tools, hardware, and subscriptions.**
Bring standard Docker Compose, multiple GitHub repos, your own Linux servers, and the AI subscriptions or local models you already rely on—with no lock-in and no per-seat or per-CPU-core rent.
*Costs us:*

**3. Show the real product.**
We show authentic screens, live Compose files, and real limits—never mockups, fabricated benchmarks, or invented proof.
*Costs us:*

**4. The guide is the contract.**
Documentation states exact product behavior, limits, and edition boundaries honestly; marketing polish never overrides accuracy.
*Costs us:*

**5. Support Ukraine, plainly and subtly.**
We state our public support for Ukraine quietly and consistently, without performative noise.
*Costs us:*

**Where each one is enforced:**
1. Self-hosted architecture (`docs/concepts/self-hosted.md`), VPC/offline topology & resource-scoped / GitHub-scoped API keys (`src/pages/security.js`, `docs/advanced/api-keys.md`).
2. Standard `docker-compose.yml` + `fibe.gg/*` labels, multi-provider `fibe-oauth` / OpenCode and Pi local models, and Enterprise Host/Team licensing (`docs/enterprise.md`).
3. Real screenshots only and explicit ban on invented logos, testimonials, benchmarks, or prices (`PRODUCT.md`, `DESIGN.md`).
4. Contract-checked docs and OpenAPI/SDK schema synchronization (`README.md`, `PRODUCT.md`).
5. Quiet footer support note (`src/theme/Footer/index.js`, `PRODUCT.md`).

## Brand Voice
| Attribute | Means | Doesn't mean | Example line |
|-----------|-------|--------------|--------------|
| **Declarative & calm** | Short, confident statements; one idea at a time; specifics over adjectives | Cold, curt, or lifeless | `"Compose in. Playground out."` / `"Runs on any Linux server."` |
| **Direct second-person** | Talks straight to `"you"` with active verbs and clear steps | Bossy or patronizing | `"Save your Docker Compose setup once as a Spec, then spin up as many isolated Playgrounds as you need."` |
| **Evidence-first** | Names real files, exact terms, clear Community vs. Enterprise lines, and concrete limits | Wall-of-jargon on marketing pages or hiding complexity | `"Single container · Built-in storage (SQLite)"` |
| **On the builder's side** | Explains what Fibe handles and what the operator chooses | Dismissive of security or operational rigor | `"Choose a domain and configure automatic HTTPS for your Playground."` |

**Tone by context:**
- **Support:** Calm, direct, step-by-step. Answer first; state limits or failures plainly.
- **Launch:** Energy carried by specifics—what shipped, which edition it's in, how to try it—never hype or superlatives.
- **Errors:** One sentence on what happened, one on how to fix or recover. Separate async acceptance from remote completion cleanly; no jokes when someone is blocked.
- **Sales:** Peer-to-peer operator tone. Lead with deployment reality (Playgrounds + 24/7 Agents, simplicity-to-offline dial, pay only per Host and per Team), skip buzzwords.
- **Social:** Sharp, builder-to-builder; show real screens, Compose files, or live Agent workflows rather than abstract claims.
**Terms we own:** Host, Spec, Repository, Team, Task, Agent, Library, Bazaar, Playground, ENV pack, Secret Vault, Job ENV, Mutter, Audit Logs, Bridge, Fibe Agents, Fibe Templates.
**Never use (and why):**
- *"Fibe Cloud" / "managed Fibe SaaS"* — Both editions are self-hosted; Early Access offers only optional personal Fibe Community evaluation beta environments (no automatic backups), so implying a production managed SaaS creates false expectations.
- *"Seamless", "effortless", "revolutionary", "all-in-one platform"* — Empty clichés that contradict the calm, evidence-first voice.
- *Invented customer logos, testimonials, benchmarks, or placeholder prices* — Explicitly banned by product/brand commitments (`PRODUCT.md`, `DESIGN.md`).
- *Substituting generic nouns ("sandbox", "bot", "cluster") for fixed product terms* — Breaks consistency between marketing copy and the guide contract.

## Proof Points
**Metrics:** *(None published yet — never invent.)*
**Customers:** *(None published yet — never invent.)*
**Testimonials:** *(None on hand yet — never invent.)*
**Value themes:**
| Theme | Proof |
|-------|-------|
| Real working interface | Authentic product screenshots (`static/img/screens/`, `static/img/ecosystem/`) and interactive demos on `fibe.gg` (Compose, Cloud Agents, Isolation) |
| Inspectable open-source tooling | Public GitHub repos (`github.com/fibegg`): `fibe-agent-go` (Go + React Agent runtime, MIT, `ghcr.io/fibegg/fibe-agent-go`), `sdk` (CLI/Go SDK/MCP), `fibe-oauth`; public multi-arch Docker Hub images (`linux/amd64`, `linux/arm64`) |
| Documented contract, videos & AI-ready onboarding | Full OpenAPI spec, JSON Schema, `fibe.gg/llms.txt`, 59 narrated guide video walkthroughs with WebVTT transcripts and watch pages (`/videos/`), and printable Community (22 pp.) & Enterprise (36 pp.) PDF handbooks |

## Goals
**Business goal:** Capture visitor emails through the Early Access funnel (`/early-access/`), grow self-hosted Fibe Community adoption, build the Fibe Agents Early Access beta cohort across Apple and Kotlin platforms (including guided Mac/Linux/Windows Host setup), and convert engineering teams to licensed Fibe Enterprise deployments (per Host and per Team, up to three installation activations per key).
**Conversion action:**
1. **Primary site funnel:** Request a personal Fibe Community beta environment and Fibe Agents beta invite via `/early-access/` (posts to `https://saas.fibe.live/register`; Brevo sends confirmation/setup emails; beta environments have no automatic backups). The site footer separately links to the independent Buttondown newsletter (`https://buttondown.com/Fibe`).
2. Self-host Fibe Community (`curl -fsSL https://fibe.gg/install.sh | sh`, bare `docker run`, or hosted Docker Compose) and connect the CLI (`brew install --cask fibegg/sdk/fibe`) or hosted `/mcp` endpoint
3. Contact `support@fibe.gg` for Fibe Enterprise licensing
**Current metrics:** *(TBD)*

### Fibe Agents on Mobile and Desktop

**Primary job.** Return to the right Agent, see what needs attention (via Home Screen widgets or opt-in mobile push notifications across signed-in workspaces, with per-Agent mutes and optional per-device signed reply previews), and act without reopening a laptop. A first-time user should be able to connect to an existing installation or install Fibe on a server, protect windows with optional biometric App Lock, search conversations and Files & Links locally, preview diffs or 3D `.glb` models, and manage account security, workspace policies, resource ceilings and expandable per-resource limits, OpenID Connect providers, Agent settings, and installation settings natively. A returning user should be able to resume the right conversation and understand whether a request was queued, completed, or needs input.

**Joining an installation.** On supporting Apple builds, **Use Invitation** accepts a private link or QR code. On HTTPS, a Community owner can create a single-use, 15-minute link for their own device. An Enterprise administrator can invite a new user to a separate account. Existing users can approve sign-in in their browser. Keep live links and QR codes out of demos.

**Voice in the app.** Use Agent, Team, Host, and Playground as they appear in the guide. Name the provider for provider sign-in and the installation for Fibe sign-in. Prefer “Answer”, “Track Progress”, and “Review Delivery” to internal terms. Use “Stop Response” for a single reply and “Stop Agent” for the runtime. Tell people which conversations will disconnect before they confirm.

**How to evaluate the flow.** In a walkthrough, check whether people can identify the destination, submit once, see the result, and recover after an interruption without losing their draft. These are evaluation criteria. No measurements have been collected. Keep the Early Access email invitation on the public site.

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|

## Demonstration sequence

Open checkout-qa in Playgrounds. Select web, follow its API dependency and inspect live logs. On a phone expand Service details. Drag the round Agent launcher to the other edge, open it and choose checkout-agent. For an operator, open Admin → Settings, search for SMTP and review the draft. The public demo uses sample values and simulates its check. It sends no email. Use the reviewed release captures for presentations.

## Changelog

- v14 (2027-01-01) — Refreshed both handbooks and Checkout screenshots. Added rollout verification, Task commit selection and Team automation access guidance. Updated the CLI, Go SDK and MCP references to `v0.4.16`. Recorded signed Beta builds separately from Production and mobile testing releases.
- v13 (2026-12-31) — Consolidated native apps into unified Fibe Agents (iOS TestFlight `1.0 (63)` internal + external `IN_BETA_TESTING` + App Store `1.0` listing copy synced, Android `1.0.8 (9)` Google Play open testing `beta` track, kit `0a2d095e`, guided Mac/Linux/Windows LAN & Cloudflare Tunnel setup; retired standalone Fibe Hosts), recorded shipped Enterprise `1.0.80` (build `81`, Beta + Production + `app.fibe.gg`), Community `1.0.65` (build `66`, Beta + Production + `:latest`), and Fibe SaaS `saas-b8bb913-kit0a2d095e` (`playgrounds.dev` / `console.playgrounds.dev` / `saas.fibe.live`), added Enterprise bundled private Gitea with linked-session web SSO, External proxy HTTPS origin certificates, three Enterprise license activations with self-service deactivation, GitHub App readiness, Host updater 1.1.0, refreshed Checkout screenshots & handbooks (22 pp. / 36 pp.), and 59 narrated guide videos.
- v12 (2026-12-26) — Distinguished Community owner sign-in from Enterprise invitations and browser approval. Refreshed the Checkout examples.
- v11 (2026-12-26) — Added per-Agent private networks and clarified anonymous public GitHub access. Updated Checkout examples with synthetic data from the 26 December build.
*Newest first. One line per revision: what changed and why.*

- v10 (2026-12-25) — Identified the releases that include automation, instruction versions and preview access. Updated TestFlight availability.
- v9 (2026-12-25) — Added review-stage Agent triggers, lifecycle settings and instruction versions in both editions. Distinguished Enterprise Task webhooks and Playground SSO.
- v8 (2026-12-24) — Updated Early Access funnel for personal Fibe Community beta environments (`saas.fibe.live`, separate Buttondown newsletter), added hosted stateless `/mcp`, per-key GitHub App repository grants, opt-in created-resource grants, verified email domain OIDC Team mappings & custom PNG icons, Enterprise logical workspace transfer CLI, `fibe-agent-go` default runtime, 58 narrated guide videos, UX simplification wave across web/Agent/Apple (Builds 40 & 26), and corrected Host concurrency `1–16`.
- v7 (2026-12-19) — Aligned native app Early Access across all six platforms (iPhone, iPad, Mac, Android, Windows, Linux), added optional per-device signed reply previews (never persisted on `push.fibe.gg`), workspace security policies, and expandable per-resource limits.
- v6 (2026-12-19) — Added OpenID Connect SSO (both editions + Enterprise Team claim mappings), opt-in mobile push notifications (`push.fibe.gg`), shared Team workspace Agent access (E1397), Kotlin Multiplatform Early Access platforms, native settings/search/App Lock/3D GLB exports, one-line installer, and updated handbook page counts.
- v5 (2026-12-18) — Show how to switch Agents from a Playground on desktop or mobile. Updated the demo, captures and handbooks.
- v4 (2026-12-17) — Added the Playground inspector and guided Settings walkthrough for the new web release.
- v3 (2026-12-13) — Separated the website goal from the mobile workflow, clarified Apple Watch availability, and qualified privacy, setup, and offline claims.
- v2 (2026-12-13) — Made Early Access email capture the primary website funnel (with internal demo-VM provisioning note), marked Apple Watch as coming soon, and noted not to directly name competitors on the public site yet.
- v1 (2026-12-13) — Initial context.
