#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
BRAND_DIR="$ROOT_DIR/public/assets/brand"

rsvg-convert -w 512 -h 512 "$BRAND_DIR/logo-mark.svg" > "$BRAND_DIR/logo-mark.png"
rsvg-convert -w 512 -h 512 "$BRAND_DIR/favicon.svg" > "$BRAND_DIR/favicon.png"
rsvg-convert -w 180 -h 180 "$BRAND_DIR/logo-mark.svg" > "$BRAND_DIR/apple-touch-icon.png"
rsvg-convert -w 832 -h 224 "$BRAND_DIR/logo-wordmark.svg" > "$BRAND_DIR/logo-wordmark.png"
rsvg-convert -w 1200 -h 630 "$BRAND_DIR/social-card.svg" > "$BRAND_DIR/social-card.png"
magick "$BRAND_DIR/favicon.png" -define icon:auto-resize=16,32,48 "$BRAND_DIR/favicon.ico"
