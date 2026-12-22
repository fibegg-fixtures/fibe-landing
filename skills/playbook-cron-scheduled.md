---
name: playbook-cron-scheduled
description: "Use to build an Enterprise Fibe template for a scheduled cron Task (daily DB backup, periodic data sync, log cleanup) using `metadata.job_mode: true`, `metadata.schedule_config`, and a watched service."
---

# Playbook: scheduled cron Task (Enterprise)

A complete worked example of a job-mode template with `metadata.schedule_config`. Scheduled Tasks (`job_mode`, `schedule_config`, and `fibe.gg/job_watch`) are Enterprise features.

## Example: nightly Postgres to S3 backup

Use a backup image you control with `/bin/sh`, `pg_dump` compatible with your database, the AWS CLI and CA certificates. Replace the example image, Host ID, database settings and bucket. Use [secret Job ENV entries](/advanced/secrets/) for `PGPASSWORD`, `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`. Launch shows template values in plain text.

For a Repository-linked Task, go to **Repositories → More → ENV** on that Repository’s row. For an owner-wide entry, use **More → Shared Job Env Variables** at the top of the page. Turn on **Secret** and **Enabled** before adding each credential. Check the scope carefully because an owner-wide entry also applies to other eligible Tasks.

```yaml
services:
  backup:
    image: ghcr.io/example/postgres-aws-cli:17
    environment:
      PGHOST: db.example.internal
      PGUSER: backup_role
      PGDATABASE: app
      AWS_DEFAULT_REGION: us-east-1
      S3_BUCKET: backups
    entrypoint: ["/bin/sh", "-ec"]
    command:
      - |
        TS=$$(date -u +%Y%m%dT%H%M%SZ)
        FILE="/tmp/$$PGDATABASE-$$TS.dump"
        pg_dump --format=custom --file="$$FILE"
        aws s3 cp "$$FILE" "s3://$$S3_BUCKET/$$(basename "$$FILE")"
    restart: "no"
    labels:
      fibe.gg/job_watch: "true"

x-fibe.gg:
  metadata:
    description: "Nightly Postgres backup to S3"
    category: "Operations"
    job_mode: true
    schedule_config:
      enabled: true
      cron: "0 3 * * *"        # 03:00 UTC daily
      host_id: 1
  variables:
    PG_HOST:
      name: "Postgres host (production DB endpoint)"
      required: true
      path: services.backup.environment.PGHOST
    PG_USER:
      name: "Postgres user"
      required: true
      default: "backup_role"
      path: services.backup.environment.PGUSER
    PG_DB:
      name: "Postgres database"
      required: true
      path: services.backup.environment.PGDATABASE
    AWS_REGION:
      name: "AWS region"
      required: true
      default: "us-east-1"
      path: services.backup.environment.AWS_DEFAULT_REGION
    S3_BUCKET:
      name: "S3 bucket name"
      required: true
      path: services.backup.environment.S3_BUCKET
```

## What this does

- Every day at 03:00 UTC, Fibe launches a Task run from this Spec on Host `1`.
- The `backup` container starts, writes a custom-format Postgres archive and uploads it to S3. With `-e`, a failed dump stops the script before the upload. Test a restore before relying on the backup.
- `fibe.gg/job_watch: "true"` tells Fibe to track this service's exit code (`0` succeeds; any non-zero code fails the Task).
- After the container exits, Fibe tears down the Task Playground.
- The run result is recorded and can be inspected with `fibe_resource_list(resource: "task", ...)`.

## Why this is the right shape

| Decision | Reason |
|---|---|
| No `fibe.gg/port` | Job-mode validation rejects templates with any exposed service |
| `fibe.gg/job_watch: "true"` | Required by job-mode validation; watched services determine success or failure |
| `restart: "no"` | Prevents restart loops; the runtime also enforces `restart: "no"` for job-mode runs |
| Backup image | Includes both `pg_dump` and the AWS CLI before the Task starts |
| Secret Job ENV | Keeps long-lived credentials out of the Template and visible Launch inputs |
| Schedule without a zone | Runs in UTC. Append a zone to the expression for a different local time. |

## Variant: clean up old data

Set `API_TOKEN` as a secret Job ENV entry for the cleanup Task. Replace the example URL before enabling this schedule.

```yaml
services:
  cleanup:
    image: alpine:3
    command:
      - /bin/sh
      - -ec
      - |
        apk add --no-cache curl
        test -n "$$API_TOKEN"
        curl -fsS -X POST -H "Authorization: Bearer $$API_TOKEN" \
          "https://api.example.com/internal/cleanup-old?days=30"
    labels:
      fibe.gg/job_watch: "true"
    restart: "no"

x-fibe.gg:
  metadata:
    description: "Weekly cleanup — calls internal endpoint to purge data older than 30 days"
    category: "Operations"
    job_mode: true
    schedule_config:
      enabled: true
      cron: "0 4 * * 0"        # weekly, Sunday 04:00 UTC
      host_id: 1
```

## Variant: fan-out across Repositories

To run the same scheduled Task for several Repositories (such as backups across separate databases), create one Spec per target, each with its own `schedule_config.host_id` and target-specific variables. A schedule fires one Task per Spec; there is no built-in fan-out loop inside `schedule_config`.

## Supported schedule expressions

The Enterprise scheduler accepts standard 5-field POSIX cron expressions, macros such as `@daily`, and plain-language schedules (UTC by default):

```text
0 3 * * *                # 03:00 UTC daily
*/15 * * * *             # every 15 minutes
0 */2 * * *              # every 2 hours
0 9 * * 1-5              # 09:00 UTC Monday–Friday
0 0 1 * *                # midnight UTC, first of the month
@daily                   # midnight UTC daily
every day at 9am         # 09:00 UTC daily
every 5 minutes          # every 5 minutes
every weekday at 17:30   # 17:30 UTC Monday–Friday
```

For 5-field POSIX cron, the fields are `minute hour day-of-month month day-of-week`. Test unfamiliar cron expressions with https://crontab.guru/ before saving.

## Running on demand

Trigger a manual run outside the schedule with:

```text
fibe_resource_mutate(resource: "task", operation: "trigger", payload: { spec_id_or_name: ... })
```

Re-run an existing Task with:

```text
fibe_resource_mutate(resource: "task", operation: "rerun", payload: { id_or_name: ... })
```

## Inspecting results

Use `fibe_resource_list(resource: "task", params: { spec_id: ... })` to find the run and its status. For live logs, call `fibe_logs_follow(target: "task", id_or_name: "42")` with the Task ID.

## Pitfalls

- **Missing `fibe.gg/job_watch: "true"`**: job-mode validation fails unless at least one service declares `fibe.gg/job_watch: "true"`.
- **Single `$VAR` in an inline shell script**: Compose interpolates `$VAR` from its own environment before starting the container, leaving an empty string if unset. Escape runtime shell variables as `$$VAR` so the container shell receives `$VAR`.
- **Confusing `$$var__NAME` with shell `$$VAR`**: Fibe substitutes `$$var__NAME` at template compile time; Compose turns `$$VAR` into a literal `$VAR` for the shell at runtime.
- **Overlapping runs**: stateless Tasks can overlap and run in parallel if a run exceeds the schedule interval, so either space the schedule out or add a lock in your script. Stateful Tasks (`persist_volumes` enabled on the Spec) automatically queue overlapping runs one at a time.
- **Timezone assumptions**: include the zone in **Cron / Schedule** for a local time, for example `every day at 9am in Europe/Berlin`. Without a zone Fibe uses UTC.
- **Silent upload failures**: pass `-e` to the shell and log command output so missing S3 permissions or endpoint errors fail the Task clearly.

## Related skills

[mode-job-task](mode-job-task.md), [mode-schedule-cron](mode-schedule-cron.md), [recipe-random-and-secrets](recipe-random-and-secrets.md), [decide-secrets-and-randoms](decide-secrets-and-randoms.md), [reference-x-fibe-gg-namespace](reference-x-fibe-gg-namespace.md).
