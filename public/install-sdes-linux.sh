#!/usr/bin/env bash
set -euo pipefail

echo "=================================================="
echo "  SDES V3 — Linux Auto-Installer (.deb / .rpm)"
echo "=================================================="

if [ "$(uname -s)" != "Linux" ]; then
  echo "This installer is for Linux only."
  exit 1
fi

BASE_URL="${SDES_SITE_URL:-https://raw.githubusercontent.com/ravichandrareddy-projects/SDES_website/main/public}"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

if command -v apt-get >/dev/null 2>&1; then
  PKG="$TMP_DIR/SDES_V3_amd64.deb"
  echo "Detected Debian/Ubuntu (apt). Downloading SDES_V3_amd64.deb..."
  curl -fL "$BASE_URL/SDES_V3_amd64.deb" -o "$PKG"
  sudo apt-get update
  sudo apt-get install -y "$PKG"
elif command -v dnf >/dev/null 2>&1; then
  PKG="$TMP_DIR/SDES_V3_x86_64.rpm"
  echo "Detected RHEL/Fedora (dnf). Downloading SDES_V3_x86_64.rpm..."
  curl -fL "$BASE_URL/SDES_V3_x86_64.rpm" -o "$PKG"
  sudo dnf install -y "$PKG"
elif command -v zypper >/dev/null 2>&1; then
  PKG="$TMP_DIR/SDES_V3_x86_64.rpm"
  echo "Detected openSUSE (zypper). Downloading SDES_V3_x86_64.rpm..."
  curl -fL "$BASE_URL/SDES_V3_x86_64.rpm" -o "$PKG"
  sudo zypper install -y "$PKG"
else
  echo "Could not find apt-get, dnf, or zypper."
  echo "Download manually from the website or build from source:"
  echo "  git clone https://github.com/ravichandrareddy-projects/SDES_desktop.git"
  exit 1
fi

echo "SDES V3 installed! Launch 'SDES V3' from your application menu or run: tauri-app"
