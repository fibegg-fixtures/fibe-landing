#!/bin/sh
# Self-hosted Docker Compose installer for Fibe Community and Fibe Enterprise.
# Inspect anytime at https://fibe.gg/install.sh
#
# Examples:
#   curl -fsSL https://fibe.gg/install.sh | sh
#   curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise
#   curl -fsSL https://fibe.gg/install.sh | sh -s -- --origin https://fibe.example.com
#   curl -fsSL https://fibe.gg/install.sh | sh -s -- enterprise --init-only
set -eu

EDITION="community"
DIR=""
ORIGIN=""
BIND=""
PORT=""
TAG=""
INIT_ONLY=0
UPGRADE=0
TOKEN_ONLY=0
BASE_URL="${FIBE_INSTALL_BASE_URL:-https://fibe.gg/install}"

usage() {
  cat <<'EOF'
Usage: install.sh [community|enterprise] [options]

Options:
  --origin URL    Exact browser URL used to reach Fibe (default: http://127.0.0.1:8080)
  --port PORT     Local HTTP port to publish (default: 8080)
  --bind ADDR     Local bind address (default: 127.0.0.1, or 0.0.0.0 for LAN HTTP origins)
  --dir PATH      Installation directory (default: ~/fibe-<edition>)
  --tag VERSION   Pin a specific Docker Hub release tag instead of resolving the newest
  --init-only     Write compose.yaml and .env without starting containers
  --upgrade       Update FIBE_IMAGE in .env to the newest release and restart cleanly
  --token         Print a fresh one-time setup token for an existing installation
  -h, --help      Show this help
EOF
}

fail() {
  printf 'fibe install: %s\n' "$1" >&2
  exit 1
}

need_cmd() {
  command -v "$1" >/dev/null 2>&1 || fail "missing required command: $1"
}

gen_hex() {
  od -An -N"$1" -tx1 /dev/urandom | tr -d ' \n'
}

resolve_latest_tag() {
  repo="$1"
  tags_json="$(curl -fsSL "https://hub.docker.com/v2/repositories/${repo}/tags?page_size=25")" \
    || fail "could not query Docker Hub tags for ${repo}"
  tag="$(printf '%s' "$tags_json" | grep -oE '"name":[[:space:]]*"[0-9]+\.[0-9]+\.[0-9]+"' | cut -d'"' -f4 | sort -t. -k1,1n -k2,2n -k3,3n | tail -n 1 || true)"
  [ -n "$tag" ] || fail "could not resolve a release tag for ${repo}"
  printf '%s' "$tag"
}

validate_tag() {
  case "$1" in
    *[!0-9A-Za-z._-]*|'') fail "invalid image tag: $1" ;;
  esac
}

read_env_var() {
  key="$1"
  file="$2"
  [ -f "$file" ] || return 0
  awk -F= -v k="$key" '$1 == k { sub(/^[^=]*=/, ""); print; exit }' "$file"
}

while [ $# -gt 0 ]; do
  case "$1" in
    community|enterprise) EDITION="$1" ;;
    --origin) [ $# -ge 2 ] || fail "--origin requires a value"; ORIGIN="$2"; shift ;;
    --port) [ $# -ge 2 ] || fail "--port requires a value"; PORT="$2"; shift ;;
    --bind) [ $# -ge 2 ] || fail "--bind requires a value"; BIND="$2"; shift ;;
    --dir) [ $# -ge 2 ] || fail "--dir requires a value"; DIR="$2"; shift ;;
    --tag) [ $# -ge 2 ] || fail "--tag requires a value"; TAG="$2"; shift ;;
    --init-only) INIT_ONLY=1 ;;
    --upgrade) UPGRADE=1 ;;
    --token) TOKEN_ONLY=1 ;;
    -h|--help) usage; exit 0 ;;
    *) fail "unknown option: $1 (run with --help)" ;;
  esac
  shift
done

need_cmd curl
need_cmd docker
docker compose version >/dev/null 2>&1 || fail "Docker Compose plugin is required (docker compose version failed)"

if [ -z "$DIR" ]; then
  DIR="${HOME}/fibe-${EDITION}"
fi

REPO="viktorvsk/fibe-${EDITION}"
COMPOSE_URL="${BASE_URL}/${EDITION}/compose.yaml"

print_token() {
  if [ "$EDITION" = "community" ]; then
    docker compose exec -T -e RUST_LOG=off fibe fibe-community setup token
  else
    docker compose --progress=quiet run --rm --no-deps -T -e RUST_LOG=off --entrypoint /usr/local/bin/fibe-enterprise setup setup token
  fi
}

if [ "$TOKEN_ONLY" -eq 1 ]; then
  [ -f "${DIR}/compose.yaml" ] || fail "no installation found in ${DIR}"
  cd "$DIR"
  print_token
  exit 0
fi

mkdir -p "$DIR"
cd "$DIR"

if [ -n "$TAG" ]; then
  validate_tag "$TAG"
else
  printf 'Resolving newest Fibe %s release from Docker Hub...\n' "$EDITION"
  TAG="$(resolve_latest_tag "$REPO")"
fi
IMAGE="docker.io/${REPO}:${TAG}"

if [ "$UPGRADE" -eq 1 ]; then
  [ -f ".env" ] || fail "no .env found in ${DIR}; run without --upgrade for first install"
  [ -f "compose.yaml" ] || curl -fsSL "$COMPOSE_URL" -o compose.yaml
  tmp_env="$(mktemp "${DIR}/.env.XXXXXX")"
  chmod 600 "$tmp_env"
  awk -v img="FIBE_IMAGE=${IMAGE}" '
    BEGIN { updated = 0 }
    /^FIBE_IMAGE=/ { print img; updated = 1; next }
    { print }
    END { if (!updated) print img }
  ' .env > "$tmp_env"
  mv -f "$tmp_env" .env
  chmod 600 .env
  printf 'Updated FIBE_IMAGE to %s\n' "$IMAGE"
  if [ "$EDITION" = "community" ]; then
    docker compose stop fibe || true
  else
    docker compose stop api worker || true
  fi
  docker compose pull
  docker compose up -d
  printf 'Fibe %s upgraded to %s.\n' "$EDITION" "$TAG"
  exit 0
fi

# Resolve origin, port, and bind defaults cleanly.
if [ -z "$PORT" ]; then
  case "$ORIGIN" in
    http://*)
      extracted_port="$(printf '%s' "$ORIGIN" | sed -nE 's#^http://[^/:]+:([0-9]+).*#\1#p')"
      PORT="${extracted_port:-8080}"
      ;;
    *)
      PORT="8080"
      ;;
  esac
fi

if [ -z "$ORIGIN" ]; then
  ORIGIN="http://127.0.0.1:${PORT}"
fi

if [ -z "$BIND" ]; then
  case "$ORIGIN" in
    http://127.0.0.1:*|http://127.0.0.1|http://localhost:*|http://localhost|https://*)
      BIND="127.0.0.1"
      ;;
    http://*)
      BIND="0.0.0.0"
      ;;
    *)
      BIND="127.0.0.1"
      ;;
  esac
fi

if [ ! -f "compose.yaml" ]; then
  printf 'Downloading compose.yaml to %s...\n' "${DIR}/compose.yaml"
  curl -fsSL "$COMPOSE_URL" -o compose.yaml
fi

if [ ! -f ".env" ]; then
  printf 'Writing %s...\n' "${DIR}/.env"
  (
    umask 077
    if [ "$EDITION" = "community" ]; then
      cat <<EOF > .env
FIBE_IMAGE=${IMAGE}
FIBE_PUBLIC_ORIGIN=${ORIGIN}
FIBE_HTTP_BIND=${BIND}
FIBE_HTTP_PORT=${PORT}
EOF
    else
      cat <<EOF > .env
FIBE_IMAGE=${IMAGE}
FIBE_PUBLIC_ORIGIN=${ORIGIN}
FIBE_HTTP_BIND=${BIND}
FIBE_HTTP_PORT=${PORT}
POSTGRES_PASSWORD=$(gen_hex 32)
REDIS_PASSWORD=$(gen_hex 32)
S3_ACCESS_KEY_ID=$(gen_hex 16)
S3_SECRET_ACCESS_KEY=$(gen_hex 32)
EOF
    fi
    chmod 600 .env
  )
else
  printf 'Keeping existing %s (credentials preserved).\n' "${DIR}/.env"
fi

if [ "$INIT_ONLY" -eq 1 ]; then
  printf '\nPrepared Fibe %s (%s) in %s.\n' "$EDITION" "$TAG" "$DIR"
  printf 'Review compose.yaml and .env, then start with:\n  cd %s && docker compose up -d\n' "$DIR"
  exit 0
fi

printf 'Starting Fibe %s (%s)...\n' "$EDITION" "$TAG"
docker compose up -d

ENV_ORIGIN="$(read_env_var FIBE_PUBLIC_ORIGIN .env)"
ENV_BIND="$(read_env_var FIBE_HTTP_BIND .env)"
ENV_PORT="$(read_env_var FIBE_HTTP_PORT .env)"
ENV_ORIGIN="${ENV_ORIGIN:-$ORIGIN}"
ENV_BIND="${ENV_BIND:-$BIND}"
ENV_PORT="${ENV_PORT:-$PORT}"

PROBE_HOST="$ENV_BIND"
case "$PROBE_HOST" in
  ''|0.0.0.0|::) PROBE_HOST="127.0.0.1" ;;
esac
HEALTH_URL="http://${PROBE_HOST}:${ENV_PORT}/health/ready"

printf 'Waiting for Fibe to become ready at %s...\n' "$HEALTH_URL"
MAX_WAIT=120
if [ "$EDITION" = "enterprise" ]; then
  MAX_WAIT=180
fi
ELAPSED=0
while [ "$ELAPSED" -lt "$MAX_WAIT" ]; do
  if curl -fsS -o /dev/null "$HEALTH_URL" 2>/dev/null; then
    break
  fi
  sleep 2
  ELAPSED=$((ELAPSED + 2))
done
curl -fsS -o /dev/null "$HEALTH_URL" 2>/dev/null \
  || fail "Fibe did not become ready within ${MAX_WAIT}s; inspect logs with: cd ${DIR} && docker compose logs"

TOKEN="$(print_token || true)"

printf '\nFibe %s is running!\n' "$EDITION"
printf '  Setup URL:  %s/setup\n' "${ENV_ORIGIN%/}"
if [ -n "$TOKEN" ]; then
  printf '  Setup token: %s\n' "$TOKEN"
else
  printf '  Setup token: run again with --token once ready\n'
fi
printf '  Directory:  %s\n' "$DIR"
if [ "$EDITION" = "enterprise" ]; then
  printf '\nNext: open %s/setup to create the admin account, then activate your license in Admin -> Installation -> License.\n' "${ENV_ORIGIN%/}"
fi
