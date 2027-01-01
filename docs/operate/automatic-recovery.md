---
title: What Fibe recovers on its own
description: Transient states that resolve automatically — brief outages, missed healthchecks, pending TLS — and how to recognize failures that require action.
slug: /operate/automatic-recovery
sidebar_position: 3
image: /img/og/operate-automatic-recovery.png
keywords: [recovery, self-heal, healthcheck, TLS pending, redeploy, transient, resilience]
---

Fibe recovers from several transient failures automatically. Use this guide to distinguish states that clear on their own from issues that need intervention.

Playguard keeps automatic repair enabled for customer Playgrounds. Choose **Stop** before planned downtime. The Playground stays stopped until you start it again.

Run `fibe playgrounds debug` for the affected Playground and inspect `docker.playguard`. The `enabled` flag describes the repair policy. Check `skip_reason` to see why Fibe may leave a service alone.

| Reason | What to check |
| --- | --- |
| `not_requested_running` | Choose **Start** if the Playground should be running. |
| `policy_missing` | Save the Playground configuration again to create its repair policy. |
| `repair_not_authorized` | Check workspace and Host access for the member or API key that authorized repair. |

An empty reason does not establish that the services have recovered. Check service health and the latest operation.

## Which services restart?

When Playguard can identify healthy services, it keeps them running during a selective repair. For example, it can restart a failed worker without restarting its healthy database. It skips services assigned to a Compose profile and those configured for zero replicas.

For services defined in a Compose `include` file, Playguard uses the containers it can still see. It can restart a failed container without running a completed setup job again. If the container has been removed, check the included service and the Playground logs. Use **Start** to bring up the full applied project.

## Resolves automatically

- **Brief outages:** a blip under a couple of minutes is ignored. If an outage persists, Fibe automatically **redeploys** the Playground to bring it back. To prevent restart loops, automatic redeploys hold off for the first **3 minutes** after creation and for **10 minutes** after each redeploy (monitoring continues throughout; only the redeploy action waits).
- **Single missed healthcheck:** a reachable service stays live if one healthcheck fails; a single missed check never stops or errors a running Playground on its own.
- **TLS pending / HTTPS provisioning:** normal right after a service is first exposed while its certificate is being issued. It usually clears within a few minutes.
- **Stuck launches and temporary blips:** a launch that stays **in progress** for **30 minutes** is re-queued automatically, and transient network or Host-connectivity glitches are retried rather than marked as hard failures.
- **Build timeout:** a build still running after **45 minutes** fails with a timeout so it does not stall indefinitely.
- **Agent chat recovery:** narrower than Playground recovery. During a Host check, Fibe queues one automatic repair for a stored-running Agent chat only when a health probe returns HTTP 404. Timeouts and inconclusive checks do not queue a redeploy, and an explicit health check reports a TLS handshake failure as `ssl_pending` without triggering repair. See [Agents](/concepts/agents/).
- **Task runs (Enterprise):** finished or failed Task runs are never redeployed automatically — rerun the Task instead. A Task launch that stalls before execution starts still recovers automatically.

## Needs action

These failures do not clear on their own:

- **Startup crash:** bad image tag, missing environment variable, or wrong listen address (`localhost` instead of `0.0.0.0`). Inspect the service logs.
- **Template or Spec validation error:** fix the field or label reported in the validation message.
- **Down or unreachable Host:** firewall block, full disk, stopped Docker daemon, or changed SSH key. In **Hosts**, choose **More → Test** on the affected Host to diagnose the connection.
- **Task that never exits (Enterprise):** the watched service is staying alive instead of terminating when its work finishes.

See [Common problems & fixes](/operate/common-problems/) for targeted diagnostics.

## Host availability

Automatic repair requires the Host and its Docker daemon to be reachable. If a Host is offline or disabled, Fibe cannot perform remote repair until connectivity returns. Check Host runtime status and any pending operations before retrying manually.

## Enterprise Playguard pauses

Playguard pauses Enterprise background work when the installation lacks a license in force or active Host or Team usage exceeds its allowance past the 24-hour grace period. Usage above three times the allowance also pauses Playguard. Every member sees a pause banner. Members can still sign in, view and edit their data, check live logs, and test Host connections. Running workloads continue.

Deployments, builds, Agents, Tasks, automation, workspace and webhook notifications, and Host or provider teardown wait during the pause. Fibe retains requests and runs them when Playguard resumes. A request that waited more than seven days ends with `license_wait_expired`. Opening a Terminal, starting an Agent provider login, or running Host, Agent, build, Gitea, or Pantry maintenance returns HTTP `422` with `LICENSE_PAUSED` and the pause reason.

Setup, sign-in mail, license checks, credential revocations, template switches, Host key generation, workspace exports, rollbacks, and opted-in mobile push alert delivery (`agent_mobile_push`) continue during the pause. New keys and workspace imports wait.

Open **Admin → License** for the pause reason, active installation slots, offline deadline, and any Host or Team overage deadline. If Keygen is reachable again or the license terms have changed, select **Refresh now** to verify them. For an overage, reduce the active count or have the allowance raised and refresh the license. Deactivating an installation to release one of a key's three slots (**Deactivate installation → Release slot**) also clears the local grant and pauses Playguard while keeping running workloads and data intact until reactivated. Playguard resumes when a verified license is in force and both resources are within their permitted capacity window. See [Enterprise activation](/enterprise/#activate-the-enterprise-license) and [Team capacity](/concepts/teams/#enterprise-license-capacity).

## See also

- [Common problems & fixes](/operate/common-problems/)
- [What deleting or disabling affects](/operate/cleanup-and-cascades/)
- [Hosts](/concepts/hosts/): connection checks and runtime status.
