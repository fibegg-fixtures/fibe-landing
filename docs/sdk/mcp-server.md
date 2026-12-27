---
title: MCP server
description: Connect to a Fibe installation's hosted stateless /mcp endpoint or run the local fibe MCP server over stdio or HTTP, install it into an AI client, and configure tool tiers and authentication.
slug: /sdk/mcp-server
sidebar_position: 6
sidebar_label: MCP server
image: /img/og/sdk-mcp-server.png
keywords: [MCP, Model Context Protocol, hosted MCP, Claude Code, Cursor, AI agent, fibe mcp serve, Antigravity, Codex]
---

You can connect AI clients to Fibe over the Model Context Protocol (MCP) in two ways:

1. **Hosted stateless `/mcp` endpoint (no local CLI install required):** every Fibe Community and Enterprise installation exposes `POST <FIBE_PUBLIC_ORIGIN>/mcp` over Streamable HTTP using the checksum-pinned `fibe` binary bundled in the application image.
2. **Local `fibe mcp serve`:** run the `fibe` binary locally over stdio, SSE, or Streamable HTTP when you need local workspace linking (`fibe_local_*`), interactive profile switching, or multi-installation workflows.

In both modes, the active tool list reflects the installation's edition, and the caller's Fibe API key scopes and granular permissions control which operations succeed.

## Hosted `/mcp` endpoint (Community & Enterprise)

Every Fibe installation serves MCP requests directly at `<FIBE_PUBLIC_ORIGIN>/mcp` without installing `fibe` on the client machine:

- **Method & headers:** send a single JSON-RPC request via `POST <FIBE_PUBLIC_ORIGIN>/mcp` with `Authorization: Bearer <FIBE_API_KEY>`, `Content-Type: application/json`, and `Accept: application/json, text/event-stream`.
- **Stateless transport:** each `POST /mcp` executes one stateless Streamable HTTP request (no persistent server-side MCP session ID, no `GET /mcp` SSE stream, and no `DELETE /mcp`).
- **Tool discovery and access** — The installation filters tools by edition. A tool can appear in `tools/list` even when the transport blocks the call. For example, hosted `/mcp` rejects `fibe_auth_list` because it requires access to local profiles. Use local stdio to manage profiles. To change workspaces on the hosted endpoint, connect with the appropriate API key.
- **Limits & safeguards:** request bodies are capped at **4 MiB**, each request times out after **120 seconds**, and saturated workers return `429 Too Many Requests` with a `Retry-After` header. Each replica runs up to eight hosted MCP requests at a time, with up to two per owner. When either limit is reached, wait for the interval in the `Retry-After` header before retrying. Cross-origin browser requests must match `FIBE_PUBLIC_ORIGIN`, and domain/key override headers (`X-Fibe-Domain`, `X-Fibe-API-Key`) are rejected.
- **Reverse proxies:** disable response buffering for `/mcp` (for example `proxy_buffering off;` in Nginx or `flush_interval -1` in Caddy) and forward the `Authorization` and `Accept` headers untouched so streaming MCP responses work cleanly.

Point any Streamable HTTP MCP client at `https://<your-fibe-domain>/mcp` with `Authorization: Bearer <FIBE_API_KEY>`, or generate client config with:

```sh
fibe mcp install --client antigravity --transport streamable-http --url "https://<your-fibe-domain>/mcp"
```

## Run the local server

```sh
# Stdio (default) — for local single-tenant clients like Claude Code.
fibe mcp serve

# SSE — Server-Sent Events over HTTP. Supports multiple callers.
fibe mcp serve --http "$MCP_LISTEN_ADDR" --require-auth

# Streamable HTTP — JSON-RPC over HTTP. Supports multiple callers.
fibe mcp serve --http "$MCP_LISTEN_ADDR" --streamable --require-auth
```

By default, the server inherits the active CLI profile. For HTTP transports, set `MCP_LISTEN_ADDR` to the desired bind address (for example `127.0.0.1:8080`). Non-loopback listeners require `--require-auth` (or `FIBE_MCP_REQUIRE_AUTH=1`).

Tool errors reflect the API response from the configured Fibe installation, including the error code so the client can decide whether to retry or adjust inputs.

## Install into a client

`fibe mcp install` writes the client configuration snippet for common MCP hosts:

```sh
fibe mcp install --client claude-code
fibe mcp install --client claude-desktop
fibe mcp install --client cursor
fibe mcp install --client vscode
fibe mcp install --client antigravity
fibe mcp install --client codex
```

`fibe mcp config --client <name>` prints the snippet without modifying files, which is useful when configuring another MCP client by hand.

For stdio clients, `fibe mcp install` records the edition mode in the generated configuration. Pass `--edition full` to disable edition filtering for that client:

```sh
fibe mcp install --client codex --profile default --edition full
```

For URL-backed clients, configure `--edition` when starting the HTTP MCP server and point the client at `MCP_URL`:

```sh
fibe mcp install --client antigravity --transport streamable-http --url "$MCP_URL"
```

### Manual configuration (Claude Code example)

```jsonc
{
  "mcpServers": {
    "fibe": {
      "command": "fibe",
      "args": ["mcp", "serve", "--profile", "default"]
    }
  }
}
```

`--profile` pins the server to a specific saved profile. Avoid placing `FIBE_API_KEY` in the client's `env` on a machine where `fibe login` has already configured a profile: saved profiles take precedence and environment variables are ignored. `FIBE_API_KEY` and `FIBE_DOMAIN` apply only when no profile exists, such as in CI or containers.

Restart the client after updating its configuration; Fibe tools appear as `fibe_*`.

## Tool surface filters

Filter exposed tool tiers with `--tools` or `FIBE_MCP_TOOLS`:

```sh
FIBE_MCP_TOOLS=core fibe mcp serve         # meta, base, greenfield, and brownfield
FIBE_MCP_TOOLS=full fibe mcp serve         # all tiers (default)
FIBE_MCP_TOOLS=meta,base fibe mcp serve    # specific tiers
```

Named tiers are `meta`, `base`, `greenfield`, `brownfield`, `overseer`, `local`, and `other`, plus the shortcuts `core` and `full`. Unknown tier names cause startup to fail. Most assistants work cleanly with `core` for day-to-day deployments and `full` when deeper tools are needed.

## Runtime edition discovery

By default (`--edition auto`), the MCP server reads the target installation's public `/route-manifest.json` on both stdio and HTTP transports. On Community installations, it omits tools and operations whose routes are absent from the manifest (along with Task triggering, which requires Enterprise job-mode Specs). Operations whose route availability cannot be determined statically remain exposed.

Enterprise installations — and servers whose manifest cannot be read — expose all configured tiers. Set `--edition full` or `FIBE_MCP_EDITION=full` to keep the full configured tier set on Community as well:

```sh
fibe mcp serve --profile default --tools core --edition full
```

Edition discovery tracks profile or domain switches. If Community discovery completes after an initial fallback, the server emits a tool-list change notification to connected clients.

## What the tools cover

For a newly started Agent, call `fibe_agents_wait` with `id_or_name` and `target: "reachable"`. After sending a message, use `target: "idle"` to wait for the turn and queue to finish. Pass `conversation_id` for a particular conversation. Read the resulting messages to check the answer.

On tools that support them, use `only` to select fields within each result item or `output_path` to select part of the JSON result. For example, `$.data[0].id` returns the first ID. These filters leave the caller’s permissions unchanged.

If your client cannot find a tool, call `fibe_tools_catalog` with `include_schema: true`. For example, on Enterprise, `fibe_templates_change` stays hidden from `tools/list` even with `--tools full`. To use it, call `fibe_call` with `tool` set to `fibe_templates_change` and the template change parameters in `args`.

Every public tool has a detailed page in the [Tools catalog](/sdk/tools-catalog/). At a high level:

| Family | Examples |
| --- | --- |
| **Auth & Meta** | `fibe_auth_set`, `fibe_doctor`, `fibe_status`, `fibe_schema`, `fibe_help`, `fibe_tools_catalog`, `fibe_call`, `fibe_run` |
| **Resource CRUD** | `fibe_resource_list`, `fibe_resource_get`, `fibe_resource_mutate`, `fibe_resource_delete`, `fibe_resource_watch` |
| **Playgrounds** | `fibe_playgrounds_wait`, `fibe_playgrounds_logs`, `fibe_logs_follow`, `fibe_playgrounds_action`, `fibe_playgrounds_debug` (read-only diagnostics), `fibe_playgrounds_switch_template` (Enterprise) |
| **Agents** | `fibe_agents_duplicate`, `fibe_agents_runtime_status`, `fibe_agents_send_message`, `fibe_agents_start_chat`, `fibe_agents_wait` |
| **Launch & Greenfield** | `fibe_launch`, `fibe_greenfield_create`, `fibe_github_repos_create`, `fibe_templates_search` (Enterprise), `fibe_templates_change` (Enterprise), `fibe_gitea_repos_create` (Enterprise) |
| **Monitoring & Library** | `fibe_monitor_list`, `fibe_monitor_follow`, `fibe_artefact_upload` (Enterprise Library Artefacts), `fibe_mutter` (Enterprise), `fibe_mutters_get` (Enterprise), `fibe_feedbacks_*` (Enterprise) |
| **Local dev** | `fibe_local_playgrounds_info`, `fibe_local_playgrounds_link` |
| **Pipelines** | `fibe_pipeline`, `fibe_pipeline_result` |
| **Repositories** | `fibe_find_github_repos`, `fibe_get_github_token`, `fibe_repo_status_check` |

Tools that act on a Host require that Host to be online and reachable. Inspect the returned error and current Host state before retrying failed operations.

## Agent provider usage

On SDK builds with [provider usage support](/concepts/agents/#provider-usage-and-api-token-balance), call `fibe_agents_runtime_status` with `id_or_name` set to the Agent's ID or name. Read `provider_usage` in the returned JSON for remaining percentages and reset times, remaining prepaid balance and currency, or raw API key session usage and provider health. `observed_at` records when the Agent saw the reading.

## Multi-tenant authentication

When hosting the MCP server as a shared HTTP service, isolate credentials per caller and never share a broad Personal API key across independent users.

Credential resolution order:

1. **`fibe_auth_set` tool**: pins credentials for the current MCP session at run time (useful when keys come from a vault).
2. **Per-request HTTP header** (`Authorization: Bearer <fibe-api-key>` or `X-Fibe-API-Key`): supplies a caller's key on each HTTP request. This works on any `--http` server (with or without `--require-auth`).
3. **Default CLI profile fallback**: suitable only for single-tenant local setups.

To prevent any request from falling back to the host's default CLI profile — and to allow binding to non-loopback addresses — enable `--require-auth` or `FIBE_MCP_REQUIRE_AUTH=1`:

```sh
FIBE_MCP_REQUIRE_AUTH=1 fibe mcp serve --http "$MCP_LISTEN_ADDR"
```

With `--require-auth` enabled, calls without a Bearer/`X-Fibe-API-Key` header or prior `fibe_auth_set` are rejected.

## Confirmation gate (`--yolo`)

By default, destructive tools (delete, rollout, switch-template apply) require `confirm: true`. Calls without it fail with `CONFIRM_REQUIRED` so the assistant must explicitly confirm. For trusted automation, disable the gate with:

```sh
FIBE_MCP_YOLO=1 fibe mcp serve   # or pass --yolo
```

Use `--yolo` sparingly, and avoid enabling it on shared multi-tenant servers.

## Progress notifications

Long-running tools (`fibe_logs_follow`, `fibe_monitor_follow`, `fibe_playgrounds_wait`, `fibe_resource_watch`) stream MCP progress notifications while running. Clients that support MCP progress display live status updates instead of a silent wait. (`fibe_pipeline` returns a single result once the full plan completes.)

## Pipelines

`fibe_pipeline` runs multiple Fibe tool calls in sequence, passes outputs between steps via JSONPath, supports `parallel` blocks and `for_each` loops, and caches results for 5 minutes (queryable with `fibe_pipeline_result`).

See [Common workflows → Multi-step pipelines](/sdk/workflows/#multi-step-pipelines) for an example.

## Runtime introspection

An AI assistant can inspect available tools and payload shapes directly:

```text
fibe_tools_catalog        # list available tools with descriptions
fibe_schema               # JSON Schema for a resource operation's payload (resource="list" for the catalog)
fibe_help <command>       # CLI help for the equivalent command
```

On Community with `--edition auto`, the catalog, schema, and help omit known unsupported operations.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Client cannot find `fibe` | Confirm `fibe` is on `PATH` for the client process, or set an absolute path such as `"/usr/local/bin/fibe"` in the client config. |
| Calls fail with `401 Unauthorized` | No valid key was resolved: the configured `--profile` has no saved key, or `FIBE_API_KEY` is missing (or ignored because a profile exists). Run `fibe auth status` in a terminal to check. |
| Tools list is empty | Check `FIBE_MCP_TOOLS`: an empty or mismatched tier selection hides all tools. |
| Assistant stops on `CONFIRM_REQUIRED` | Have the assistant retry with `confirm: true`, or pass `--yolo` / `FIBE_MCP_YOLO=1` in a trusted environment. |
| Server prints vanish in stdio mode | Expected. In stdio mode, `stdout` carries JSON-RPC messages, so logs and panics go to `stderr` (shown in the MCP host's debug logs). Any wrapper script that writes to `stdout` breaks framing and causes parse errors. |
| `Authorization` header is ignored or rejected on `/mcp` | For local `fibe mcp serve`, confirm the server was started with `--http host:port` (add `--streamable` for Streamable HTTP); stdio mode ignores HTTP headers. For hosted `POST <FIBE_PUBLIC_ORIGIN>/mcp`, send a single `Authorization: Bearer <FIBE_API_KEY>` header (never `X-Fibe-API-Key` or `X-Fibe-Domain`), include `Accept: application/json, text/event-stream`, and confirm your reverse proxy forwards `Authorization` and disables response buffering. |

## Next step

Browse all documented MCP tools and parameters in the [Tools catalog](/sdk/tools-catalog/).
