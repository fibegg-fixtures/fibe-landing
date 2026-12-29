---
name: fibe-agents-and-automation
description: Use to explain Fibe Agents (Community and Enterprise) and Enterprise Tasks, schedules, and Repository-triggered automation.
---

# Fibe Agents and automation

Use this guide when a workflow uses an AI coding Agent or runs finite automated work instead of a long-lived Playground.

## Agents (Community & Enterprise)

An Agent is an AI coding assistant running the open-source `ghcr.io/fibegg/fibe-agent-go` runtime on its own Host and driven through Bridge conversations (in the web app, **Fibe Agents** on mobile and desktop, the CLI, or local / hosted `/mcp`). Reasoning effort (`CLAUDE_EFFORT`) defaults to `auto` (leaving effort selection to the provider) across Claude Code, OpenAI Codex, Antigravity, OpenCode, and Pi, with per-conversation overrides in Chat. Agents run independently on a Host rather than inside a Playground side panel, can attach deliverable files and inline 3D `.glb` models directly to replies (`attach_file`), support opt-in mobile push alerts via `https://push.fibe.gg` across signed-in workspaces (opaque metadata by default, with per-Agent mutes and optional per-device signed reply previews never persisted by the relay) in both editions, and inspect or operate only the Fibe resources and GitHub repositories explicitly authorized on their attached Fibe API key (including opt-in created-resource grants and per-key GitHub App repository profiles).

Store LLM provider API keys and CLI OAuth credentials in Fibe's Agent credential settings — never inside Compose files, Repository source, or logs.

In Bridge, use **Agent actions → Edit → Instructions** to save a skill or system prompt and reuse it across Agents. Enter plain text placeholders such as `{{inputs.PROJECT}}`, then fill them and choose a version for each Agent. The next start installs the selected skills and appends one selected system prompt. New versions require an explicit selection on each Agent. Enterprise keeps Team instructions separate from personal ones. Anyone with access can read parameter values, so omit secrets.

Both editions support **Edit → Triggers** for signed HTTP requests and GitHub pushes, pull requests, comments and labels. Enterprise also accepts managed Gitea events. For comments, filter by sender and optional comment prefix. A branch filter is invalid for comment triggers. Choose a start-only action or a prompt. Restrict senders and treat payload text as untrusted. In **General**, wake and idle shutdown are separate per-Agent opt-ins. Wake can reverse a manual Stop. The editable 30-minute idle suggestion has no effect until enabled. A start-only rule grants explicit permission to start.

Enterprise adds:
- **Shared Team Agents**: all accepted members of a Team workspace share access to the Team's Hosts and Agents.
- **Agent Schedules** (`agent_pokes`): recurring 5-field cron or plain-language prompts delivered to an Agent Conversation or Inbox.
- **Agent Defaults**: personal and Team configuration overrides layered over installation defaults.
- **Agent Presets**: reusable Agent configurations stored in the Library.
- **Library records & Inbox notifications**: Artefacts, Mutters (short Agent status/proof/blocker notes), Feedbacks, synced Conversations, Memories, in-app Inbox notifications, and VAPID browser push.

## Tasks (Enterprise)

Use a Task for finite work such as CI test runs, database migrations, or backups. A Task runs a job-mode Spec (`x-fibe.gg.metadata.job_mode: true` with at least one `fibe.gg/job_watch: "true"` service and no exposed services). Every watched service must exit when its work completes so Fibe can record pass/fail status and tear down the run. Manual **Trigger now** runs in **Tasks** offer a **Target Host** selector whenever the workspace has multiple active Hosts, and Task startup defaults to a 3,600-second (1-hour) launch timeout (`FIBE_JOB_COMPOSE_UP_LAUNCH_TIMEOUT`).

Use a Playground for applications and dev servers that should remain running. See [mode-job-task](mode-job-task.md) for full Task rules.

Use **Task webhooks** to bind a signed request to a Host, a job Spec revision and a scoped API key. The request body cannot override the job environment. Agent wake also applies to Enterprise schedules and CI failure notifications.

## Private networks (both editions)

Use **Private network** on a trusted Host to connect an Agent through Tailscale, NetBird, ZeroTier or WireGuard. Limit the network routes to the services it needs. Save, restart a running Agent and check `fibe ag runtime-status <agent-name>`. For ZeroTier, authorize the device ID. For WireGuard, check the peer connection separately.

In `fibe_resource_mutate` for `agent`, omit `payload.vpn` to preserve the connection or set it to JSON `null` to disconnect. Use an authorized Vault Secret on Enterprise when possible. Fibe copies the value on save, so replace the connection after rotating it. Keep raw tokens and client configuration out of prompts.

## Scheduled and Repository-triggered Tasks (Enterprise)

Enterprise Tasks can start automatically from:

- **Schedules** (`schedule_config`): 5-field POSIX cron expressions, standard macros (`@daily`, `@hourly`), or plain-language schedules (`every day at 9am`, `every 5 minutes`, `every weekday at 17:30`), with UTC default or an explicit timezone.
- **Repository triggers** (`trigger_config`): GitHub or Gitea `push` events on a configured branch, or `pull_request` events (opened, synchronized, reopened) matching the pull request's head branch.

Stateless Tasks (`persist_volumes: false`) may run overlapping firings in parallel; stateful Tasks (`persist_volumes: true`) queue overlapping runs one at a time so shared volumes stay consistent.

Confirm the Repository connection, branch or schedule expression, target Host, and Spec before enabling automation. Automation executes with the owner's scoped credentials and records activity in Audit Logs.

## Related skills

- [fibe-product-map](fibe-product-map.md) for the core resource model.
- [mode-job-task](mode-job-task.md) for finite Task configuration.
- [mode-schedule-cron](mode-schedule-cron.md) for scheduled Tasks.
- [mode-trigger-vcs](mode-trigger-vcs.md) for Repository-triggered Tasks.
- [fibe-security-access-and-integrations](fibe-security-access-and-integrations.md) for credential handling.
