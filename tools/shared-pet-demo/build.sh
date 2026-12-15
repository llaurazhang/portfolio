#!/usr/bin/env bash
# rebuilds the interactive phone demo in demos/shared-pet/ from the comp4511-beta expo app.
#
#   tools/shared-pet-demo/build.sh [path/to/comp4511-beta]   (defaults to ../comp4511-beta)
#
# needs node + the app's node_modules installed (npm install in the app first).
# the app repo itself is never changed: everything happens in a temporary copy.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
SITE="$(cd "$HERE/../.." && pwd)"
APP="$(cd "${1:-$SITE/../comp4511-beta}" && pwd)"
OUT="$SITE/demos/shared-pet"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "› copying $APP"
tar -C "$APP" --exclude=./node_modules --exclude=./.git --exclude=./.expo --exclude=./dist -cf - . | tar -C "$WORK" -xf -
# hard links are instant and take no extra space; fall back to a real copy across filesystems
cp -al "$APP/node_modules" "$WORK/node_modules" 2>/dev/null || cp -r "$APP/node_modules" "$WORK/node_modules"

echo "› applying web demo tweaks"
# expo-sqlite needs COOP/COEP headers on web, which github pages can't send: swap in a localStorage shim
cp "$HERE/metro.config.js" "$WORK/metro.config.js"
mkdir -p "$WORK/web-demo"
cp "$HERE/kv-store.web.js" "$WORK/web-demo/kv-store.web.js"

# static single-page export, served from /portfolio/demos/shared-pet/ on github pages
node -e '
  const fs = require("fs");
  const file = process.argv[1];
  const cfg = JSON.parse(fs.readFileSync(file, "utf8"));
  cfg.expo.web = { ...cfg.expo.web, output: "single" };
  cfg.expo.experiments = { ...cfg.expo.experiments, baseUrl: "/portfolio/demos/shared-pet" };
  fs.writeFileSync(file, JSON.stringify(cfg, null, 2));
' "$WORK/app.json"

# react-native-web draws the "on" switch thumb teal; ios draws it white
if grep -q 'ios_backgroundColor={colors.switchOff}' "$WORK/src/app/profile.tsx"; then
  sed -i 's|ios_backgroundColor={colors.switchOff}|ios_backgroundColor={colors.switchOff}\n      {...{ activeThumbColor: colors.white }}|' "$WORK/src/app/profile.tsx"
else
  echo "  (switch thumb tweak skipped: profile.tsx changed)"
fi

echo "› exporting for web"
(cd "$WORK" && CI=1 EXPO_NO_TELEMETRY=1 npx expo export --platform web --output-dir dist >/dev/null)

# phone-like behaviour + a nicer tab title
node -e '
  const fs = require("fs");
  const [file, snippet] = process.argv.slice(1);
  let html = fs.readFileSync(file, "utf8");
  html = html.replace(/<title>[^<]*<\/title>/, "<title>shared virtual pet · demo</title>");
  html = html.replace("</head>", fs.readFileSync(snippet, "utf8") + "</head>");
  fs.writeFileSync(file, html);
' "$WORK/dist/index.html" "$HERE/inject.html"

rm -rf "$OUT"
mkdir -p "$(dirname "$OUT")"
cp -r "$WORK/dist" "$OUT"
rm -f "$OUT/metadata.json"
echo "✓ demo written to ${OUT#$SITE/} ($(du -sh "$OUT" | cut -f1))"
