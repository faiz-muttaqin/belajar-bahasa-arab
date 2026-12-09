#!/bin/sh
# Query the repo-internal graphify graph from any checkout or worktree.
#
#   bun run graph query "how is progress stored?"
#   bun run graph explain "VocabCard"
#   bun run graph path "roadmap.ts" "peta-belajar.md"
#   bun run graph report     # print the path of GRAPH_REPORT.md
#   bun run graph status     # graph commit, main, and pending doc updates
#   bun run graph refresh    # rebuild now from the newest main (code only)
set -eu
COMMON=$(cd "$(git rev-parse --git-common-dir)" && pwd)
WT="$COMMON/graphify-main"
OUT="$WT/graphify-out"
GRAPH="$OUT/graph.json"
[ -f "$GRAPH" ] || { echo "No graph yet. Run: bun run graph:setup" >&2; exit 1; }
cmd=${1:-status}
[ $# -gt 0 ] && shift
case "$cmd" in
	report) echo "$OUT/GRAPH_REPORT.md" ;;
	status)
		echo "graph built from: $(git -C "$WT" log -1 --format='%h %s' 2>/dev/null)"
		echo "main:             $(git log -1 --format='%h %s' main 2>/dev/null)"
		echo "graph file:       $GRAPH"
		(cd "$WT" && graphify check-update . 2>/dev/null) || true
		;;
	refresh) sh "$(dirname "$0")/refresh.sh" --force ;;
	query | path | explain | affected | god-nodes) exec graphify "$cmd" "$@" --graph "$GRAPH" ;;
	*) exec graphify "$cmd" "$@" ;;
esac
