---
title: API reference
description: Authentication, response conventions, asynchronous operations, and endpoint groups for a self-hosted Fibe installation.
slug: /api
sidebar_label: Overview
image: /img/og/api-intro.png
keywords: [Fibe API, self-hosted, REST API, bearer token, async operations]
---

# API reference

The interactive reference and downloads cover the **Production** builds of Community (67) and Enterprise (82). If you run a different build, open `/openapi.json` on your installation to check the available routes and fields.

Every Fibe installation serves its own HTTP API from the operator's host. There is no shared hosted API endpoint; send requests directly to the installation's own origin.

The API advertises the `self_hosted` profile, major version `1`. Routes outside `/api` serve the web application, health checks (`/up.json`), initial setup, and administration screens.

## Base URL

Append `/api` to the installation origin for API routes. For an installation at `https://fibe.example.net`, the API base URL is `https://fibe.example.net/api`.

## Authentication

Authenticate `/api/*` requests with a scoped bearer API key:

```http
Authorization: Bearer <FIBE_API_KEY>
Accept: application/json
Content-Type: application/json
```

Every request checks scopes, workspace ownership, and current account or Team authority. Switching workspaces in the web UI never widens an API key's permissions, and API-key callers cannot create or rotate keys via `/api/api_keys`. The same bearer key also authenticates the built-in stateless MCP endpoint at `POST <FIBE_PUBLIC_ORIGIN>/mcp` (see [MCP server](/sdk/mcp-server/)). Call `GET /api/me` to inspect the active API identity and granted scopes. Never place API keys in URLs, source control, or client-side JavaScript.

Browser routes (`/ui-api/*`, `/admin-api/*`) use session cookies, CSRF checks, and recent-authentication guards defined in their endpoint schemas; bearer API keys do not substitute for browser session routes.

## Responses, errors, and async operations

Consult each operation's OpenAPI schema for exact request and response bodies—different routes use resource-specific shapes rather than a single universal wrapper. Failures return structured error codes; branch on the HTTP status and error code rather than human-readable message text.

Long-running operations return durable operation or request identifiers with a status route to poll or follow. A network timeout does not mean the server did not execute the action—check the operation status before retrying. Pass an idempotency key only on endpoints that declare one, and reuse it only for the same logical request.

## Endpoint groups

| Group | Contents |
| --- | --- |
| [Platform](./platform.mdx) | Hosts, Repositories, Specs, Playgrounds, Tasks (Enterprise), ENV packs (Enterprise), Teams (Enterprise), launches, Compose validation, license status, and Enterprise license activation, refresh, and deactivation. |
| [Agents and knowledge](./agents-and-knowledge.mdx) | Agents, runtime controls, Mobile Push subscriptions and mutes, Agent Conversations, and Enterprise Agent Defaults, Library records, Memories, and Agent Presets. |
| [Integrations](./integrations.mdx) | Hosted `/mcp`, API Keys, Git connections, OpenID Connect & Google sign-in, Secret Vault (Enterprise), Job ENV (Enterprise), Webhooks (Enterprise), and Audit Logs (Enterprise). |

Use **Edition** to switch between **Community** (the default) and **Enterprise**. Expand a resource group, then an operation to see its parameters and responses. **Download OpenAPI** and **Download route manifest** cover the entire selected edition.

For public API calls, look for paths starting with `/api/`. The interactive pages also list browser and administration routes. For example, both editions offer `/api/agents/{id}/conversations`, while the Enterprise Library uses separate `/ui-api/` routes for synced Conversations.

| Edition | OpenAPI | Route manifest |
| --- | --- | --- |
| Community | [Community OpenAPI](https://fibe.gg/native/community/openapi.json) | [Community route manifest](https://fibe.gg/native/community/route-manifest.json) |
| Enterprise | [Enterprise OpenAPI](https://fibe.gg/native/openapi.json) | [Enterprise route manifest](https://fibe.gg/native/route-manifest.json) |

The server origin selector defaults to `https://fibe.example`. Replace it with the target installation's origin before running requests. For bearer endpoints, use **Authorize** with a disposable least-privilege API key. Confirm the selected origin before sending a write request.

Every running Fibe installation also serves its own live OpenAPI specification at `/openapi.json` and route manifest at `/route-manifest.json`—prefer those installation-local files when inspecting an installation running a different build.

## Beta API changes

The signed Beta releases are **Community build 68** and **Enterprise build 83** for Linux on AMD64 and ARM64. The downloads above remain on Production builds 67 and 82. Check your installation’s `/openapi.json` before using a Beta field.

- **Both editions.** Browser clients should follow the `status_url` returned by a Playground Git commit instead of constructing a URL under `/git/commit/`. Omit `disable_legacy_fallback` from Admin settings saves and connection tests.
- **Enterprise Tasks.** The browser’s Task trigger accepts `revisions`, a map from Repository IDs to full commit SHAs for one run. Omit a Repository to use the revision configured in the Spec.
- **Enterprise Team templates.** Pass `github_installation_id` to `POST /api/import_templates/{id}/launches` to choose a connected GitHub App installation. Omit it for automatic matching.

## CLI, SDK, and tool coverage

Run `fibe --help` or `fibe doctor`, or browse the [SDK tool catalog](/sdk/tools-catalog/), to inspect commands and MCP tools exposed by the installed CLI. For machine-readable contract metadata used by this guide, see the [source manifest](https://fibe.gg/content-sources.json).
