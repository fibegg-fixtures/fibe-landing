---
title: Self-hosted operation
description: Install, update, back up, and manage resource quotas for a self-hosted Fibe installation.
slug: /concepts/self-hosted
sidebar_position: 6
image: /img/og/concepts-self-hosted.png
keywords: [self-hosted, installation, operations, automatic updates, Host updater, quota, backup, update]
---

Fibe is a self-hosted application. Operators run the Fibe control plane and the Docker [Hosts](/concepts/hosts/) where workloads execute, managing capacity, backups, and upgrades directly.

## What operators run

- **The Fibe application and data store:**
  - **Community** runs as one container backed by a persistent `/data` directory or Docker volume holding the SQLite database, keys, and built-in local blob storage (`/data/files/blobs`).
  - **Enterprise** runs separate `api` and `worker` roles backed by PostgreSQL, Redis, S3-compatible object storage (bundled SeaweedFS or external S3), and a bundled private Gitea service on an internal Docker network (`gitea-data` and read-only `gitea-credential` volumes, or an external Gitea server when configured). Enterprise product data moves between installations via manual export.
- **Registered Hosts:** one or more Linux Docker machines connected over SSH — or the Fibe server itself, attached by an installation administrator through the **This server** switch on **Hosts → New Host** (see [Hosts](/concepts/hosts/)). Operators manage each Host's Docker Engine, disk storage, network access, DNS, and TLS routing.
- **External integrations (optional):** container registries, GitHub App or managed Gitea, email, or external object storage.

Follow the [Getting started](/getting-started/) deployment guides ([Docker Compose for Community](/getting-started/docker-compose-community/), [Docker Compose for Enterprise](/getting-started/docker-compose-enterprise/), or [Fibe Agents](/getting-started/hosts-and-agents/)) for installation and upgrade commands. Before upgrading across schema migrations on Community, stop Fibe and back up the complete `/data` directory or volume; an older image cannot reverse a newer database schema. Workload volumes on Hosts and external services require their own backups.

## Automatic updates

Official Docker Compose installations can receive signed releases automatically by passing `--release stable --automatic-updates` to the installer (or enrolling the Host updater alongside the Compose project).

- The Host updater runs in a separate `fibe-updater-<project>` Compose project so Fibe application containers never receive access to the Docker socket.
- By default, the updater checks for a newer signed release roughly every six hours.
- Manage update behavior in **Admin → Updates** (`/admin/installation/updates`):
  - Toggle **Install official releases automatically** on or off.
  - Toggle **Beta releases** to follow the `-beta` release channel when testing pre-production builds.
  - Click **Check for updates** to request a check within about five minutes.

Automatic updates apply forward migrations and do not create automatic backups. Rerunning the installer without specifying a different release keeps the release the updater last accepted.

Starting with Host updater `1.1.0`, the updater verifies the signed installer kit named in each Docker Hub release and can both adopt new signed private services (such as Enterprise's bundled private Gitea, starting new private dependencies before draining workers and preserving any existing saved provider settings) and update the updater runtime itself after an isolated startup check while preserving enrollment, mounts, trust, and update preferences. To upgrade an older enrolled updater manually without rerunning the application installer, run `fibe-host-updater upgrade-updater --state-dir <state-dir>` from a verified current kit; Enterprise installations with an active, verified **This server** Host and automatic updates enabled can also bootstrap an older `1.0.7` updater automatically.

## Resource quotas

:::info[Enterprise]
Resource quotas are Enterprise-only; Community installations do not enforce owner resource quotas.
:::

Enterprise enforces owner-scoped quotas across Hosts, Repositories, Specs, Playgrounds, Agents, Agent Presets, Agent schedules, Library artefacts, Templates and versions, ENV packs, Secret Vault entries, Job ENV entries, Webhooks, and API keys.

- Personal and Team workspaces maintain independent quota allowances; Team resources count toward the Team rather than its creator's Personal quota.
- Lowering a limit never deletes existing resources, but blocks creating new ones above the new cap.
- Users can review their current usage under **Profile → Limits & Quotas**.
- Installation administrators adjust per-account quota overrides under **Admin → Users** (`/admin/players`). See [Limits & Quotas](/advanced/limits/).

## Installation administrators

:::info[Enterprise]
Multi-user account administration and administrator role promotion or demotion are Enterprise-only; Community runs a single owner account.
:::

Installation administrators manage user accounts under **Admin → Users** (`/admin/players`).

- **Promote or demote administrators:** open an account and change **Access → Installation role** between **User** and **Super admin** (API: `PATCH /admin-api/v1/accounts/{id}/access` with `is_admin`, requiring recent authentication).
- **Last-admin and disabled guards:** at least one active installation administrator must remain, and disabled accounts must be enabled before granting administrator access.
- **Peer administrator protection:** active peer administrators cannot be disabled, impersonated, or have their password, Teams access, quotas, or rate limits changed until demoted to **User** in **Access** first.
- **Session and audit effects:** promoting or demoting an administrator ends active impersonation sessions involving that account and records the change in [Audit Logs](/advanced/audit-log/).

## Teams

:::info[Enterprise]
Teams are Enterprise-only; Community installations provide a Personal workspace only.
:::

Teams provide shared, owner-scoped workspaces with separate membership, Git connections, service accounts, and quotas. Installation administrators create new Teams, and Team admins manage membership and Team settings. See [Teams](/concepts/teams/).

## Related

- [Hosts](/concepts/hosts/): connect remote Docker machines or enable **This server** self-hosting.
- [Teams](/concepts/teams/) (Enterprise): Team ownership, creation, and membership.
- [Limits & Quotas](/advanced/limits/) (Enterprise): inspect quota usage and administrator controls.
- [Data Backup](/advanced/backup/): backups and product-data export/import.
- [Runtime configuration](/advanced/runtime-configuration/): operator-managed installation settings.
