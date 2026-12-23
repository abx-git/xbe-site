#!/usr/bin/env bash
# Renders the book and copies Quarto's Mermaid runtime into site_libs (required for ```mermaid in .md).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
QUARTO_BIN="$(command -v quarto)"
QUARTO_SHARE="$(dirname "$(dirname "$(readlink -f "$QUARTO_BIN" 2>/dev/null || echo "$QUARTO_BIN")")")/share"
MERMAID_SRC="$QUARTO_SHARE/formats/html/mermaid"
OUT_LIB="$ROOT/../../public/legacy-migration/site_libs/quarto-diagram"

cd "$ROOT"
quarto render

mkdir -p "$OUT_LIB"
cp "$MERMAID_SRC/mermaid.min.js" "$MERMAID_SRC/mermaid-init.js" "$MERMAID_SRC/mermaid.css" "$OUT_LIB/"

# Quarto rewrites include-* URLs per page; root-absolute paths work on all chapters.
HTML_ROOT="$ROOT/../../public/legacy-migration"
while IFS= read -r -d '' page; do
  sed -i \
    -e 's|href="[^"]*quarto-diagram/mermaid.css"|href="/legacy-migration/site_libs/quarto-diagram/mermaid.css"|g' \
    -e 's|src="[^"]*quarto-diagram/mermaid.min.js"|src="/legacy-migration/site_libs/quarto-diagram/mermaid.min.js"|g' \
    -e 's|src="[^"]*quarto-diagram/mermaid-init.js"|src="/legacy-migration/site_libs/quarto-diagram/mermaid-init.js"|g' \
    "$page"
done < <(find "$HTML_ROOT" -name '*.html' -print0)