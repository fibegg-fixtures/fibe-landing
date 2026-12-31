---
title: Fibe Enterprise
description: Fibe Enterprise adds Teams, the Library, Bazaar, Tasks with schedules and triggers, ENV packs, Agent Presets, the Secret Vault, webhooks and Audit Logs to the shared Fibe core.
slug: /enterprise
sidebar_position: 0
sidebar_label: Enterprise overview
image: /img/og/enterprise.png
keywords: [Fibe Enterprise, Teams, Tasks, Library, Bazaar, ENV packs, Vault, webhooks, Audit Logs, PostgreSQL]
---

Fibe Enterprise is built for teams and organizations. It runs on PostgreSQL, Redis, S3-compatible storage (bundled SeaweedFS or external S3), and a bundled private Gitea service, and includes everything in [Fibe Community](/community/)—Hosts, Repositories, Specs, Playgrounds, Agents, Fibe Templates, and the SDK—plus shared Team workspaces, automation, and governance.

:::tip[Handbook]

Prefer a printable walkthrough? Download the [Fibe Enterprise handbook](pathname:///handbooks/fibe-enterprise-handbook.pdf) (PDF, 36 pages): set up a Team workspace, launch and reuse templates, automate with Tasks, run 24/7 cloud Agents across web, mobile, and desktop, and operate the installation.

:::

## What Enterprise adds

| Area | Result | Read |
| --- | --- | --- |
| Teams | Shared workspaces created by installation administrators, with roles, invitations, and shared Team access to all workspace Hosts, Specs, Playgrounds, Tasks, and Agents. | [Teams](/concepts/teams/) |
| Tasks | Finite jobs that run once, on a cron or plain-language schedule, or on a repository event, and record a watched exit result. | [Tasks](/concepts/tasks/) |
| Library | Versioned templates, files, conversations, raw provider traces, memories and work activity in one place. | [Library](/concepts/library/) |
| Bazaar | Published template versions others can discover and copy. | [Bazaar](/concepts/bazaar/) |
| ENV packs | Reusable environment values attached to Playgrounds and Tasks. | [ENV packs](/concepts/env-packs/) |
| Agent Presets & Defaults | Reusable Agent configurations with immutable revisions, plus workspace-level Agent defaults. | [Agent Presets](/concepts/agent-presets/), [Agent Defaults](/advanced/agent-defaults/) |
| Secret Vault and Job ENV | Credentials kept out of templates and injected at run time. | [Secrets](/advanced/secrets/) |
| Webhooks and Inbox | Outgoing events and in-app notification groups. | [Webhooks](/advanced/webhooks/), [Notifications](/advanced/notifications/) |
| Audit Logs | Recorded changes and their actors. | [Audit Logs](/advanced/audit-log/) |
| Managed Git (Gitea) | Private bundled Gitea on an internal Docker network (or external Gitea) with repository mirroring and optional linked-session web SSO (`FIBE_GITEA_WEB_ORIGIN` + **Allow Gitea web access**). | [Repositories](/concepts/repositories/#use-the-fibe-git-service), [Docker Compose (Enterprise)](/getting-started/docker-compose-enterprise/#bundled-private-gitea-and-web-sso) |
| Access & governance | Multiple OpenID Connect providers (with custom PNG icons), OIDC claim and verified email domain Team mappings, Google sign-in with Team domains, installation administrator promotion and demotion, resource quotas, Setup guide, Data Backup, and logical workspace transfer CLI. | [OpenID Connect & Google sign-in](/advanced/google-sign-in/), [Self-hosted operation](/concepts/self-hosted/#installation-administrators), [Limits](/advanced/limits/), [Data Backup](/advanced/backup/) |

<figure className="screenshot">
  <img src="/img/screens/enterprise/library.jpg" alt="Library overview with Templates, ENV packs, Artefacts, Mutters, Feedbacks, Messages, Memories, Activity, Raw Providers and Agent Presets" loading="lazy" />
  <figcaption>The Library collects templates, ENV packs, Agent output and Agent Presets for a Team.</figcaption>
</figure>

## Share a private preview

[Playground single sign-on](/concepts/playgrounds/#single-sign-on-in-enterprise) lets Team members and approved reviewers use a work account to open an internal preview. Preview access alone grants no workspace membership.

## Automate with Tasks

Use a [signed Task webhook](/concepts/tasks/#incoming-task-webhooks) to run a fixed job Spec on a selected Host. Both editions can [trigger an Agent directly](/concepts/agents/#trigger-an-agent) without running a Task.

1. Write a job-mode Spec: a finite command with `fibe.gg/job_watch: "true"` on at least one service and no exposed services. See [Job configuration](/operate/job-configuration/).
2. Choose how it starts: manually, on a cron or plain-language schedule, or on a repository event. Stateful Tasks queue overlapping runs one at a time. See [Execution modes](/authoring/execution-modes/).
3. Keep credentials in the [Secret Vault](/advanced/secrets/) and attach shared values with [ENV packs](/concepts/env-packs/).
4. Read the watched exit result, and send events to other systems with [webhooks](/advanced/webhooks/).

<figure className="screenshot">
  <img src="/img/screens/enterprise/schedule.jpg" alt="A pull request from fix/retry triggers checkout-web tests on dev-host, with checkout-agent assigned to failures" loading="lazy" />
  <figcaption>This Spec runs a Task for pull requests from fix/retry. If a test fails, checkout-agent receives the logs.</figcaption>
</figure>

Task acceptance, run state, watched exit status and cleanup are tracked separately, so a completed run can still record a failed check.

## Share templates

Publish template versions to the [Bazaar](/concepts/bazaar/) with the [publishing checklist](/reference/templates-publish-checklist/). Withdrawing a version does not recall copies that were already made. See [Publishing](/operate/publishing/).

## Bring the team

Anyone with access to the installation's address can connect Claude, Codex or another local AI assistant to Fibe. Administrators share this starter prompt with teammates, substituting the installation's URL:

```text
Hey, help me start working with https://fibe.example.com using fibe.gg/llms.txt
```

The assistant installs the newest `fibe` CLI, guides the browser sign-in flow and saves a local profile for later chats while asking approval before each step. Because the assistant reads documentation only from `fibe.gg`, the same setup works for installations on a private network reachable from the user's computer.

Standard browser sign-in covers the Personal workspace. To work in a Team workspace, teammates sign in with `fibe login --team` and choose the Team in the browser; the CLI saves each workspace under its own profile. See [Team sign-in](/sdk/authentication/#team-workspaces-enterprise).

## Activate the Enterprise license

An Enterprise installation can complete setup and open the administrator's Personal workspace before activation. Playguard, new Teams, and automatic updates require a verified license.

Each Enterprise license key supports up to **three installation activations** (`maxMachines: 3`). Each activated installation enforces its own Host and Team allowances independently, and a fourth activation is refused until an unused slot is released.

Sign in as an installation administrator and open **Admin → License** (`/admin/installation/license`, or **Installation Settings → License** in Fibe Agents). After recent authentication, paste the license key and select **Activate**. Fibe stores the key encrypted and uses the key's Keygen issuer (Keygen Cloud or Fibe's self-hosted Keygen CE at `https://license.fibe.gg`, selected automatically from the key format) to register and validate the installation. The License page tracks the request and shows the verified terms, active installation slots, Host and Team usage, overage deadlines, and any Playguard pause reason.

Fibe refreshes the license daily. **Refresh now** requests an immediate check. Automatic updates honor the verified license’s optional build ceiling. During a licensing outage, a cached verification remains in force until the earlier of the license expiry and seven days after the last signed validation. See [Team capacity](/concepts/teams/#enterprise-license-capacity) and [Playguard recovery](/operate/automatic-recovery/#enterprise-playguard-pauses).

### Release an installation slot

To move or retire an installation without contacting support:

1. Save the original license key first.
2. On the installation being retired, open **Admin → License**, select **Deactivate installation**, and confirm **Release slot** (requires recent authentication).
3. Wait until Fibe confirms the slot release before shutting down the server.

Deactivation removes only this installation's registration at the license issuer and clears the local key and grant. Playguard and new Team creation pause while running Playgrounds, existing data, and manual operations continue. Re-enter the saved key later to reactivate when a slot is available.

The [Enterprise Platform API](/api/platform/?edition=enterprise) lists the license operations. `GET /admin-api/v1/license` reads status. `POST /admin-api/v1/license/activate` accepts `{"license_key":"…"}`, `POST /admin-api/v1/license/refresh` requests revalidation, and `POST /admin-api/v1/license/deactivate` accepts `{"activation_revision": …}` to release this installation's slot. All three writes use an administrator browser session, CSRF, and recent authentication, and return HTTP `202` with status for polling. Status responses never include the key.

### Daily usage reports

Fibe sends its first aggregate usage report to the Fibe-managed PostHog project after successful activation and sends another every 24 hours, including during Playguard pauses. The report includes an opaque installation reporting ID, license ID, build number, current and peak Host and Team counts, verified limits, overage start times, Playguard status, and optional license machine-registration count snapshots (`registered_machines`, `max_machines`, `machines_observed_at`, monitoring only). Reports exclude the license key, installation fingerprint, names, email addresses, and Host addresses. PostHog discards client IP data.

On the License page, expand **Sync & license details** to find **Last usage report**. **Admin → Jobs** shows queued, retrying, and failed reports in `enterprise-usage`. A PostHog outage leaves license validation and Playguard operating under the current license while the worker retries delivery.

## Operate the installation

- **Deploy:** run Enterprise with [Docker Compose (Enterprise)](/getting-started/docker-compose-enterprise/) or over SSH via [Fibe Agents](/getting-started/hosts-and-agents/).
- **Hosts:** connect this server under **Hosts → New Host → This server**, enroll remote Linux servers through **Hosts → Autoconnect**, or register SSH Hosts manually. See [Hosts](/concepts/hosts/).
- **Automatic updates:** official installations enrolled with `--automatic-updates` run the Host updater (`1.1.0`+ adopts signed private services such as bundled Gitea and updates itself after an isolated check) and report update status in **Admin → Updates**.
- **Backups & transfers:** Enterprise installation data moves by manual PostgreSQL, object-storage, and bundled Gitea volume (`gitea-data`, `gitea-credential`) export rather than a single stopped-directory copy; move individual Personal or Team workspaces across Enterprise installations with `fibe-enterprise operator transfer`. See [Backup](/advanced/backup/) and [Self-hosted operation](/concepts/self-hosted/).
