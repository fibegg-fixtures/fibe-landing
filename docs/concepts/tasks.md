---
title: Tasks
description: One-shot Docker Compose runs for tests, migrations, backups, scheduled jobs, and CI on push.
slug: /concepts/tasks
sidebar_position: 8
image: /img/og/concepts-tasks.png
keywords: [Task, job mode, scheduled job, cron, VCS trigger, CI, Job ENV, watched service]
---

:::info[Enterprise]
Tasks, Task schedules, Task triggers and Job ENV require Enterprise. Both editions support [direct Agent triggers](/concepts/agents/#trigger-an-agent).
:::

A **Task** is a one-shot Docker Compose run with full service containers, logs, and terminal access while running. Watched-service exit codes decide whether the run succeeds or fails.

Use Tasks for **finite work that should exit**: test suites, migrations, backups, scheduled jobs, and CI.

## Good for

- Test suites and lint checks.
- Database migrations and schema setup.
- Backups and data exports.
- Data syncs, cleanups, and documentation builds.
- Recurring scheduled jobs.
- CI triggered by Git pushes or pull requests.

## Not for

- Web apps that need to stay reachable.
- Background workers that loop indefinitely.
- Hot-reload development servers.
- Any process that watches files without exiting.

Use a **Task** for finite work and a [Playground](/concepts/playgrounds/) for long-running services.

## How a Task decides success

Every job-mode Spec (`x-fibe.gg.metadata.job_mode: true`) must mark at least one service with `fibe.gg/job_watch: "true"` and have no exposed services. Every watched service must exit with code `0` for the Task to succeed.

In the example below, `test` is watched while `db` runs as a supporting helper service. See [Watch selection and results](/operate/job-configuration/#required-settings).

After cleanup, Fibe retains the Task record, watched-service exit codes, and the last 5,000 log lines from each watched service. Check the saved result and exit codes (not just lifecycle completion) to verify success. Deleting or expiring the Task removes the saved record.

```yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: placeholder
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 2s
      timeout: 3s
      retries: 15
  test:
    image: node:20
    working_dir: /app
    labels:
      fibe.gg/repo_url: https://github.com/owner/repo
      fibe.gg/start_command: npm test
      fibe.gg/job_watch: "true"
    depends_on:
      db:
        condition: service_healthy

x-fibe.gg:
  metadata:
    job_mode: true
    description: "Run the test suite against Postgres"
    category: "CI"
```

## What Fibe applies

Fibe runs one replica per service, disables container restarts, and strips routing labels. When watched services finish, job cleanup tears down both watched and supporting services. See [Runtime rules](/operate/job-configuration/#runtime-behavior).

## Plain Compose locally

Because a Task is standard Docker Compose with Fibe labels and `x-fibe.gg` metadata, run the same file locally with `docker compose up` to debug without deploying first.

## Schedules & triggers

| Mode | Configuration | Use for |
| --- | --- | --- |
| **Manual** | (none) | On-demand runs from the UI, CLI, or API. |
| **Scheduled** | `schedule_config`: schedule expression and target Host. Accepts 5-field POSIX cron, macros like `@daily`, and plain-language schedules (`every day at 9am`, `every 5 minutes`, `every weekday at 17:30`). | Daily backups, hourly syncs, weekly reports. |
| **Triggered** | `trigger_config`: Git event (`push` or `pull_request`), branch, Repository, and target Host. | CI on push or pull request. |

A job-mode Spec can enable both a schedule and a Git trigger; each firing starts a separate Task run.

In **Tasks**, select a job-mode Spec from the list beside the run history. Choose **Task settings** to open **Schedule & Triggers**. On **Triggers & Schedule**, configure a schedule or Git event, select **Apply to Spec draft**, then **Update Spec**. To [attach packs for future runs](/concepts/env-packs/#attach-packs-to-a-task), select **ENV Packs**. When the workspace has more than one active Host, pick a **Target Host** in **Tasks** (or keep **Default Host**) before choosing **Trigger now** to override the Spec's default Host for that manual run.

See [Authoring → Execution modes](/authoring/execution-modes/), [`mode-schedule-cron`](/reference/mode-schedule-cron/), and [`mode-trigger-vcs`](/reference/mode-trigger-vcs/).

<figure className="screenshot">
  <img src="/img/screens/enterprise/schedule.jpg" alt="A pull request from fix/retry triggers checkout-web tests on dev-host, with checkout-agent assigned to failures" loading="lazy" />
  <figcaption>This Spec runs a Task for pull requests from fix/retry. If a test fails, checkout-agent receives the logs.</figcaption>
</figure>

## Run against specific commits

1. In **Tasks**, select a Spec with Repository-backed services. Open **Run with specific commits**.
2. Enter the full 40-character commit SHA for each Repository to pin. Leave other fields blank to use the Spec revisions. A selection applies to every service using that Repository.
3. Choose **Run Task**. Expand **Source commits** in the run details to see the commit used for each service.

Fibe accepts a commit recorded by a successful sync on the configured branch or an earlier commit verified as an ancestor. Verifying a commit missed between syncs can require a connection to the Git provider. If verification fails, check Repository access and the branch, sync it and retry. A subsequent sync does not move an already queued manual run to a newer commit.

## Incoming Task webhooks

Open **Tasks → Task webhooks → New trigger**. Choose a job Spec and Host in this workspace. Provide a same-workspace API key with `specs:read` for the Spec, `hosts:manage` for the Host and `playgrounds:write`. The trigger retains the key ID, and admission checks access again for each run. Revoking the key stops future launches.

Save the secret and configure the sender using the [signing example](/advanced/webhooks/#incoming-webhooks). The body signals a run. It cannot change the Host, choose another Spec or inject Job ENV. After editing the Spec, review the changes and create a replacement webhook for the new revision. Check the delivery status for admission and the Tasks list for the job result.

## Override a value for one run

Use `env_overrides` on a Task trigger request to replace a Compose value for one run. A service-specific value takes precedence. For example, if Compose sets `LOG_LEVEL=info` and the run sets `LOG_LEVEL=debug`, services use `debug` unless they have their own override. Use `_global` for defaults that should leave nonempty Compose values in place.

## Job ENV: credentials for Task runs

Store reusable Task credentials — such as deploy tokens, API keys, and backup passwords — as **Job ENV entries** in one of two scopes:

- **Global Job ENV:** injected into every Task run in the workspace.
- **Repository-scoped Job ENV:** injected only when the Task runs against that Repository.

Prefer Job ENV over template variables for credentials reused across runs. See [Security → Secret Vault & Job ENV](/advanced/secrets/).

A key that configures a Repository trigger needs `job_env:manage` on each applicable Job ENV entry and `secrets:manage` on each Vault Secret it references. Fibe checks the editor’s permissions again when the Spec’s Compose changes. Editing only Compose keeps the existing trigger grant. Fibe checks that grant against the current entries when admitting a run. If a save is refused, review the key’s access to the required entries before retrying.

:::info Pull-request runs never receive secrets
Pull-request runs receive only non-secret Job ENV entries because pull-request code may be untrusted. Push, scheduled, and manual runs receive both secret and non-secret entries.
:::

Every Task run also receives built-in metadata variables: `FIBE_REPOSITORY_URL`, `FIBE_REPOSITORY_OWNER`, `FIBE_REPOSITORY_NAME`, `FIBE_BRANCH`, `FIBE_COMMIT_SHA`, `FIBE_TRIGGER_EVENT`, plus IDs for the Repository, Spec, and run. For source-connected services, Compose interpolation also provides `FIBE_SERVICES_<SERVICE_TOKEN>_PATH` (the on-host checkout path, where `<SERVICE_TOKEN>` is the service name uppercased with non-alphanumerics replaced by `_`). Use it inside the Compose file (for example in `volumes:`), rather than expecting it as a container environment variable.

## Example: nightly backup

A scheduled Task that runs a database backup at 03:00 UTC:

```yaml
services:
  backup:
    image: my-org/backup-tool:1.4
    environment:
      DB_URL: postgres://user:pass@db.example.com:5432/app
      S3_BUCKET: backups.example.com
    command: ["./backup-now.sh"]
    labels:
      fibe.gg/job_watch: "true"

x-fibe.gg:
  variables:
    DB_URL: {name: "Database URL", required: true, path: services.backup.environment.DB_URL}
  metadata:
    job_mode: true
    description: "Nightly database backup to S3"
    category: "Operations"
    schedule_config:
      enabled: true
      cron: "0 3 * * *"
      host_id: 1
```

Store `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` as secret Job ENV entries so Fibe injects them at runtime without storing secrets in the Template.

## FAQ

<details>
<summary>How long can a Task run?</summary>

By default, Fibe allows up to **3,600 seconds (1 hour)** for a Task's services to build and launch (`FIBE_JOB_COMPOSE_UP_LAUNCH_TIMEOUT`, configurable as **Task launch timeout** under **Admin → Settings**), and then polls watched services for about four hours (1,440 polls at 10-second intervals, also configurable by the installation administrator). On timeout, Fibe marks the run as **error**, removes its containers, and does not capture logs. Completed runs keep watched-service logs and exit codes while discarding supporting-service logs.
</details>

<details>
<summary>What happens if a Task runs longer than its schedule interval?</summary>

Stateless runs can overlap. Tasks from a Spec with **Stateful** enabled queue overlapping runs oldest-first and execute them one at a time. For stateless Tasks that must not overlap, use a longer interval or an application-level lock.
</details>

<details>
<summary>Can one Task watch multiple branches?</summary>

No wildcards are supported; configure one Task per branch so each trigger stays explicit.
</details>

<details>
<summary>How do `push` and `pull_request` triggers differ?</summary>

- **`push`:** fires when the configured branch receives a commit.
- **`pull_request`:** fires when a pull request is opened or updated and its **head (source) branch** matches the configured branch. Fibe checks out and tests the PR head commit.
</details>

<details>
<summary>Do triggered runs retry?</summary>

Duplicate webhook deliveries reuse the existing firing (for pull requests, a replay on the same branch and head commit reuses the original firing). `max_retries` controls requested CI retries, while temporary scheduling or Host-availability failures are retried automatically.
</details>

<details>
<summary>Why did a trigger turn itself off?</summary>

If the target Host is disabled or in error, Fibe disables the trigger instead of queuing doomed runs. Re-enable the trigger after the Host recovers.
</details>

<details>
<summary>Can an Agent debug a failed Task?</summary>

Yes. An Agent can fetch Task logs via tools, and trigger settings can forward failed-exit logs to a chosen Agent automatically. Timeouts and failures before service startup do not notify the Agent — inspect run history directly. The Agent is not counted as a watched service.
</details>

## Related

- [Playgrounds](/concepts/playgrounds/): long-running counterpart to Tasks.
- [Job configuration](/operate/job-configuration/): required settings, watch rules, and TTL defaults.
- [Authoring → Execution modes](/authoring/execution-modes/).
- [Security → Secret Vault & Job ENV](/advanced/secrets/).
- Reference: [`mode-job-task`](/reference/mode-job-task/), [`mode-schedule-cron`](/reference/mode-schedule-cron/), [`mode-trigger-vcs`](/reference/mode-trigger-vcs/), [`playbook-test-runner`](/reference/playbook-test-runner/), [`playbook-cron-scheduled`](/reference/playbook-cron-scheduled/).
