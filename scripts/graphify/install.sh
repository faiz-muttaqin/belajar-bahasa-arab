#!/bin/sh
# Set up the repo-internal graphify graph and the git hooks that keep it current.
#
#   bun run graph:setup
#
# - Creates a hidden worktree <git-common-dir>/graphify-main that tracks main. Its
#   graphify-out/ holds the graph; nothing is committed (graphify-out/ is gitignored).
# - Builds the code graph if none exists (local AST, no LLM, no API key).
# - Installs post-commit, post-merge, post-rewrite, post-checkout, pre-push and
#   reference-transaction hooks into <git-common-dir>/hooks and points this clone's
#   core.hooksPath there, so every worktree shares them. The hooks refresh the graph in
#   the background when main or origin/main moves.
# - Links graphify-out at the main checkout root to the graph for convenience.
# This graph covers this repository only; it is never merged into a global graph.
set -eu
command -v graphify >/dev/null 2>&1 || {
	echo "graphify is not installed (uv tool install graphifyy). Nothing changed." >&2
	exit 1
}
SRC=$(cd "$(dirname "$0")" && pwd)
COMMON=$(cd "$(git rev-parse --git-common-dir)" && pwd)
WT="$COMMON/graphify-main"
HOOKS="$COMMON/hooks"

if [ ! -d "$WT" ]; then
	git -c core.hooksPath=/dev/null worktree add -q --detach "$WT" main
	echo "created graph worktree at $WT"
fi
# Before .graphifyignore reaches main, reuse the one from this checkout.
[ -f "$WT/.graphifyignore" ] || cp "$SRC/../../.graphifyignore" "$WT/.graphifyignore"

mkdir -p "$HOOKS"
cp "$SRC/refresh.sh" "$HOOKS/graphify-refresh.sh"
cp "$SRC/hooks/run-refresh.sh" "$HOOKS/graphify-run-refresh.sh"
for hook in post-commit post-merge post-rewrite post-checkout pre-push reference-transaction; do
	if [ -f "$HOOKS/$hook" ] && ! grep -q 'graphify (installed by scripts/graphify/install.sh)' "$HOOKS/$hook"; then
		echo "skipped $hook: an existing hook is not ours; add 'sh \"\$(dirname \"\$0\")/graphify-run-refresh.sh\"' to it by hand" >&2
		continue
	fi
	cp "$SRC/hooks/$hook" "$HOOKS/$hook"
	chmod +x "$HOOKS/$hook"
done
chmod +x "$HOOKS/graphify-refresh.sh" "$HOOKS/graphify-run-refresh.sh"

current=$(git config --local --get core.hooksPath || true)
if [ -n "$current" ] && [ "$current" != "$HOOKS" ]; then
	echo "core.hooksPath is already set to $current; leaving it. Hooks are in $HOOKS." >&2
else
	git config --local core.hooksPath "$HOOKS"
fi

if [ ! -f "$WT/graphify-out/graph.json" ]; then
	echo "building the code graph (local AST, no LLM)..."
	(cd "$WT" && PYTHONHASHSEED=0 graphify update .)
fi

TOP="${COMMON%/.git}"
if [ "$TOP" != "$COMMON" ] && [ ! -e "$TOP/graphify-out" ]; then
	ln -s "$WT/graphify-out" "$TOP/graphify-out"
fi

echo "graph: $WT/graphify-out/graph.json"
echo "Docs need a semantic pass with the graphify skill: open Claude Code in $WT and run /graphify --update."
