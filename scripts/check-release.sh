#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."
node scripts/build.mjs --check --full

# Validate the files Obsidian will download, and optionally the release tag.
python3 - "${1:-}" <<'PY'
import json
import re
import sys
from pathlib import Path

manifest = json.loads(Path("manifest.json").read_text(encoding="utf-8"))
for field in ("name", "version", "minAppVersion", "author"):
    if not isinstance(manifest.get(field), str) or not manifest[field].strip():
        raise SystemExit(f"Missing or invalid manifest field: {field}")

version = manifest["version"]
for field in ("version", "minAppVersion"):
    if not re.fullmatch(r"(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)", manifest[field]):
        raise SystemExit(f"Invalid semantic version: {field}")

css = Path("theme.css").read_text(encoding="utf-8")
header = re.match(r"\s*/\*([\s\S]*?)\*/", css)
if not header or not re.search(rf"(?m)^\s*Version:\s*{re.escape(version)}\s*$", header.group(1)):
    raise SystemExit("theme.css header and manifest.json versions must match")
if not css[header.end():].strip():
    raise SystemExit("Theme CSS is empty")

if sys.argv[1] and sys.argv[1] != version:
    raise SystemExit(f"Release tag must match manifest version exactly: {version}")
print(f"Validated {manifest['name']} {version}")
PY

bash -n scripts/install.sh
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for mode in copy symlink; do
  mkdir "$tmp/$mode"
  bash scripts/install.sh "--$mode" "$tmp/$mode"
  target="$tmp/$mode/.obsidian/themes/VS Code Modern Islands"
  for file in manifest.json theme.css; do
    cmp "$file" "$target/$file"
    if [[ "$mode" == symlink ]]; then
      test -L "$target/$file"
    else
      test ! -L "$target/$file"
    fi
  done
done
