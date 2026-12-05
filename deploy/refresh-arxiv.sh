#!/usr/bin/env bash
set -euo pipefail

SOURCE_URL="https://raw.githubusercontent.com/GAODUMACHINE/HuTuoHermit20-Personal-Web-2026/main/assets/data/arxiv.json"
TARGET_DIR="/var/www/hutuohermit20.top/assets/data"
TARGET_FILE="${TARGET_DIR}/arxiv.json"
TEMP_FILE="$(mktemp)"
TARGET_TEMP="${TARGET_FILE}.tmp"

cleanup() {
  rm -f "$TEMP_FILE" "$TARGET_TEMP"
}
trap cleanup EXIT

curl --fail --silent --show-error --location \
  --retry 3 --retry-delay 10 --max-time 45 \
  "$SOURCE_URL" --output "$TEMP_FILE"

python3 -m json.tool "$TEMP_FILE" >/dev/null
install -m 0644 "$TEMP_FILE" "$TARGET_TEMP"
chown www-data:www-data "$TARGET_TEMP"
mv "$TARGET_TEMP" "$TARGET_FILE"
