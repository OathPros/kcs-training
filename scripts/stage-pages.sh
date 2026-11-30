#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
target="${1:?Specify an empty destination directory}"
mkdir -p "$target"
if [[ -n "$(find "$target" -mindepth 1 -print -quit)" ]]; then
  printf '%s\n' 'Pages staging requires an empty destination directory' >&2
  exit 1
fi
files=(
  index.html
  css/course.css
  data/course.js
  data/introduction.js
  data/introduction-source.js
  data/methodology.js
  data/methodology-source.js
  data/ticket-scenes.js
  data/ticket-source.js
  data/workflow.js
  data/reuse.js
  data/reuse-source.js
  data/improve.js
  data/improve-source.js
  data/create.js
  data/create-source.js
  data/article-scenes.js
  data/article-source.js
  data/governance.js
  data/governance-source.js
  data/application.js
  data/application-source.js
  data/adoption.js
  data/adoption-source.js
  data/faq.js
  data/references.js
  js/app.js
  js/elements.js
  js/models/network.js
  js/models/introduction.js
  js/models/methodology.js
  js/models/tickets.js
  js/models/workspace.js
  js/models/search.js
  js/models/reuse.js
  js/models/improve.js
  js/models/create.js
  js/models/article-editor.js
  js/models/article-practice.js
  js/models/governance.js
  js/models/application.js
  js/models/adoption.js
  js/models/library.js
)
for file in "${files[@]}"; do
  install -Dm644 "$file" "$target/$file"
done
