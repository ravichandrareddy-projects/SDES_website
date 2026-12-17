#!/usr/bin/env bash
set -euo pipefail

echo "=================================================="
echo "  SDES V3 — macOS 1-Click Build & Install"
echo "=================================================="

if [ "$(uname -s)" != "Darwin" ]; then
  echo "This installer is for macOS only."
  exit 1
fi

# 1. Xcode Command Line Tools
if ! xcode-select -p >/dev/null 2>&1; then
  echo "[1/5] Installing Xcode Command Line Tools..."
  xcode-select --install || true
  echo "Please finish the Xcode Command Line Tools prompt, then re-run this installer."
  exit 1
fi

# 2. Homebrew (optional helper for Node)
if ! command -v brew >/dev/null 2>&1 && [ -x /opt/homebrew/bin/brew ]; then
  eval "$(/opt/homebrew/bin/brew shellenv)"
elif ! command -v brew >/dev/null 2>&1 && [ -x /usr/local/bin/brew ]; then
  eval "$(/usr/local/bin/brew shellenv)"
fi

# 3. Node.js & pnpm
if ! command -v node >/dev/null 2>&1; then
  echo "[2/5] Installing Node.js via Homebrew..."
  if ! command -v brew >/dev/null 2>&1; then
    echo "Homebrew not found. Installing Homebrew first..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    [ -x /opt/homebrew/bin/brew ] && eval "$(/opt/homebrew/bin/brew shellenv)"
    [ -x /usr/local/bin/brew ] && eval "$(/usr/local/bin/brew shellenv)"
  fi
  brew install node
fi

if ! command -v pnpm >/dev/null 2>&1; then
  echo "[2/5] Installing pnpm..."
  npm install -g pnpm
fi

# 4. Rust toolchain
if ! command -v cargo >/dev/null 2>&1; then
  echo "[3/5] Installing Rust toolchain..."
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
fi
if [ -f "$HOME/.cargo/env" ]; then
  # shellcheck disable=SC1091
  source "$HOME/.cargo/env"
fi

# 5. Clone or update SDES_desktop and build macOS bundle
INSTALL_DIR="$HOME/SDES_desktop"
if [ -d "$INSTALL_DIR/.git" ]; then
  echo "[4/5] Updating existing SDES_desktop repository..."
  git -C "$INSTALL_DIR" pull --ff-only
else
  echo "[4/5] Cloning SDES_desktop repository..."
  git clone https://github.com/ravichandrareddy-projects/SDES_desktop.git "$INSTALL_DIR"
fi

cd "$INSTALL_DIR"
echo "[5/5] Building SDES V3.app for macOS..."
pnpm install
pnpm tauri build

APP_SRC="$INSTALL_DIR/src-tauri/target/release/bundle/macos/SDES V3.app"
if [ -d "$APP_SRC" ]; then
  echo "Installing SDES V3.app into /Applications..."
  rm -rf "/Applications/SDES V3.app"
  ditto "$APP_SRC" "/Applications/SDES V3.app"
  echo "Done! Launching SDES V3..."
  open "/Applications/SDES V3.app"
else
  echo "Build finished! Check: $INSTALL_DIR/src-tauri/target/release/bundle/"
fi
