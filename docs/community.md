---
title: Fibe Community
description: Fibe Community is the free self-hosted edition for solo builders—run Docker Compose Playgrounds, Specs, Repositories, and AI coding Agents on your own servers.
slug: /community
sidebar_position: 0
sidebar_label: Community overview
image: /img/og/community.png
keywords: [Fibe Community, self-hosted, Docker Compose, Host, Spec, Playground, Agent, SQLite]
---

Fibe Community is the free self-hosted edition for solo builders. It ships as one container with built-in SQLite and local storage—zero external databases to manage. Everything in this guide also applies to Fibe Enterprise, which adds Teams, automation, and governance on top.

:::tip[Handbook]

Prefer a printable walkthrough? Download the [Fibe Community handbook](pathname:///handbooks/fibe-community-handbook.pdf) (PDF, 22 pages): connect a Host, launch a Compose app, write templates, deploy from GitHub, configure 24/7 cloud Agents, and use Fibe Agents on mobile and desktop.

:::

## The useful path

| Step | Result | Read |
| --- | --- | --- |
| 1. Install and finish **Setup** | The administrator account and operator access exist. | [Deploy Community (Docker Compose)](/getting-started/docker-compose-community/), [Self-hosted operation](/concepts/self-hosted/) |
| 2. Connect a Host | The local machine (via **Hosts → New Host → This server**) or a remote Linux Docker machine (via **Hosts → Autoconnect** or manual SSH) is ready for workloads. | [Hosts](/concepts/hosts/) |
| 3. Attach source | The GitHub App is set up and GitHub Repositories are available to Specs. | [GitHub App setup](/advanced/github-app-setup/), [Repositories](/concepts/repositories/) |
| 4. Describe the app | A Spec records a Compose definition and its launch inputs. | [Specs](/concepts/specs/) |
| 5. Launch | A long-running Playground serves the app at its own URLs. | [Playgrounds](/concepts/playgrounds/) |
| 6. Add an Agent | An AI coding assistant runs in its own container runtime on a Host, reached through **Bridge**. | [Agents](/concepts/agents/) |
| 7. Automate | The CLI, Go library, and both local and hosted stateless `/mcp` MCP servers drive the same workflows. | [SDK, CLI & MCP](/sdk/intro/) |

<figure className="screenshot">
  <img src="/img/screens/community/playgrounds-list.jpg" alt="Checkout QA and main running on dev-host alongside a stopped cart and other preview environments" loading="lazy" />
  <figcaption>Playgrounds in a Community installation: each one runs a Spec on a Host.</figcaption>
</figure>

## Write Fibe Templates

A Fibe Template is a Compose file with Fibe service labels and launch variables. Start from the smallest working Compose example, then add routing labels, inline `$$var__NAME` values and whole-field `path` bindings.

- [Compose to Fibe](/authoring/compose-to-fibe/): convert an existing `docker-compose.yml`.
- [Service labels](/authoring/service-labels/) and [Variables](/authoring/variables/): the syntax.
- [Recipes](/authoring/recipes/) and [Playbooks](/authoring/playbooks/): copyable shapes for common apps.

<figure className="screenshot">
  <img src="/img/screens/community/launch.jpg" alt="Launch checkout-qa from checkout-web and checkout-api on dev-host" loading="lazy" />
  <figcaption>Launch → Docker Compose: choose a Host and supply a Compose file.</figcaption>
</figure>

## Automate a review

[Connect Git events or a signed webhook](/concepts/agents/#trigger-an-agent) to a personal Agent. Reuse a [versioned skill or system prompt](/concepts/agents/#reuse-versioned-skills-and-system-prompts) for the review. Enable [wake and idle shutdown](/concepts/agents/#wake-and-idle-shutdown) independently if the Agent should run only when needed.

## Connect an AI assistant

Claude, Codex or another local AI assistant can configure the `fibe` CLI against a Community installation automatically. Start a new chat with this prompt, replacing the example address with the installation's URL:

```text
Hey, help me start working with https://fibe.example.com using fibe.gg/llms.txt
```

The assistant installs the newest `fibe` CLI, opens the browser sign-in flow for approval and saves a local profile for later chats. Because the assistant reads documentation only from `fibe.gg`, the same setup works when the installation runs on a private network reachable from that computer.

## Operate the installation

- [Settings](/advanced/overview/): **Security & Sessions** (including passkeys and optional [OpenID Connect](/advanced/google-sign-in/) sign-in for one provider with a custom PNG icon), **API Keys** (with per-record grants, opt-in created-resource grants, and per-key GitHub access), **Git connections**, **Feature Preferences**, and opt-in [mobile push notifications](/advanced/notifications/#mobile-push-notifications-community-and-enterprise) for Fibe Agents.
- **Automatic updates:** official installations enrolled with `--automatic-updates` run the Host updater (`1.1.0`+ verifies signed installer kits and updates itself after an isolated check) and report update status in **Admin → Updates**.
- [Backup](/advanced/backup/): back up the complete stopped `/data` directory or Docker volume before manual upgrades.
- [Automatic recovery](/operate/automatic-recovery/) and [Common problems](/operate/common-problems/).

## Need Teams or Tasks?

Teams, the Library, Bazaar, ENV packs, Agent Presets, Agent Defaults, Tasks with schedules and triggers, the Secret Vault, webhooks and Audit Logs are part of [Fibe Enterprise](/enterprise/).
