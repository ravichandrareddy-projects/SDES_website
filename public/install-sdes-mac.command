#!/usr/bin/env bash
set -euo pipefail

echo "=================================================="
echo "  SDES V3 — macOS Installer"
echo "=================================================="

if [ "$(uname -s)" != "Darwin" ]; then
  echo "This installer is for macOS only."
  exit 1
fi

BASE_URL="${SDES_SITE_URL:-https://raw.githubusercontent.com/ravichandrareddy-projects/SDES_website/main/public}"
DMG_URL="$BASE_URL/SDES_V3_macos.dmg"
TMP_DIR="$(mktemp -d)"
MOUNT_DIR=""

cleanup() {
  if [ -n "$MOUNT_DIR" ] && [ -d "$MOUNT_DIR" ]; then
    hdiutil detach "$MOUNT_DIR" -quiet || true
  fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

# 1. Preferred path: install prebuilt SDES_V3_macos.dmg if hosted
echo "[1/3] Checking for prebuilt macOS package..."
if curl -fsSL "$DMG_URL" -o "$TMP_DIR/SDES_V3.dmg" 2>/dev/null; then
  echo "[2/3] Mounting SDES_V3.dmg..."
  MOUNT_DIR="$(hdiutil attach "$TMP_DIR/SDES_V3.dmg" -nobrowse | awk 'END{print $NF}')"
  APP_BUNDLE="$(find "$MOUNT_DIR" -maxdepth 2 -name "*.app" | head -n 1)"
  if [ -n "$APP_BUNDLE" ] && [ -d "$APP_BUNDLE" ]; then
    echo "[3/3] Installing into /Applications..."
    rm -rf "/Applications/SDES V3.app"
    ditto "$APP_BUNDLE" "/Applications/SDES V3.app"
    echo "Done! Launching SDES V3..."
    open "/Applications/SDES V3.app"
    exit 0
  fi
fi

# 2. Local build fallback (when run inside a local desktop workspace folder)
BUILD_DIR="${SDES_LOCAL_DIR:-}"
if [ -z "$BUILD_DIR" ] && [ -f "./src-tauri/tauri.conf.json" ]; then
  BUILD_DIR="$(pwd)"
elif [ -z "$BUILD_DIR" ] && [ -f "$HOME/sdes/src-tauri/tauri.conf.json" ]; then
  BUILD_DIR="$HOME/sdes"
fi

if [ -z "$BUILD_DIR" ]; then
  echo "Prebuilt SDES_V3_macos.dmg is not published yet on this site."
  echo "Run this installer once SDES_V3_macos.dmg is uploaded, or set SDES_LOCAL_DIR to a local project directory."
  exit 1
fi

if ! xcode-select -p >/dev/null 2>&1; then
  echo "Installing Xcode Command Line Tools..."
  xcode-select --install || true
  echo "Finish the Xcode prompt, then re-run this installer."
  exit 1
fi

if ! command -v brew >/dev/null 2>&1; then
  [ -x /opt/homebrew/bin/brew ] && eval "$(/opt/homebrew/bin/brew shellenv)"
  [ -x /usr/local/bin/brew ] && eval "$(/usr/local/bin/brew shellenv)"
fi
if ! command -v node >/dev/null 2>&1; then
  echo "Installing Node.js..."
  brew install node
fi
if ! command -v pnpm >/dev/null 2>&1; then
  npm install -g pnpm
fi
if ! command -v cargo >/dev/null 2>&1 && [ -f "$HOME/.cargo/env" ]; then
  # shellcheck disable=SC1091
  source "$HOME/.cargo/env"
fi

cd "$BUILD_DIR"
echo "[2/3] Building SDES V3.app..."
pnpm install
pnpm tauri build

APP_SRC="$BUILD_DIR/src-tauri/target/release/bundle/macos/SDES V3.app"
if [ -d "$APP_SRC" ]; then
  echo "[3/3] Installing SDES V3.app into /Applications..."
  rm -rf "/Applications/SDES V3.app"
  ditto "$APP_SRC" "/Applications/SDES V3.app"
  echo "Done! Launching SDES V3..."
  open "/Applications/SDES V3.app"
else
  echo "Build finished! Check: $BUILD_DIR/src-tauri/target/release/bundle/"
fi
