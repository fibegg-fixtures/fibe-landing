---
name: recipe-ports-to-expose
description: Use to convert Compose `ports:` declarations into `fibe.gg/port` and `fibe.gg/visibility` labels for public or internal HTTP routing through Traefik.
---

# Recipe: `ports:` to `fibe.gg/port`

Compose `ports:` binds a container port to a Host port. On Fibe, user-facing HTTP routing goes through Traefik using `fibe.gg/port` and `fibe.gg/visibility`. Fibe strips raw `ports:` bindings automatically with a warning unless `x-fibe.gg.metadata.preserve_ports: true` is set.

## Mapping

| Compose `ports:` entry | Container port | Fibe labels |
|---|---|---|
| `- "3000:3000"` | `3000` | `fibe.gg/port: 3000` + `fibe.gg/visibility: external` |
| `- "8080:80"` | `80` | `fibe.gg/port: 80` + `fibe.gg/visibility: external` |
| `- "5173"` | `5173` | `fibe.gg/port: 5173` + `fibe.gg/visibility: external` |
| `- "127.0.0.1:8000:8000"` (loopback-only) | `8000` | Omit the route for Compose-only access. Choose `internal` only if a reachable HTTPS route with Basic Auth is intended. |
| `- "9000:9000"` (admin console) | `9000` | `fibe.gg/port: 9000` + `fibe.gg/visibility: internal` |

The `internal` setting still publishes a route through Traefik. It does not preserve a loopback-only binding.

Always set `fibe.gg/port` to the **container** port (the right-hand number in `host:container`, or the only number when bare). Fibe manages Host ports and routes HTTPS through Traefik; host ports are not published directly unless `x-fibe.gg.metadata.preserve_ports: true` is enabled.

## Step-by-step

1. **Identify the container port** from the rightmost segment of each `ports:` entry.
2. **Choose visibility**:
   - Public web traffic → `fibe.gg/visibility: external` (default when `fibe.gg/port` is set).
   - Admin or staff dashboards → `fibe.gg/visibility: internal` (protected by Basic Auth by default or optional Enterprise single sign-on).
   - Internal infrastructure (databases, queues, caches) → omit `fibe.gg/port` completely and remove `ports:`.
3. **Add `fibe.gg/port` and `fibe.gg/visibility`** under `labels:` on the service.
4. **Decide whether to keep `ports:`**:
   - Remove `ports:` for clean, warning-free templates.
   - Keep `ports:` only if the same file must also run locally via `docker compose up` (Fibe strips it by default with a warning).
   - Set `x-fibe.gg.metadata.preserve_ports: true` only when raw Docker host bindings are genuinely required on the Host.
5. **Set `fibe.gg/subdomain`** if you want a custom hostname instead of the service name (see [recipe-add-subdomain](recipe-add-subdomain.md)).
6. **Bind the app to `0.0.0.0`** inside the container (see [decide-exposure-strategy](decide-exposure-strategy.md)).

## Before and after

### Public web service

```yaml
# BEFORE
services:
  web:
    image: ghcr.io/owner/app:latest
    ports:
      - "3000:3000"
```

```yaml
# AFTER
services:
  web:
    image: ghcr.io/owner/app:latest
    labels:
      fibe.gg/port: 3000
      fibe.gg/visibility: external
```

### Multiple ports on one service

`fibe.gg/port` routes one HTTP port per service. If a container exposes both an HTTP API and a metrics port, route only the user-facing port—other containers on the Compose network can still reach the second port directly (or split into two services if both require public URLs):

```yaml
# BEFORE
services:
  app:
    image: my-app
    ports:
      - "8080:8080"   # HTTP
      - "9090:9090"   # metrics
```

```yaml
# AFTER — route only HTTP
services:
  app:
    image: my-app
    labels:
      fibe.gg/port: 8080
      fibe.gg/visibility: external
```

Other services in the Playground can still connect to `app:9090`.

### Internal admin UI

Use this conversion only if you want to make the admin UI reachable through the proxy. The application still needs its own login.

```yaml
# BEFORE
services:
  pgadmin:
    image: dpage/pgadmin4:latest
    ports:
      - "127.0.0.1:5050:80"
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@example.com
```

```yaml
# AFTER
services:
  pgadmin:
    image: dpage/pgadmin4:latest
    labels:
      fibe.gg/port: 80
      fibe.gg/visibility: internal
      fibe.gg/subdomain: pgadmin
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@example.com
      PGADMIN_DEFAULT_PASSWORD: placeholder

x-fibe.gg:
  variables:
    ADMIN_PASSWORD:
      name: "Initial pgAdmin password"
      required: true
      random: true
      path: services.pgadmin.environment.PGADMIN_DEFAULT_PASSWORD
```

For the proxy login, open **HTTP Basic Auth (internal)** on the Playground. The username is `playground`. Use **Show** or **Copy** for the password. The separate pgAdmin login uses the email and initial password above. Launch displays that generated value in plain text.

### Database or cache (do not expose publicly)

```yaml
# BEFORE
services:
  db:
    image: postgres:17
    ports:
      - "5432:5432"
```

```yaml
# AFTER
services:
  db:
    image: postgres:17
    # no ports and no fibe.gg/port — reachable as "db:5432" inside the Compose network
```

Services inside the Playground connect to Postgres at `db:5432`. For interactive `psql` access, an authorized Host operator can use SSH and run `docker compose exec db psql -U postgres` in the correct Compose project. The MCP tool `fibe_playgrounds_debug` provides read-only diagnostics.

## Variable-driven port

```yaml
services:
  web:
    image: ghcr.io/owner/app:latest
    labels:
      fibe.gg/port: "3000"
      fibe.gg/visibility: external

x-fibe.gg:
  variables:
    PORT:
      name: "Container port"
      required: true
      default: "3000"
      validation: "/^[0-9]+$/"
      path: services.web.labels.fibe.gg/port
```

See [recipe-whole-node-paths](recipe-whole-node-paths.md).

## Pitfalls

- **Leaving `ports:` without `preserve_ports: true`**: Fibe strips raw `ports:` with a validation warning and routes via `fibe.gg/port`. Remove `ports:` if you do not need local `docker compose up` parity.
- **Enabling `preserve_ports: true` casually**: binds raw Host ports, reduces portability, and fails validation if any range includes reserved ports `80` or `443`.
- **Combining `ports:` + `preserve_ports: true` + `fibe.gg/zerodowntime: "true"`**: rejected by validation (`zerodowntime services cannot have 'ports'`).
- **Pointing `fibe.gg/port` at the wrong container port**: Traefik forwards traffic, but the container refuses connections. Verify the listening port inside the container.
- **Binding only to `127.0.0.1` inside the container**: Traefik connects from outside the container namespace; listen on `0.0.0.0` (see [decide-exposure-strategy](decide-exposure-strategy.md)).

## Related skills

[decide-exposure-strategy](decide-exposure-strategy.md), [recipe-add-subdomain](recipe-add-subdomain.md), [recipe-add-path-rule](recipe-add-path-rule.md), [recipe-strip-incompatible-keys](recipe-strip-incompatible-keys.md), [recipe-inline-variables](recipe-inline-variables.md), [reference-fibe-labels](reference-fibe-labels.md).
