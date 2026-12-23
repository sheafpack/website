#!/bin/sh
# Pin the editor (public/admin/index.html) to a Sveltia CMS version, with its
# SHA-384 so the browser refuses a changed file. Usage: scripts/update-sveltia.sh [VERSION]
set -eu
cd "$(dirname "$0")/.."
version=${1:-$(npm view @sveltia/cms version)}
case $version in *[!0-9.]*|'') echo "bad version: $version" >&2; exit 1;; esac
url="https://unpkg.com/@sveltia/cms@$version/dist/sveltia-cms.js"
hash=$(curl -sfL "$url" | openssl dgst -sha384 -binary | openssl base64 -A)
[ -n "$hash" ] || { echo "could not fetch $url" >&2; exit 1; }
sed -i -E "s|https://unpkg.com/@sveltia/cms@[0-9.]+/dist/sveltia-cms.js\" integrity=\"sha384-[A-Za-z0-9+/=]+\"|$url\" integrity=\"sha384-$hash\"|" public/admin/index.html
grep -q "$hash" public/admin/index.html || { echo "public/admin/index.html not updated" >&2; exit 1; }
echo "Sveltia CMS $version, sha384-$hash"
