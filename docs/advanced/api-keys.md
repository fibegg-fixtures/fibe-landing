---
title: API Keys
description: Create owner-scoped bearer credentials with granular permissions for scripts, the CLI, and the Fibe SDK.
slug: /advanced/api-keys
sidebar_position: 6
image: /img/og/advanced-api-keys.png
keywords: [API keys, authentication, scopes, programmatic access, CLI, integration]
---

API keys authenticate HTTP requests from scripts, CI jobs, the `fibe` CLI, the Go SDK, and the hosted stateless `/mcp` endpoint. Treat each key like a password, issue a dedicated key per integration or Agent, and grant only the scopes, records, and GitHub permissions that workflow requires.

## Owner and authority

Every API key belongs to the workspace selected when it is created: Personal on Community and Enterprise, or a Team workspace on Enterprise. A key's scopes never bypass resource-owner checks, and switching workspaces in a client cannot widen the key's access. To prevent privilege escalation or unauthorized delegation, API-key callers cannot create or rotate keys via `/api/api_keys` (key creation and rotation require an interactive browser or app session). On Enterprise, Team keys also check active Team membership or service-principal authority.

## Available scopes

The exact scope required by each endpoint is declared in the installation's OpenAPI specification and can be viewed in the key creation form by turning on **Show scope names**.

### Community and Enterprise scopes

| Area | Scopes |
| --- | --- |
| Hosts and workloads | `hosts:read`, `hosts:write`, `hosts:delete`, `hosts:manage`; `playgrounds:read`, `playgrounds:write`, `playgrounds:delete`, `playgrounds:manage`; `launch:write` |
| Source and definitions | `repositories:read`, `repositories:write`, `repositories:delete`; `specs:read`, `specs:write`, `specs:delete`; `import_templates:read`; `git_credentials:read` |
| Agents and monitoring | `agents:read`, `agents:write`, `agents:delete`; `monitor:read` |
| Key management | `keys:manage` |

### Enterprise-only scopes

:::info[Enterprise]
These scopes are available on Enterprise installations; Community installations reject them when creating a key.
:::

| Area | Scopes |
| --- | --- |
| Templates | `import_templates:write` |
| Library, conversations, and presets | `artefacts:read`, `artefacts:write`, `artefacts:delete`; `mutters:read`, `mutters:write`; `feedbacks:read`, `feedbacks:write`, `feedbacks:delete`; `conversations:read`, `conversations:write`, `conversations:delete`, `conversations:manage`; `memories:read`, `memories:write`, `memories:delete`, `memories:manage`; `agent_presets:read`, `agent_presets:write` |
| Credentials and integrations | `webhooks:read`, `webhooks:write`, `webhooks:delete`; `secrets:read`, `secrets:write`, `secrets:delete`, `secrets:manage`; `job_env:read`, `job_env:write`, `job_env:delete`, `job_env:manage`; `env_packs:read`, `env_packs:write`, `env_packs:delete`, `env_packs:manage` |

`:manage` scopes expand to `read`, `write`, and `delete` for their resource family (`hosts:manage` and `playgrounds:manage` on both editions; `secrets:manage`, `job_env:manage`, `env_packs:manage`, `conversations:manage`, and `memories:manage` on Enterprise). The wildcard scope `*` is reserved for installation administrators.

## Team Agent access (Enterprise)

A Team API key can use itself as the runtime key. To assign a different key or direct an Agent using it, use a Team member’s key that covers every scope and resource granted to the runtime key. Where key management is permitted, a member’s unrestricted `keys:manage` grant can also authorize the action. If access is refused, choose a runtime key limited to the required work.

A Team runtime key allowed to read another Agent in the same Team can see its environment settings, MCP configuration and initialization script. Keep Agents that need separate access in separate Teams and on separate Hosts.

## Create and manage a key

1. Open **Profile → API Keys** and confirm the active workspace (Personal, or Team on Enterprise).
2. Select **Create API Key**, enter a **Label**, and choose an **Expiration**. Under **Scopes**, select the permissions the integration needs in the checkbox matrix (use **Select all** or **Clear** as needed). Turn on **Show scope names** to match them to the API documentation.
3. Expand **Granular permissions** to restrict access further:
   - **Per-record grants**: pin supported resource scopes (including Hosts, Repositories, Specs, Playgrounds, Agents, and Enterprise Templates via `import_templates`) to specific workspace records instead of all records.
   - **Opt-in created-resource grants**: for granularly restricted scopes, opt in per action (`"created:<permission>": []`) so the key automatically gains access to future resources it creates itself (tracked in `api_key_resource_creations`), without exposing pre-existing workspace resources. Inspect active created-resource grants any time from the key's detail view.
   - **GitHub access** (when **Available to Agents** or GitHub credentials are needed): choose one linked GitHub App installation, select either all repositories on that installation or up to 500 specific repositories, and pick a permission profile (**Reader**, **Developer**, **Reviewer**, or **Custom**). Personal keys stay within a single personal installation; Enterprise Team keys can target only Team-owned or verified creator-shared installations. Keys without GitHub access mint no GitHub tokens for Agents.
4. Select **Create API Key** and store the returned secret in a password manager or secret store. Regular key values are shown only once.
5. Open **More** on the key and choose **Rotate** to issue a replacement secret (invalidating the previous secret immediately), **Expire now** to disable a key without deleting its record, or **Delete** to remove it permanently. Update external integrations with the replacement token.

For keys marked **Available to Agents**, Agents using the key switch to its replacement automatically. In a Personal workspace, changing your password revokes that replacement. Expiring or deleting a key can interrupt dependent Agents. Ending browser sessions leaves API keys active.

Keys marked **Available to Agents** store an encrypted value that can be attached to an Agent runtime and revealed only after a recent-authentication check. Enable Agent access only on keys intended for Agents. When creating or editing an Agent, Bridge shows the selected key's live GitHub access summary (for example, `1 selected repository · contents read`).

On Enterprise, Personal accounts have a default quota of 20 undeleted API keys, including expired keys. Deleting a key frees a slot, and administrators can inspect or adjust owner quotas under [Limits & Quotas](/advanced/limits/). Community installations do not apply API key quotas.

<figure className="screenshot">
  <img src="/img/screens/community/api-key.jpg" alt="Checkout Agent key with only specs:read and playgrounds:read selected" loading="lazy" />
  <figcaption>This Agent can read Specs and Playgrounds in its workspace. Its key grants no write or delete scopes.</figcaption>
</figure>

## Use a key

Send the key in the HTTP `Authorization` header to either the REST API or the built-in stateless MCP endpoint (`POST <FIBE_PUBLIC_ORIGIN>/mcp`):

```http
Authorization: Bearer <FIBE_API_KEY>
```

For CLI profiles, hosted MCP client setup, and environment variables, see [SDK authentication](/sdk/authentication/) and [MCP server](/sdk/mcp-server/). Never place API keys in URLs, client-side browser code, logs, or source control.

## Related

- [Security & Sessions](/advanced/security/): recent authentication and session controls.
- [Secret Vault & Job ENV](/advanced/secrets/) (Enterprise): workload credentials, separate from Fibe API authentication.
- [API reference](/api/): endpoint contracts and authentication requirements.
