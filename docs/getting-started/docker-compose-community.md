---
title: Deploy Fibe Community with Docker Compose
description: Minimal, copy-paste Docker and Docker Compose setup for self-hosted Fibe Community—single container with built-in SQLite storage, one-command start, HTTPS proxy, and safe upgrades.
slug: /getting-started/docker-compose-community
sidebar_position: 2
sidebar_label: Docker Compose (Community)
image: /img/og/getting-started-docker-compose-community.png
keywords: [Fibe Community, Docker, Docker Compose, self-hosted, SQLite, install, setup token, reverse proxy, HTTPS]
---

Fibe Community runs in **one container** (`viktorvsk/fibe-community`) with built-in SQLite and local storage under `/data`—no external database, Redis, or license key required. Images are public multi-architecture (`linux/amd64`, `linux/arm64`) builds on Docker Hub.

## Prerequisites

- Docker Engine with the Docker Compose plugin (`docker compose version`).
- Port `8080` available locally (or ports `80` and `443` if fronting Fibe with a reverse proxy).

## 1. Quick start

Run one command to create `~/fibe-community`, pull the newest Community release, start the container, and print your one-time setup token:

```sh
curl -fsSL https://fibe.gg/install.sh | sh
```

Open the printed **`Setup URL`** (`http://127.0.0.1:8080/setup`), enter the printed setup token, and create your administrator account.

### Deploying behind HTTPS or on a LAN?

Pass `--origin` with the exact browser URL you will use:

```sh
# Production behind an HTTPS reverse proxy (binds to 127.0.0.1:8080)
curl -fsSL https://fibe.gg/install.sh | sh -s -- --origin https://fibe.example.com

# LAN trial without HTTPS (binds to 0.0.0.0:8080)
curl -fsSL https://fibe.gg/install.sh | sh -s -- --origin http://192.168.1.20:8080
```

## 2. Run directly with Docker (no script)

Prefer not to pipe a script to `sh`? Start Fibe Community in a single `docker run` command and print your setup token:

```sh
docker run -d --name fibe --restart unless-stopped \
  -p 127.0.0.1:8080:8080 \
  -v fibe_data:/data \
  -e FIBE_PUBLIC_ORIGIN=http://127.0.0.1:8080 \
  viktorvsk/fibe-community

docker exec fibe fibe-community setup token
```

### Or use a self-contained `compose.yaml`

Save [compose.yaml](pathname:///install/community/compose.yaml) (no `.env` file required for local `http://127.0.0.1:8080`), then run `docker compose up -d`:

```yaml title="compose.yaml"
services:
  fibe:
    image: ${FIBE_IMAGE:-docker.io/viktorvsk/fibe-community:latest}
    environment:
      FIBE_PUBLIC_ORIGIN: ${FIBE_PUBLIC_ORIGIN:-http://127.0.0.1:8080}
    volumes:
      - data:/data
    ports:
      - ${FIBE_HTTP_BIND:-127.0.0.1}:${FIBE_HTTP_PORT:-8080}:8080
    restart: unless-stopped
    stop_grace_period: 45s

volumes:
  data: {}
```

```sh
docker compose up -d
docker compose exec fibe fibe-community setup token
```

:::note[Why `FIBE_PUBLIC_ORIGIN` matters]

Fibe uses `FIBE_PUBLIC_ORIGIN` for CSRF checks, session cookies, passkeys, and OpenID Connect callback URLs (`/identity/oidc/<id>/callback`). Match it to the exact scheme, host, and port in your browser address bar, then restart with `docker compose up -d`.

:::

## 3. Enable HTTPS in production

Terminate TLS in front of `127.0.0.1:8080` with any reverse proxy (Caddy, Traefik, or Nginx). If clients connect to the built-in hosted `/mcp` endpoint, disable response buffering on `/mcp` (for example `flush_interval -1` in Caddy or `proxy_buffering off;` in Nginx) and forward `Authorization` and `Accept` headers untouched. A minimal [Caddy](https://caddyserver.com/) configuration with automatic Let's Encrypt certificates:

```text title="/etc/caddy/Caddyfile"
fibe.example.com {
  reverse_proxy 127.0.0.1:8080 {
    flush_interval -1
  }
}
```

:::tip[Want automatic HTTPS, This server, and unattended updates?]

Installing via [Fibe Hosts + Fibe Agents](/getting-started/hosts-and-agents/) configures Traefik TLS, prepares the machine for the **This server** Host switch, and enrolls automatic signed updates (**Admin → Updates**).

:::

## 4. Back up and upgrade

SQLite, encryption keys, installation identity, and local blobs all live in the `data` volume. Take a stopped backup before upgrading because migrations move forward only:

```sh
cd ~/fibe-community
docker compose stop fibe
docker compose run --rm --entrypoint sh fibe -c 'tar -czf - -C /data .' > fibe-community-backup-$(date -u +%Y%m%d).tar.gz
curl -fsSL https://fibe.gg/install.sh | sh -s -- --upgrade
```

If you deployed with `compose.yaml` without `install.sh`, replace the last line with `docker compose pull && docker compose up -d`. See [Data Backup](/advanced/backup/#back-up-a-community-installation) for full restore steps.

## Next steps

- [Launch a first Playground and Agent](/getting-started/first-playground-and-agent/): connect a Linux Docker Host via **Hosts → Autoconnect** and deploy a Compose app.
- [CLI & AI assistants](/getting-started/cli-and-ai-assistants/): connect the `fibe` CLI or MCP server to the new installation.
- [Community guide](/community/): full reference for Hosts, Specs, Repositories, Playgrounds, and Agents.
