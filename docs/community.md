---
title: Fibe Community
description: Fibe Community is the free self-hosted edition for solo builders—run Docker Compose Playgrounds, Specs, Repositories, and AI coding Agents on your own servers.
slug: /community
sidebar_position: 0
sidebar_label: Community overview
image: /img/og/community.png
keywords: [Fibe Community, self-hosted, Docker Compose, Host, Spec, Playground, Agent, SQLite]
---

import EditionVideo from '@site/src/components/EditionVideo';

Fibe Community is the free self-hosted edition for solo builders. It ships as one container with built-in SQLite and local storage—zero external databases to manage. Everything in this guide also applies to Fibe Enterprise, which adds Teams, automation, and governance on top.

<EditionVideo
  src="/video/community-overview.mp4"
  poster="/video/community-overview.jpg"
  title="Fibe Community 24-second overview"
  duration="0:24"
  caption="24-second walkthrough of Fibe Community using the Checkout sample project: Playgrounds, live logs, settings search, guided email setup, and settings draft review."
/>

:::tip[Handbook]

Prefer a printable walkthrough? Download the [Fibe Community handbook](pathname:///handbooks/fibe-community-handbook.pdf) (PDF, 22 pages): connect a Host, launch a Compose app, write templates, deploy from GitHub, configure 24/7 cloud Agents, and use Fibe Agents on iPhone, iPad, and Mac.

:::

## The useful path

| Step | Result | Read |
| --- | --- | --- |
| 1. Install and finish **Setup** | The administrator account and operator access exist. | [Deploy Community (Docker Compose)](/getting-started/docker-compose-community/), [Self-hosted operation](/concepts/self-hosted/) |
| 2. Connect a Host | This server (via the **This server** switch) or a remote Linux Docker machine (via **Hosts → Automatic connection** or manual SSH) is ready for workloads. | [Hosts](/concepts/hosts/) |
| 3. Attach source | The GitHub App is set up and GitHub Repositories are available to Specs. | [GitHub App setup](/advanced/github-app-setup/), [Repositories](/concepts/repositories/) |
| 4. Describe the app | A Spec records a Compose definition and its launch inputs. | [Specs](/concepts/specs/) |
| 5. Launch | A long-running Playground serves the app at its own URLs. | [Playgrounds](/concepts/playgrounds/) |
| 6. Add an Agent | An AI coding assistant runs in its own container runtime on a Host, reached through **Bridge**. | [Agents](/concepts/agents/) |
| 7. Automate | The CLI, Go library and MCP server drive the same workflows. | [SDK, CLI & MCP](/sdk/intro/) |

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

## Connect an AI assistant

Claude, Codex or another local AI assistant can configure the `fibe` CLI against a Community installation automatically. Start a new chat with this prompt, replacing the example address with the installation's URL:

```text
Hey, help me start working with https://fibe.example.com using fibe.gg/llms.txt
```

The assistant installs the newest `fibe` CLI, opens the browser sign-in flow for approval and saves a local profile for later chats. Because the assistant reads documentation only from `fibe.gg`, the same setup works when the installation runs on a private network reachable from that computer.

## Operate the installation

- [Settings](/advanced/overview/): **Security & Sessions** (including passkeys and optional [OpenID Connect](/advanced/google-sign-in/) sign-in for one provider), **API Keys**, **Git connections**, **Feature Preferences**, and opt-in [mobile push notifications](/advanced/notifications/#mobile-push-notifications-community-and-enterprise) for Fibe Agents.
- **Automatic updates:** official installations enrolled with `--automatic-updates` run the Host updater and report update status in **Admin → Updates**.
- [Backup](/advanced/backup/): back up the complete stopped `/data` directory or Docker volume before manual upgrades.
- [Automatic recovery](/operate/automatic-recovery/) and [Common problems](/operate/common-problems/).

## Need Teams or Tasks?

Teams, the Library, Bazaar, ENV packs, Agent Presets, Agent Defaults, Tasks with schedules and triggers, the Secret Vault, webhooks and Audit Logs are part of [Fibe Enterprise](/enterprise/).
