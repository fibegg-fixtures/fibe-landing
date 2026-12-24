---
title: Advanced Settings
description: Profile settings for Community and Enterprise, including security, API keys, and Git connections.
slug: /advanced/overview
sidebar_position: 1
sidebar_label: Overview
image: /img/og/advanced-overview.png
keywords: [Advanced Settings, profile, account settings, configuration]
---

Select your name in the sidebar to open **Profile**. Choose a section from the list on the left. On narrow screens, open the menu labeled with the current section name to switch sections.

## Available on Community and Enterprise

| Section | What it covers |
| --- | --- |
| [Security & Sessions](/advanced/security/) | Password changes, OpenID Connect (and Enterprise Google) account linking, authenticator app (TOTP), security keys, workspace security policy, and active sessions. |
| [API Keys](/advanced/api-keys/) | Owner-scoped bearer credentials for scripts, the CLI, the SDK, hosted `/mcp`, and Agents (including per-record grants, opt-in created-resource grants, and per-key GitHub access). |
| [Git connections](/advanced/github-apps/) | GitHub App installations, connected GitHub accounts, personal access tokens, and (on Enterprise) the built-in Fibe Git service. |
| [Feature Preferences](/advanced/features/) | Per-browser interface effects toggle. |

## Additional sections on Enterprise

:::info[Enterprise]
These sections are available on Enterprise installations; Community installations show only the four tabs above.
:::

| Section | What it covers |
| --- | --- |
| [Limits & Quotas](/advanced/limits/) | Resource usage, owner limits, and per-parent caps. |
| [Secret Vault](/advanced/secrets/) | Store shared credentials. Manage Task-specific Job ENV entries from **Repositories**. |
| [Webhooks](/advanced/webhooks/) | Outbound HMAC-signed HTTP callbacks for workspace events. |
| [Agent Defaults](/advanced/agent-defaults/) | Personal global and per-provider defaults for Agents. |
| [Inbox Notifications](/advanced/notifications/) | Category switches and per-event toast notification toggles. |
| [Data Backup](/advanced/backup/) | Owner-scoped JSONL export and import of selected resources, Enterprise logical workspace transfer CLI (`operator transfer`), and installation backup guidance for both editions. |
| Setup guide | Step-by-step workspace checklist and entry point for the setup wizard (`/wizard`) covering Hosts, Repositories, Specs, Playgrounds, Tasks, and Agents. |

## Other settings areas

- **Installation settings** (**Admin → Settings**): installation-wide integrations, storage, networking, and runtime policy for administrators. See [Runtime configuration](/advanced/runtime-configuration/).
- **Audit Logs** (Enterprise): opened from the main navigation, not from Profile. See [Audit Logs](/advanced/audit-log/).
- **Team settings** (Enterprise): select the Team in the workspace switcher, then open the switcher again and choose **Team settings**. See [Teams](/concepts/teams/).
- **Browser push notifications** (Enterprise): configured directly on the main **Profile** page.
- **Mobile push notifications** (Community and Enterprise): enabled for the installation under **Admin → Settings → Platform services → Mobile notifications**, then turned on per device in **Fibe Agents → Settings** (with per-Agent mute switches and optional per-device signed reply previews).
