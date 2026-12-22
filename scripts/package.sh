#!/usr/bin/env bash
# Build the ChatGPT import ZIP from the committed plugin, without local files.
set -euo pipefail
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
export TZ=UTC
plugin=plugins/joomengine
source_tree=$(git rev-parse "HEAD:$plugin")
version=$(git show "$source_tree:plugin.json" | jq -er 'select(.name == "joomengine") | .version | select(test("^[0-9]+[.][0-9]+[.][0-9]+$"))')
name="JoomEngine-$version.zip"
mkdir -p dist
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT

# Codex also uses the compatibility files in Git. ChatGPT needs the portable package.
git archive --format=zip --mtime="$(git show -s --format=%cI HEAD)" \
  --output="$temp/$name" "$source_tree" -- plugin.json mcp.json README.md assets skills
unzip -tq "$temp/$name"
unzip -q "$temp/$name" -d "$temp/plugin"
(
  cd "$temp/plugin"
  jq -e --arg version "$version" '.name == "joomengine" and .version == $version' plugin.json >/dev/null
  jq -e '.mcpServers["joomengine-guide"] | .type == "streamable-http" and
    .url == "https://mcp.joomengine.org/mcp" and .extensions["com.openai"].auth.type == "none"' mcp.json >/dev/null
  for file in assets/icon.png assets/logo.png skills/{joomengine-workspace,joomengine-jcb}/SKILL.md; do
    test -s "$file"
  done
  for script in skills/joomengine-workspace/scripts/{bootstrap,session}.mjs; do
    node --check "$script"
  done
)
git show "$source_tree:.codex-plugin/plugin.json" | jq -e --arg version "$version" \
  '.name == "joomengine" and .version == $version' >/dev/null
git show HEAD:.agents/plugins/marketplace.json | jq -e --arg path "./$plugin" \
  '.name == "joomengine" and any(.plugins[]; .name == "joomengine" and .source.path == $path)' >/dev/null
mv "$temp/$name" dist/
(cd dist && sha256sum "$name" | tee "$name.sha256")
