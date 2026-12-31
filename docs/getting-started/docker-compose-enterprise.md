---
title: Deploy Fibe Enterprise with Docker Compose
description: Minimal copy-paste Docker Compose setup for self-hosted Fibe Enterprise with PostgreSQL, Redis, S3-compatible storage (bundled SeaweedFS or AWS), bundled private Gitea, and license activation.
slug: /getting-started/docker-compose-enterprise
sidebar_position: 3
sidebar_label: Docker Compose (Enterprise)
image: /img/og/getting-started-docker-compose-enterprise.png
keywords: [Fibe Enterprise, Docker Compose, PostgreSQL, Redis, SeaweedFS, S3, Gitea, RDS, ElastiCache, self-hosted, license]
---

Fibe Enterprise separates HTTP serving (`api`) from background job processing (`worker`) and runs on **PostgreSQL**, **Redis**, **S3-compatible storage**, and a **bundled private Gitea** service on an internal Docker network. Images (`viktorvsk/fibe-enterprise`, tagged by version and `latest`) are public multi-architecture (`linux/amd64`, `linux/arm64`) builds on Docker Hub—no registry login or license key is needed to pull and complete setup.

## Prerequisites

- Docker Engine **26 or newer** with the Docker Compose plugin (`docker compose version`).
- At least 4 GiB RAM recommended for the full bundled stack (less when using external PostgreSQL, Redis, and S3).

## 1. Quick start

Run one command to create `~/fibe-enterprise`, download the official hardened [compose.yaml](pathname:///install/enterprise/compose.yaml), generate `0600` credentials in `.env`, start the stack, and print your setup token:

```sh
curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise
```

Deploying behind an HTTPS reverse proxy or on a LAN? Pass `--origin`:

```sh
# Production behind an HTTPS reverse proxy (binds to 127.0.0.1:8080)
curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise --origin https://fibe.example.com

# LAN trial without HTTPS (binds to 0.0.0.0:8080)
curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise --origin http://192.168.1.30:8080
```

## 2. Inspect first / manual Docker Compose

Want to audit [install.sh](pathname:///install.sh) and [compose.yaml](pathname:///install/enterprise/compose.yaml) before starting containers? Generate the files without starting Docker, review them, then bring the stack up yourself:

```sh
curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise --init-only
cd ~/fibe-enterprise
docker compose up -d
```

To print a fresh one-time setup token later:

```sh
curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise --token
```

:::warning[Preserve `.env` and the `installation` volume]

Keep `~/fibe-enterprise/.env` (which holds the generated PostgreSQL, Redis, and SeaweedFS credentials) backed up alongside the PostgreSQL, SeaweedFS, `gitea-data`, `gitea-credential`, and `installation` volumes. Re-running `install.sh` never overwrites an existing `.env`, and `/installation/identity` binds the database and Enterprise license to the installation.

:::

## 3. Create the administrator and activate the license

1. Open the printed **`Setup URL`** (`<origin>/setup`), paste the token, and create the first administrator account.
2. Open **Admin → License** (`/admin/installation/license`), paste your Enterprise license key, and select **Activate** (requires recent authentication).
3. Open **Admin → Settings → Storage & data** and click **Test connection** to verify S3 storage readiness.

Setup and the administrator's Personal workspace work before activation. A verified license enables new Teams within the [licensed capacity](/concepts/teams/#enterprise-license-capacity), Playguard background work, and eligible automatic updates. Each Enterprise license key activates up to **three installations**; before retiring an installation, release its slot under **Admin → License → Deactivate installation**. After activation, the License page shows the last [daily usage report](/enterprise/#daily-usage-reports).

Preserve `/installation/identity` with the database when moving or restoring the stack. See [Enterprise activation](/enterprise/#activate-the-enterprise-license) and [Playguard recovery](/operate/automatic-recovery/#enterprise-playguard-pauses).

## What the Enterprise stack runs

Download or inspect the full [compose.yaml](pathname:///install/enterprise/compose.yaml) at any time:

| Service | Role |
| --- | --- |
| `setup` | One-shot bootstrap (`setup-enterprise-postgres prepare`): pins `/installation/identity`, checks PostgreSQL, Redis, and S3, and applies migrations. |
| `api` | Serves the web UI and HTTP API (`serve --role http --require-migrated`). Scales horizontally behind a reverse proxy or load balancer. |
| `worker` | Runs Playguard background jobs—deployments, builds, Agents, Tasks, webhooks, and maintenance (`serve --role worker --require-migrated`). |
| `postgres` | Hardened PostgreSQL 17 over a private Unix socket with SCRAM authentication and no TCP listener. |
| `redis` | ACL-authenticated Redis 7 for cross-process wakeups. |
| `seaweedfs` + `s3-bootstrap` | Bundled S3-compatible object store with the `fibe` bucket bootstrapped automatically. |
| `gitea` | Private SQLite-backed Gitea on the internal `managed-git` network with no published Git HTTP or SSH ports; its administrator token is delivered read-only from `gitea-credential`. |

## 4. Production options

### HTTPS and scaling replicas

Put a TLS-terminating reverse proxy (Caddy, Traefik, or Nginx) in front of `127.0.0.1:8080` and set `FIBE_PUBLIC_ORIGIN=https://fibe.example.com` in `.env`. Disable response buffering on `/mcp` and forward `Authorization` and `Accept` headers untouched for hosted stateless MCP clients. When scaling `api` beyond one replica, remove `ports:` from `api` and route directly to `api:8080`; `worker` replicas scale independently with no published ports.

### Use external PostgreSQL, Redis, or S3 (AWS RDS, ElastiCache, AWS S3)

Replace any bundled backing service before first enrollment by pointing `FIBE_POSTGRES_URL`, `FIBE_REDIS_URL`, or `FIBE_S3_URL` (or their `*_FILE` variants mounted read-only under `/run/fibe`) at external endpoints and removing the corresponding bundled service from `compose.yaml`:

| Service | Example URL | Optional separate inputs |
| --- | --- | --- |
| **PostgreSQL / AWS RDS** | `postgresql://fibe:<password>@writer.example:5432/fibe?sslmode=verify-full` | `FIBE_POSTGRES_URL_FILE`, `FIBE_POSTGRES_CA_FILE` |
| **Redis / ElastiCache** | `rediss://cache.example:6379/0` | `FIBE_REDIS_USERNAME` / `_FILE`, `FIBE_REDIS_PASSWORD` / `_FILE`, `FIBE_REDIS_CA_FILE` |
| **AWS S3 / S3-compatible** | `s3://customer-fibe/prefix?region=eu-west-1` | `FIBE_S3_ACCESS_KEY_ID` / `_FILE`, `FIBE_S3_SECRET_ACCESS_KEY` / `_FILE`, `FIBE_S3_CA_FILE` |

TCP PostgreSQL connections strictly require `sslmode=verify-full`. Choose backing endpoints before first enrollment and keep the database target, S3 bucket, and prefix stable across releases.

### Bundled private Gitea and web SSO

Fresh Enterprise installations bundle private Gitea by default on the internal `managed-git` network: only `api` and `worker` join it, no Git HTTP or SSH port is published, and repository objects live in `gitea-data` paired with the read-only admin token in `gitea-credential`.

To expose the Gitea web UI behind linked-session SSO:

1. Choose a dedicated HTTPS hostname on the standard HTTPS port (such as `https://git.example.com`, distinct from `FIBE_PUBLIC_ORIGIN`) and set `FIBE_GITEA_WEB_ORIGIN=https://git.example.com` in `.env` (both `FIBE_PUBLIC_ORIGIN` and `FIBE_GITEA_WEB_ORIGIN` must use `https://`).
2. Route that hostname through your HTTPS reverse proxy to the Fibe `api` container with the `Host` header preserved—**never** route public traffic directly to `gitea`.
3. Apply the change with `docker compose up -d`.
4. Open **Admin → Settings → Source control → Gitea**, turn on **Allow Gitea web access** (`gitea.web_enabled`, off by default), and save. Linked users can then select **Open Gitea with Fibe** from **Profile → Git connections**.

Turning off **Allow Gitea web access** blocks the next browser request immediately without interrupting Git workers. To unpublish the hostname, remove `FIBE_GITEA_WEB_ORIGIN` from `.env` (or pass `FIBE_GITEA_WEB_ORIGIN=off` to the official Enterprise installer), remove the reverse-proxy route, and recreate the stack. To use an external Gitea server instead of the bundled container in the official Compose kit, set `FIBE_GITEA_MODE=external` (default `auto` preserves existing saved Gitea settings on upgrade).

### Safe upgrades

Pending PostgreSQL schema migrations require exclusive database access. Export PostgreSQL and back up S3/SeaweedFS together with both Gitea volumes (`gitea-data` and `gitea-credential`), `.env`, and the `installation` volume, then upgrade cleanly in one command:

```sh
curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise --upgrade
```

`--upgrade` drains and stops `worker` before stopping `api`, updates `FIBE_IMAGE` in `.env` while keeping all credentials and `compose.yaml` intact, pulls the new image, runs migrations via `setup`, and restarts serving replicas. An application image refresh alone does not add new containers to an older manual Compose installation; on installations enrolled with `--automatic-updates`, Host updater `1.1.0` and later can adopt new signed private services such as bundled Gitea automatically (see [Self-hosted operation](/concepts/self-hosted/#automatic-updates)). See [Data Backup](/advanced/backup/#back-up-an-enterprise-installation) for full backup, restore, and logical workspace transfer CLI steps.

## Next steps

- [Launch a first Playground and Agent](/getting-started/first-playground-and-agent/): connect a Host and launch a first Compose workload.
- [Enterprise guide](/enterprise/): set up Teams, the Library, Bazaar, scheduled and Git-triggered Tasks, ENV packs, Secret Vault, and Audit Logs.
