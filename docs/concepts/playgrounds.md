---
title: Playgrounds
description: A Playground is a Spec's running environment, including services, URLs, logs, terminals, environment overrides, and lifecycle controls.
slug: /concepts/playgrounds
sidebar_position: 4
image: /img/og/concepts-playgrounds.png
keywords: [Playground, rollout, hard restart, lifecycle, maintenance mode, Docker Compose]
---

A **Playground** is a running environment launched from a [Spec](/concepts/specs/). It includes running Compose services, routed HTTPS URLs, live logs, in-browser terminals, environment overrides, and lifecycle controls.

Select a row in **Playgrounds** to open the inspector. On **Overview**, select a service to see its dependencies, then choose **Service logs** to follow its output in the **Logs** tab. Select **Full logs** for a larger view or **Open console** to work in the Playground. Use **Hide inspector** for the full table and **Show inspector** to bring it back. On phones, expand **Service details** above quick navigation.

Playground operations require a reachable [Host](/concepts/hosts/) whose state allows the requested action. A disabled Host cannot accept new launches. If an operation is rejected, check Host connection and runtime status; the API returns the specific validation or availability error.

## Lifecycle states

| State | Meaning |
| --- | --- |
| **pending** | Queued; the Host has not started provisioning yet. |
| **in progress** | Images are pulling, containers are starting, and healthchecks are settling. |
| **running** | Up and serving traffic at its configured URLs. |
| **has changes** | Expired with uncommitted Git work, so Fibe kept it running. Commit or discard changes, then extend or destroy it. Extending returns it to **running**. |
| **completed** | Enterprise Tasks only. Every watched service exited with code 0, and Fibe retained the last 5,000 log lines from each. See [Tasks](/concepts/tasks/). |
| **error** | Launch or update failed; inspect service logs for the cause. |
| **destroying** | Teardown is in progress. |
| **stopping** | Stop requested; services are shutting down. |
| **stopped** | Containers are stopped while data and configuration remain. **Start** brings the Playground back up. |

<figure className="screenshot">
  <img src="/img/screens/community/playgrounds-list.jpg" alt="Checkout QA and main running on dev-host alongside a stopped cart and other preview environments" loading="lazy" />
  <figcaption>Playgrounds list: status, Host, Spec and expiry at a glance.</figcaption>
</figure>

## Actions

To schedule a one-time stop on a non-job Playground, open **Expiration**, choose **Stop**, enter the time and save. Use **Start** when you need the Playground again. Its data volumes survive the stop. Select **Never** to clear the schedule. Choose **Destroy** only when you intend to remove the Playground.

When creating a Playground from a Spec, clear **Never Expire** to show the deadline and **At the scheduled time** controls. A job runs to completion and has no scheduled Stop option.

- **Cancel** requests cancellation of an active deployment when the action is available. Inspect the resulting state and logs before retrying.
- **Rollout:** redeploy with minimal disruption. For services configured for zero downtime, the old and new generations can run side by side during replacement. Other services may restart. Named volumes stay intact.
- **Hard restart:** stop and start every service to apply structural changes or clear runtime drift.
- **Stop:** shut down services while keeping the Playground and its volumes.
- **Start:** bring a stopped Playground back up.
- **Retry:** rerun a failed launch.
- **Extend:** push expiration forward from the current deadline or now, whichever is later.
- **Destroy:** remove containers, the Playground record, and (unless persistence is enabled) named volumes.
- **Maintenance mode:** route incoming traffic to a maintenance page while containers stay running. Maintenance mode is a toggle, not a lifecycle state.

Where permitted by the server, `force` can bypass certain state guards.

:::tip Expiration with uncommitted changes
If a Playground expires while it has uncommitted Git changes, Fibe keeps it running in the **has changes** state instead of destroying it. Commit or push the work, extend the deadline, or explicitly destroy it.
:::

### Apply a waiting change

Saving service settings or changing HTTPS on the Host can leave the running Playground on its previous configuration. Check for a pending **Rollout** or look for `needs_recreation` in the API. Choose **Rollout** to apply the change.

A Rollout preserves uncommitted changes and stops if it would have to replace them. If Fibe keeps an older code folder, the notice gives its path, branch and reason. Check that folder for local commits, stashes and submodule changes. Push the work you need. A later deployment can remove the folder once the work is safe.

## What the Playground console provides

- **Service URLs:** public and internal HTTPS routes per exposed service.
- **Live logs** per service.
- **In-browser terminal** per service.
- **Port mappings:** check the resulting binding in the Compose preview. Remapping a container port replaces its published binding, including any original Host IP restriction. Other bindings keep their addresses and protocols.
- **Environment overrides:** adjust values without rebuilding images.
- **ENV packs (Enterprise):** pick [ENV packs](/concepts/env-packs/) from Library when creating the Playground, or choose **More → ENV packs** on its row later to reorder, detach, retarget, or renew them.
- **Service discovery:** containers reach each other by service name over the Compose network.
- **Status timeline:** step-by-step progress from build to ready.

<figure className="screenshot">
  <img src="/img/screens/community/open-service.jpg" alt="Running checkout-qa Playground with five services and an internal web address" loading="lazy" />
  <figcaption>The checkout-qa Playground shows its service dependencies, expiry and password-protected web address.</figcaption>
</figure>

Treat Playground read access as access to its environment values. Compose previews, saved configuration and **Debug** can include credentials. Review the content before sharing output or screenshots.

### Check which build and routes are live

Compare `build_statuses[].running` with `latest` in the API response. The running build belongs to the applied deployment, including when a service reuses a cached image. A newer build can exist before a rollout applies it.

In `fibe playgrounds debug`, `routes[].managed_hosts` lists domains set up by Fibe and `custom_hosts` lists domains from custom Traefik routers. The route summary compares expected domains with the applied Fibe routes. A custom alias can coexist with a generated route. If a managed domain is missing or stale, review the Host domains and Playground settings before choosing **Rollout**.

## Share an internal preview

By default, internal service URLs use HTTP Basic Auth. Find the username and password in the Playground console. A service can also supply its own authentication through Compose.

### Single sign-on in Enterprise

Use single sign-on to share a link without sharing the Playground password. The setting applies to **all internal services** in a Playground. External service URLs stay public. Use HTTPS for the installation's public origin and the Host's managed service URLs. The Host must be able to reach the installation over HTTPS.

1. As the Playground owner or a Team administrator, open **Preview access** in the Playground console and enable **Single sign-on**.
2. Keep **Members only** to allow the owner or existing members of the owning Team. To include reviewers, choose an enabled [OpenID Connect provider](/advanced/google-sign-in/) under **Additional reviewers** and enter one exact **Approved email domain**, such as `example.com`. This grants access to anyone whose provider verifies an address at that domain. The domain must match exactly, so an address at a subdomain does not qualify.
3. Choose **Save preview access**, then **Rollout**. Wait for rollout to finish before sharing a service URL. Custom router aliases and direct TCP or UDP routes are incompatible with this setting. Any authentication middleware you added in Compose still applies.
4. Send reviewers the internal service URL. Signed-in members can open it directly. Reviewers choose **Continue with your work account** and sign in with the selected provider. Fibe issues a ten-minute cookie scoped to the preview hostname without creating a Fibe account or adding a Team membership.

Changing the reviewer policy invalidates existing preview cookies. Review and save the policy again after reconfiguring its provider. To return to Basic Auth, switch off single sign-on, save and roll out again. Existing SSO routes block requests until rollout replaces them.

## Plain Docker Compose

A Playground runs a standard Docker Compose file with Fibe labels and an optional `x-fibe.gg` block. Local development does not require Fibe — run the same file locally with `docker compose up`.

On a Fibe Host, the Fibe additions activate routing, source mounting, template variables, and healthcheck rollouts. Locally, Docker Compose ignores them:

- Debug a launch against local Docker without installing Fibe.
- Keep the Compose definition portable across environments.

## Data durability

| Where data lives | Survives restart | Use for |
| --- | --- | --- |
| **Named volume** | Yes | Databases, uploads, and persistent application state. |
| **External service** (S3, managed DB) | Yes | Production-grade shared or long-lived data. |
| **Container filesystem** | No | Disposable scratch files; reset on rollout. |

A hard restart can pull a newer image if the tag is mutable. Pin explicit tags such as `postgres:17` instead of `postgres:latest`. Keep Compose volume keys stable so persistent data stays attached; Fibe warns before a detected volume change.

## FAQ

<details>
<summary>How long does a Playground stay alive?</summary>

Until you stop or destroy it, a scheduled Stop runs, or the Playground expires. New Playgrounds default to no expiration unless one is set; when an operation enables expiration without an explicit deadline, the installation uses its configured fallback.
</details>

<details>
<summary>How many Playgrounds can run at once?</summary>

As many as Host capacity allows (and within owner quotas on Enterprise, where the default quota is 1,000 Playgrounds and 1,000 Specs). Host resources are usually the first practical limit reached.

On Enterprise, when a Host belongs to a [Team](/concepts/teams/), accepted Team members can view and manage Playgrounds running on it.
</details>

<details>
<summary>What is the difference between Rollout and Hard restart?</summary>

**Rollout** applies saved changes, including a new subdomain or a change to the Host domains. Check the Rollout notice after editing routes. For zero-downtime services, the previous generation can continue serving during replacement. Check readiness and the new service URLs before relying on the new routes.

**Hard restart** stops and starts every service. Use it after structural changes (such as renaming a service or changing volume layout) or when container state has drifted.
</details>

<details>
<summary>Why does an app return 502 externally while working inside the container terminal?</summary>

The process is almost always binding to `localhost` (`127.0.0.1`) instead of `0.0.0.0`. Change the listen address to `0.0.0.0` and ensure the port matches `fibe.gg/port`. See [Common problems](/operate/common-problems/) for framework guidance.
</details>

<details>
<summary>What does Maintenance mode do?</summary>

The Host proxy serves a maintenance page while containers remain running. SSH, logs, and in-browser editing keep working. Turning Maintenance mode off restores normal routing without changing Playground state.

Fibe also serves a maintenance page automatically while a Playground is starting, restarting, stopping, stopped, or in error, restoring normal URLs once it is running again.
</details>

## Related

- [Specs](/concepts/specs/): the saved configuration that launches a Playground.
- [Hosts](/concepts/hosts/): where Playgrounds run.
- [Templates](/concepts/specs/#templates) (Enterprise): reusable recipes for Specs.
- [Tasks](/concepts/tasks/) (Enterprise): finite one-shot runs.
- [Agents](/concepts/agents/): AI assistants that can inspect and manage Playgrounds through tools.
- Reference: [`fibe-resource-lifecycles`](/reference/fibe-resource-lifecycles/), [`reference-runtime-implied-semantics`](/reference/reference-runtime-implied-semantics/).
