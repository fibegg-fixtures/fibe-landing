---
name: fibe-feature-surface
description: Use to orient users around Fibe's self-hosted Community and Enterprise features and choose the right resource for a workflow.
---

# Fibe feature surface

Use this guide to map a workflow to the right Fibe resource and check whether it belongs to Community (available in both editions) or Enterprise. Fibe is self-hosted: the operator runs the application, Hosts, and data on their own infrastructure.

## Hosts and runtime

A Host is a Docker-capable machine where Fibe runs Playgrounds, Agents, and Tasks. Both editions support connecting remote SSH Hosts (manually or through guided Autoconnect), running workloads on "This server" (the installation server itself), choosing **Automatic** (ACME), **Provided** (uploaded PEM), or **External proxy** (supplied origin certificate skipping ACME) HTTPS certificate modes, and keeping installations current with Automatic updates (Host updater `1.1.0`+ verifies signed installer kits to adopt new signed private services and update itself).

Community uses SQLite and built-in local storage in a single application image. Enterprise uses PostgreSQL, Redis, S3-compatible object storage (bundled SeaweedFS or external S3), and a bundled private Gitea service on an internal Docker network (or external Gitea) with separate API and worker roles. Enterprise licenses allow up to three installation activations per key and support self-service deactivation in **Admin → License**.

## Repositories and Specs

Repositories connect Git source to Fibe (GitHub in both editions via GitHub App readiness with no shared installation-wide PAT, plus anonymous public reads in Personal workspaces; bundled private Gitea with optional linked-session web SSO via `FIBE_GITEA_WEB_ORIGIN` + `gitea.web_enabled` and repository mirroring in Enterprise). A Spec holds the Compose definition, template variables, mounted files, registry credentials, and launch settings. Use a Repository for source access and syncing; use a Spec for the environment definition.

## Playgrounds and Tasks

- **Playground** (Community & Enterprise): use for long-running web apps, dev environments, and services that stay up.
- **Task** (Enterprise): use for finite work that exits when complete, such as test suites, migrations, or scheduled maintenance.

Compose services communicate over the Compose network using service names. User-facing HTTP routes are declared with `fibe.gg/*` labels. The [Compose schema](https://fibe.gg/reference/json-schema/) and [label reference](reference-fibe-labels.md) define every accepted field.

## Agents, Teams, and Library

- **Agents** (Community & Enterprise): AI coding assistants that run on their own Host runtime with optional per-Agent VPN access and interact through Bridge conversations and Fibe Agents across mobile and desktop (with opt-in mobile push notifications via `push.fibe.gg`, per-Agent mutes, deliverable file attachments, and inline 3D `.glb` previews). Agents run independently of Playgrounds rather than inside a Playground side panel.
- **Teams** (Enterprise): shared workspaces with role-based membership, domain invitations, and optional OpenID Connect claim or verified email domain (`@example.com`) Team enrollment. Accepted members share access to the Team's Hosts and Agents.
- **Library** (Enterprise): reusable workspace resources including Import Templates (and Bazaar publishing), Agent Presets, ENV packs (plain non-secret maps attachable to Playgrounds or job-mode Specs), Artefacts, Mutters, Feedbacks, Conversations, and Memories.
- **Agent Defaults** (Enterprise): personal and Team Agent configuration overrides layered over installation defaults.

## Security, automation, and audit

- **API keys, hosted `/mcp`, passkeys, and SSO** (Community & Enterprise): scoped API keys (with per-record grants, opt-in created-resource grants, per-key GitHub App repository access, and hosted stateless `POST /mcp`), session management, IP-based login throttling, passkeys, optional TOTP two-factor authentication, and OpenID Connect sign-in (`1` provider in Community; multiple OIDC providers with custom PNG icons, claim and verified email domain Team mappings, and Google sign-in in Enterprise).
- **Secret Vault and Job ENV** (Enterprise): encrypted owner-bound credentials and Task environment variables.
- **Webhooks, Notifications, Quotas, and Audit Logs** (Enterprise): outbound event delivery, event notifications, resource quotas, and read-only Audit Logs.

## Where to start

- Bring up a workload: start with a Host, a Repository or Compose file, and a Spec.
- Keep an app reachable over HTTPS: deploy a Playground with `fibe.gg/port`.
- Run finite or automated work (Enterprise): configure a job-mode Spec and run a Task manually, on a schedule, or from a Repository push/PR trigger.
- Share resources across collaborators (Enterprise): place resources under a Team.
- Review configuration history (Enterprise): inspect Audit Logs.

## Related skills

- [fibe-product-map](fibe-product-map.md) for the core resource model.
- [fibe-resource-lifecycles](fibe-resource-lifecycles.md) for lifecycle concepts.
- [fibe-security-access-and-integrations](fibe-security-access-and-integrations.md) for ownership, Vault Secrets, and ENV packs.
