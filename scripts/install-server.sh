#!/bin/bash
set -euo pipefail
export LC_ALL=C DEBIAN_FRONTEND=noninteractive

RELEASES=https://github.com/AvidKiya/KiyaHub/releases
KIYAHUB=/usr/local/bin/kiyahub
service_user=""
auth_api_url=""
display_size=""
claim=${KIYAHUB_CLAIM:-}
unset KIYAHUB_CLAIM
server_name=""

fail() {
  echo "$*" >&2
  exit 1
}

fetch() {
  curl --fail --location --proto '=https' --proto-redir '=https' --tlsv1.2 --silent --show-error --retry 3 "$@"
}

usage() {
  cat <<'EOF'
Installs KiyaHub as a self-hosted server on a Linux computer with no screen:

  curl -fsSL https://raw.githubusercontent.com/AvidKiya/KiyaHub/main/scripts/install-server.sh | sudo bash

Options (after `sudo bash -s --`):
  --user <name>             The user that runs KiyaHub and its agents. Default: the user of the
                            installed server, else kiyahub, which the install makes when it does
                            not exist.
  --auth-api-url <origin>   Another account server, for development. Default: the one of the
                            installed server, else the one in the build.
  --display-size <W>x<H>    The size of the virtual display that computer use reads, from 640x480
                            to 2576x2576. Default: the one of the installed server, else 1280x800.
  --name <name>             The server name, with a claim. Default: KiyaHub.

The command from the app (Add server, Other options, New server on another computer) puts a line
KIYAHUB_CLAIM=<claim> before this script on standard input. The install then signs in with that
one-time claim, asks no questions, waits until the server is online, and ends with exit code 0
only when the server is connected. The claim is not an argument, because sudo logs its arguments.

This file only downloads the latest release and checks it against the release manifest, the
manifest that the Linux desktop updater reads. The install steps come from that release
(resources/hosting/kiyahub-server-setup), so they always match the build that they install.
See docs/self-hosted-server.md.
EOF
}

while [ "$#" -gt 0 ]; do
  case $1 in
    --user)
      [ "$#" -ge 2 ] || fail "Add a user name after --user."
      service_user=$2
      shift 2
      ;;
    --auth-api-url)
      [ "$#" -ge 2 ] || fail "Add a URL after --auth-api-url."
      auth_api_url=$2
      shift 2
      ;;
    --display-size)
      [ "$#" -ge 2 ] || fail "Add a size, such as 1920x1080, after --display-size."
      display_size=$2
      shift 2
      ;;
    --name)
      [ "$#" -ge 2 ] || fail "Add a server name after --name."
      server_name=$2
      shift 2
      ;;
    -h | --help)
      usage
      exit 0
      ;;
    *) fail "Unknown option: $1" ;;
  esac
done
[ -z "$server_name" ] || [ -n "$claim" ] || fail "Give --name only with the command from the app, or run: sudo kiyahub login --name <name>"

[ "$(uname -s)" = Linux ] || fail "This install is for Linux. Download the desktop app at https://kiyahub.app."
[ "$(id -u)" -eq 0 ] || fail "Run this with sudo."
[ -d /run/systemd/system ] || fail "KiyaHub needs systemd."
command -v apt-get >/dev/null || fail "KiyaHub needs Ubuntu 24.04 or a newer Ubuntu or Debian."
# shellcheck disable=SC1091
. /etc/os-release
if [ "${ID:-}" != ubuntu ] || [ "${VERSION_ID:-}" != 24.04 ]; then
  echo "KiyaHub is tested on Ubuntu 24.04. This is ${PRETTY_NAME:-an unknown system}; the install continues." >&2
fi
case $(uname -m) in
  x86_64) architecture=x86_64 manifest=latest-linux.yml ;;
  aarch64) architecture=arm64 manifest=latest-linux-arm64.yml ;;
  *) fail "KiyaHub has no release for this machine." ;;
esac

kiyahub_as=()

use_service_user() {
  kiyahub_as=(runuser -u "$(cat /opt/KiyaHub/hosted/service-user 2>/dev/null || echo kiyahub)" --)
}

claim_login() {
  local code=0 errors
  if [ "${#kiyahub_as[@]}" -eq 0 ]; then
    { errors=$(printf '%s\n' "$claim" | "$KIYAHUB" login --claim "$@" 2>&1 >&3 3>&-); } 3>&1 || code=$?
    if [ "$code" -ne 3 ]; then
      [ -z "$errors" ] || printf '%s\n' "$errors" >&2
      return "$code"
    fi
    use_service_user
  fi
  printf '%s\n' "$claim" | "${kiyahub_as[@]}" "$KIYAHUB" login --claim "$@"
}

refuse_signed_in() {
  local status code=0 logout="sudo kiyahub logout"
  status=$("${kiyahub_as[@]}" "$KIYAHUB" status 2>/dev/null) || code=$?
  if [ "$code" -eq 3 ] && [ "${#kiyahub_as[@]}" -eq 0 ]; then
    use_service_user
    code=0
    status=$("${kiyahub_as[@]}" "$KIYAHUB" status 2>/dev/null) || code=$?
  fi
  [ "$code" -eq 0 ] || return 0
  [ "${#kiyahub_as[@]}" -eq 0 ] || logout="sudo -u ${kiyahub_as[2]} -H kiyahub logout"
  if grep -q '^Account: [^ ]*@' <<<"$status"; then
    fail "This server is signed in to an account. To add it to another account, run \"$logout\" and then this command again."
  fi
}
if [ -n "$claim" ] && [ -x "$KIYAHUB" ]; then refuse_signed_in; fi

missing=()
for command in curl openssl; do command -v "$command" >/dev/null || missing+=("$command"); done
if [ "${#missing[@]}" -gt 0 ]; then
  apt-get -o DPkg::Lock::Timeout=600 update
  apt-get -o DPkg::Lock::Timeout=600 install -y --no-install-recommends ca-certificates "${missing[@]}"
fi

work=$(mktemp -d /var/tmp/kiyahub-install.XXXXXX)
trap 'rm -rf "$work"' EXIT
manifest=$(fetch "$RELEASES/latest/download/$manifest")
version=$(sed -n 's/^version: *//p' <<<"$manifest" | head -n 1)
path=$(sed -n 's/^path: *//p' <<<"$manifest" | head -n 1)
sha512=$(sed -n 's/^sha512: *//p' <<<"$manifest" | head -n 1)
[[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || fail "The release manifest has no valid version."
[ "$path" = "KiyaHub-$version-$architecture.AppImage" ] || fail "The release manifest names another file."
[[ $sha512 =~ ^[A-Za-z0-9+/]{86}==$ ]] || fail "The release manifest has no valid SHA-512."

echo "Downloading KiyaHub $version..."
fetch --output "$work/KiyaHub.AppImage" "$RELEASES/download/v$version/$path"
[ "$(openssl dgst -sha512 -binary "$work/KiyaHub.AppImage" | openssl base64 -A)" = "$sha512" ] ||
  fail "The download does not match the release manifest."
chmod 0700 "$work/KiyaHub.AppImage"
(cd "$work" && ./KiyaHub.AppImage --appimage-extract >/dev/null)

setup="$work/squashfs-root/resources/hosting/kiyahub-server-setup"
[ -f "$setup" ] || fail "KiyaHub $version cannot install as a server. Try again after the next release."
if [ -n "$display_size" ] && ! grep -q KIYAHUB_DISPLAY_SIZE "$setup"; then
  fail "KiyaHub $version has no --display-size. Install without it, or try again after the next release."
fi
bash "$setup" "$service_user" "$work/squashfs-root" "$auth_api_url" ${display_size:+"$display_size"}
kiyahub_as=()

if [ -n "$claim" ]; then
  refuse_signed_in
  echo
  claim_login ${server_name:+--name "$server_name"}
  status=$("${kiyahub_as[@]}" "$KIYAHUB" status)
  grep -q '^Server: \(.* (\)\{0,1\}online)\{0,1\}$' <<<"$status" ||
    fail "The server is not online. Run \"kiyahub status\" and \"kiyahub logs\" to see why."
  echo
  echo "KiyaHub is connected to your account."
  exit 0
fi

cat <<'EOF'

Next, sign in with your KiyaHub account:

  sudo kiyahub login

Other commands: kiyahub status, kiyahub logs, sudo kiyahub update. Run "kiyahub help" for all.
EOF
