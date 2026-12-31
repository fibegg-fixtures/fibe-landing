---
title: Getting started
description: Brief, complete paths to start working with self-hosted Fibe—using Docker Compose for Community and Enterprise, Fibe Agents, or the CLI.
slug: /getting-started
sidebar_position: 0
sidebar_label: Overview
image: /img/og/getting-started-index.png
keywords: [Fibe, getting started, Docker Compose, Fibe Agents, Community, Enterprise, CLI, MCP]
---

Start running Docker Compose Playgrounds and 24/7 AI coding Agents on your own server in minutes.

## Quick start (Docker)

On any Linux or macOS machine with Docker Compose, run one command. It creates a local Compose directory, starts Fibe, and prints your setup URL and one-time setup token:

```sh
# Fibe Community (free, single container with SQLite)
curl -fsSL https://fibe.gg/install.sh | sh

# Fibe Enterprise (PostgreSQL, Redis, bundled S3 storage, and private Gitea)
curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise
```

Prefer to run Docker directly without a script? See the one-command `docker run` and self-contained `compose.yaml` options in the [Community](/getting-started/docker-compose-community/) guide, add `--init-only` (`sh -s -- --init-only`), or review [install.sh](pathname:///install.sh) directly. See [Enterprise](/getting-started/docker-compose-enterprise/) for HTTPS proxies, external databases, and backups.

## Choose a path

| Path | Best for | Edition |
| --- | --- | --- |
| [**Docker Compose: Community**](/getting-started/docker-compose-community/) | Free, single-container self-hosted install on any Linux server using SQLite and built-in storage | Community |
| [**Docker Compose: Enterprise**](/getting-started/docker-compose-enterprise/) | Team-ready self-hosted install on PostgreSQL, Redis, S3-compatible storage (bundled SeaweedFS or AWS), and bundled private Gitea | Enterprise |
| [**Set up with Fibe Agents**](/getting-started/hosts-and-agents/) | Using your phone to install Fibe on a local computer, with or without a public domain | Community or Enterprise |
| [**First Playground & Agent**](/getting-started/first-playground-and-agent/) | Connecting a Host, launching a Compose app with two labels, and starting an AI coding Agent | Community & Enterprise |
| [**24/7 Cloud Agents**](/getting-started/cloud-agents/) | Launching always-on AI Agents on your own hardware with subscriptions or API keys, skills, and MCP tools | Community & Enterprise |
| [**CLI & AI assistants**](/getting-started/cli-and-ai-assistants/) | Driving an existing Fibe installation from a terminal, Go SDK, Claude, or Codex via CLI or MCP | Community & Enterprise |
| [**Cloud Marketplaces**](/getting-started/cloud-marketplaces/) | Upcoming one-click self-hosted VM images on AWS, DigitalOcean, and more (coming soon) | Community & Enterprise |

## Community vs. Enterprise at a glance

Both editions share the same core—Hosts, Repositories, Specs, Playgrounds, Agents, Fibe Templates, and the `fibe` CLI, Go SDK, and MCP server—and publish public multi-architecture (`linux/amd64`, `linux/arm64`) images on Docker Hub with no registry login required.

- **[Fibe Community](/community/)** is free and runs in a single container with SQLite and local blob storage (`/data`), built for solo builders and personal workspaces.
- **[Fibe Enterprise](/enterprise/)** scales on PostgreSQL, Redis, S3-compatible object storage, and bundled private Gitea, adding Teams, the Library, Bazaar, ENV packs, Agent Presets, scheduled and Git-triggered Tasks, the Secret Vault, webhooks, quotas, and Audit Logs. Enterprise images pull publicly without a license key; an administrator activates the license in **Admin → License** after setup (up to three installation activations per key, with self-service deactivation).

:::tip[Printable handbooks]

Prefer a complete offline walkthrough? Download the [Fibe Community handbook](pathname:///handbooks/fibe-community-handbook.pdf) (PDF, 22 pages) or the [Fibe Enterprise handbook](pathname:///handbooks/fibe-enterprise-handbook.pdf) (PDF, 36 pages).

:::

## Typical progression

1. **Install Fibe** — deploy with [Docker Compose (Community)](/getting-started/docker-compose-community/), [Docker Compose (Enterprise)](/getting-started/docker-compose-enterprise/), or [Set up with Fibe Agents](/getting-started/hosts-and-agents/).
2. **Connect a Host and launch a Playground** — attach the same server or a remote Linux Docker Host and turn a small Compose file into a live HTTPS app ([First Playground and Agent](/getting-started/first-playground-and-agent/)).
3. **Add an AI coding Agent** — configure Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, or Pi on a Host and steer it from the web or Fibe Agents.
4. **Automate** — install the `fibe` CLI and MCP server for scripts, CI pipelines, and local assistants ([CLI & AI assistants](/getting-started/cli-and-ai-assistants/)).
