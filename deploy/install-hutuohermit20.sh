#!/usr/bin/env bash
set -euo pipefail

DOMAIN="hutuohermit20.top"
SITE_ROOT="/var/www/${DOMAIN}"
ARCHIVE="${1:-/tmp/hutuohermit20-static.zip}"
CONFIG="${2:-/tmp/nginx-${DOMAIN}.conf}"
NGINX_SITE="/etc/nginx/sites-available/${DOMAIN}"
NGINX_LINK="/etc/nginx/sites-enabled/${DOMAIN}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"

if [[ "${EUID}" -ne 0 ]]; then
  exec sudo bash "$0" "$@"
fi

for file in "$ARCHIVE" "$CONFIG"; do
  if [[ ! -f "$file" ]]; then
    echo "Missing required file: $file" >&2
    exit 1
  fi
done

if ! command -v nginx >/dev/null 2>&1 || ! command -v unzip >/dev/null 2>&1; then
  apt-get update
  DEBIAN_FRONTEND=noninteractive apt-get install -y nginx unzip
fi

if [[ -f "$NGINX_SITE" ]]; then
  cp "$NGINX_SITE" "${NGINX_SITE}.${TIMESTAMP}.bak"
fi

install -d -m 0755 "$SITE_ROOT"
CONTENT_FILE="${SITE_ROOT}/assets/data/content.json"
DATA_DIR="${SITE_ROOT}/assets/data"
UPLOADS_DIR="${SITE_ROOT}/assets/uploads"
CONTENT_BACKUP="$(mktemp)"
trap 'rm -f "$CONTENT_BACKUP"' EXIT
if [[ -f "$CONTENT_FILE" ]]; then
  cp "$CONTENT_FILE" "$CONTENT_BACKUP"
  CONTENT_UID="$(stat -c '%u' "$CONTENT_FILE")"
  CONTENT_GID="$(stat -c '%g' "$CONTENT_FILE")"
  CONTENT_MODE="$(stat -c '%a' "$CONTENT_FILE")"
fi
if [[ -d "$DATA_DIR" ]]; then
  DATA_UID="$(stat -c '%u' "$DATA_DIR")"
  DATA_GID="$(stat -c '%g' "$DATA_DIR")"
  DATA_MODE="$(stat -c '%a' "$DATA_DIR")"
fi
if [[ -d "$UPLOADS_DIR" ]]; then
  UPLOADS_UID="$(stat -c '%u' "$UPLOADS_DIR")"
  UPLOADS_GID="$(stat -c '%g' "$UPLOADS_DIR")"
  UPLOADS_MODE="$(stat -c '%a' "$UPLOADS_DIR")"
fi
set +e
unzip -o "$ARCHIVE" -d "$SITE_ROOT"
UNZIP_STATUS=$?
set -e

# PowerShell-created ZIPs can trigger a benign path-separator warning with exit 1.
if [[ "$UNZIP_STATUS" -gt 1 ]]; then
  echo "Unzip failed with status ${UNZIP_STATUS}." >&2
  exit "$UNZIP_STATUS"
fi

for required in index.html 404.html assets/styles.css assets/site.js; do
  if [[ ! -f "${SITE_ROOT}/${required}" ]]; then
    echo "Deployment archive is incomplete: missing ${required}" >&2
    exit 1
  fi
done

chown -R www-data:www-data "$SITE_ROOT"

# Server-side publishing owns this file. A static code deploy must not replace it.
if [[ -s "$CONTENT_BACKUP" ]]; then
  install -m 0664 "$CONTENT_BACKUP" "$CONTENT_FILE"
  chown "${CONTENT_UID}:${CONTENT_GID}" "$CONTENT_FILE"
  chmod "$CONTENT_MODE" "$CONTENT_FILE"
fi
if [[ -d "$DATA_DIR" && -n "${DATA_UID:-}" ]]; then
  chown "${DATA_UID}:${DATA_GID}" "$DATA_DIR"
  chmod "$DATA_MODE" "$DATA_DIR"
fi
if [[ -d "$UPLOADS_DIR" && -n "${UPLOADS_UID:-}" ]]; then
  chown "${UPLOADS_UID}:${UPLOADS_GID}" "$UPLOADS_DIR"
  chmod "$UPLOADS_MODE" "$UPLOADS_DIR"
fi

install -m 0644 "$CONFIG" "$NGINX_SITE"
ln -sfn "$NGINX_SITE" "$NGINX_LINK"

nginx -t
systemctl reload nginx

echo
echo "Site files: $SITE_ROOT"
echo "Nginx vhost: $NGINX_SITE"
echo "HTTP URL: http://${DOMAIN}"
echo
echo "If DNS points here and HTTP works, enable HTTPS with:"
echo "  sudo certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}"
