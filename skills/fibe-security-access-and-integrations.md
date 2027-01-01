---
name: fibe-security-access-and-integrations
description: Use for Fibe resource ownership, API access, Secret Vault, ENV packs, Job ENV entries, and safe credential handling across Community and Enterprise.
---

# Fibe security, access, and integrations

Use this guide when a workflow depends on resource ownership, API authorization, or where credentials should live.

## Personal and Team ownership

- **Community** runs a single Personal workspace created during initial `/setup`, with passkeys, optional OpenID Connect (`1` provider with custom PNG icon and explicit account linking), scoped API keys (per-record grants, opt-in created-resource grants, per-key GitHub App repository grants, and hosted stateless `/mcp`), session management, IP-based login throttling, and Git connections (installation-wide GitHub uses GitHub App readiness with no shared installation-wide PAT; personal tokens stay per-account or per-Repository).
- **Enterprise** supports multiple user accounts and **Teams**, a bundled private Gitea service on an internal Docker network (with optional linked-session web SSO when `FIBE_GITEA_WEB_ORIGIN` is configured and **Allow Gitea web access** `gitea.web_enabled` is enabled), and Keygen licensing supporting up to three installation activations per key with self-service deactivation (`POST /admin-api/v1/license/deactivate`). Installation administrators create Teams to provide shared workspaces, promote active accounts to installation administrator or demote administrators under **Admin → Users** (`PATCH /admin-api/v1/accounts/{id}/access` with `is_admin`, requiring recent authentication, keeping at least one active administrator, and protecting active peer administrators from disabling or password/Teams/quota/rate-limit/impersonation changes until demoted), and can configure multiple OpenID Connect providers (with custom PNG icons), Google sign-in, domain invitations, and verified OIDC claim or verified email domain (`@example.com`) Team mappings. Team ownership shares resources only with accepted Team members and never makes them public; within a Team workspace, accepted members share access to all Team Hosts and Agents (use a separate Team with its own Hosts when separate Host or Agent access is needed, and rotate SSH keys, Agent passwords, and external credentials when removing a member). Team Agent API keys can grant scoped GitHub App tokens only against Team-owned or verified creator-shared GitHub installations, with live ownership verified on every token issuance. API-key callers cannot create or rotate keys via `/api/api_keys`.

Every Host, Repository, Spec, Playground, Agent, Task, Vault Secret, and ENV pack belongs to one owner (a Personal workspace or a Team). Cross-owner references are rejected; verify both the workspace owner and API key scopes before referencing an ID.

## Shared access

- Anyone allowed to deploy on **This server** shares the machine running Fibe. Use separate Hosts for workloads with different trust requirements.
- Playground readers can see environment values in Compose previews, saved configuration and Debug. Screen diagnostic output before sharing it.
- A Team runtime key that can read another Agent in the same Team can inspect its custom environment, MCP configuration and initialization script.
- A Team API key can use itself as the runtime key. To assign a different key or direct an Agent using it, use a Team member’s key that covers every scope and resource granted to the runtime key. Where key management is permitted, a member’s unrestricted `keys:manage` grant can also authorize the action.

## Browser sessions and app access

Ending a browser session leaves workspace API keys active. To disconnect an app, identify and revoke its key in each affected workspace under **Profile → API Keys**. Check any dependent Agents before revocation.

For a supported Fibe Agents app, the Community owner's invitation link (`/login#fibe-agents=...` or a timed short four-word `/i/<code>` link) grants owner access. Use **Profile → Security & Sessions → Fibe Agents** over HTTPS and keep both the link and QR code private; opening an owner invitation link in a browser displays a one-tap `fibe://invite` deep link, copy fallback, and QR code, and timed owner invitations stay collectable until expiry, password change, or revocation. In Enterprise, use **Admin → Invitations** for a new user. Never include a sign-in link, QR code or key in a support report.

## API keys and private connections

Rotating a key invalidates its old token immediately. Update external integrations. Agents using a key marked **Available to Agents** switch to its replacement automatically. In a Personal workspace, changing your password revokes that replacement.

An API key cannot issue keys with broader access than its own. Check grants on every Host, Spec and Repository involved. GitHub permissions on an Agent key govern GitHub operations independently of VPN reachability. Restrict a private connection to the services the Agent needs. A saved Enterprise VPN credential is a copy, so rotate it using **Replace connection**.

## Secret Vault (Enterprise)

The Secret Vault stores owner-bound credentials encrypted at rest. Each Secret has a key and optional description; ordinary reads return metadata without exposing the plaintext value.

Use the Secret Vault for long-lived credentials needed by Tasks or integrations. Secret Job ENV entries can reference a Vault Secret by ID when the caller holds the `secrets:read` scope. Keep raw credentials out of Compose files, source Repositories, and logs.

## Job ENV (Enterprise)

Job ENV entries supply named environment variables to Task runs. An entry can apply across an owner or be scoped to a single Repository, and can hold either a direct encrypted value or a Vault Secret reference.

Precedence and safety rules:
- Secret entries override plain entries with the same key.
- Within the same secrecy level, Repository-scoped entries override owner-wide entries.
- A key that configures a Repository trigger needs `job_env:manage` on each applicable Job ENV entry and `secrets:manage` on each Vault Secret it references. Editing the Spec’s Compose checks the editor’s access again.
- Secret entries are withheld from pull-request-triggered runs; push, scheduled, and manual runs receive configured secret entries.
- Keys beginning with `FIBE_` are rejected because that prefix is reserved for Fibe run context.
- Values are captured when a Task is created, so later edits apply to subsequent runs.

## ENV packs (Enterprise)

ENV packs are plain, readable non-secret environment-variable maps stored in the Library and scoped to their owner. Attach an ENV pack to a Playground or job-mode Spec and optionally restrict which service names receive it.

Choose the right storage mechanism:
- **Job ENV**: Task-specific or Repository-scoped values and credentials (supports encrypted or Vault-backed secret entries).
- **ENV pack**: plain, reusable non-secret configuration attached to Playgrounds or job-mode Specs.
- **Secret Vault**: long-lived owner-bound credentials encrypted at rest and referenced by ID.

## Visibility of Compose variables

Template variables under `x-fibe.gg.variables` parameterize Specs and bind to YAML paths. Launch shows their values in plain text, even when `secret: true` or `sensitive: true` is set. Keep credentials out of Compose files. On Enterprise, use Secret Vault for supported integrations. See [reference-template-variables](reference-template-variables.md) and [recipe-random-and-secrets](recipe-random-and-secrets.md).

## Audit Logs (Enterprise)

Audit Logs provide a read-only history of actions across the workspace or installation. Secret values are excluded from audit metadata.

## Related skills

- [fibe-feature-surface](fibe-feature-surface.md) for Community and Enterprise feature areas.
- [fibe-resource-lifecycles](fibe-resource-lifecycles.md) for resource lifecycle rules.
- [decide-secrets-and-randoms](decide-secrets-and-randoms.md) for choosing credential storage.
- [recipe-random-and-secrets](recipe-random-and-secrets.md) for Compose variable examples.
