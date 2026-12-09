#!/bin/sh
# Refresh the repo-internal graphify graph from the newest main (code only, no LLM).
#
# The graph lives in a hidden worktree at <git-common-dir>/graphify-main, which always
# tracks main (or origin/main when it is ahead). Hooks call this script in the
# background, so it must be quick when there is nothing to do and must never fail a
# git command. Usage: sh scripts/graphify/refresh.sh [--force]
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_PREFIX
export GRAPHIFY_REFRESHING=1 PYTHONHASHSEED=0

command -v graphify >/dev/null 2>&1 || exit 0
COMMON=$(cd "$(git rev-parse --git-common-dir 2>/dev/null)" 2>/dev/null && pwd) || exit 0
WT="$COMMON/graphify-main"
LOG="$COMMON/graphify-refresh.log"
LOCK="$COMMON/graphify-refresh.lock"
[ -d "$WT/graphify-out" ] || exit 0

# One refresh at a time; a lock older than 30 minutes is treated as stale.
if ! mkdir "$LOCK" 2>/dev/null; then
	[ -n "$(find "$LOCK" -maxdepth 0 -mmin +30 2>/dev/null)" ] || exit 0
	rmdir "$LOCK" 2>/dev/null; mkdir "$LOCK" 2>/dev/null || exit 0
fi
trap 'rmdir "$LOCK" 2>/dev/null' EXIT INT TERM

MAIN=$(git rev-parse -q --verify refs/heads/main 2>/dev/null)
ORIGIN=$(git rev-parse -q --verify refs/remotes/origin/main 2>/dev/null)
TARGET=$MAIN
if [ -n "$ORIGIN" ] && { [ -z "$MAIN" ] || git merge-base --is-ancestor "$MAIN" "$ORIGIN" 2>/dev/null; }; then
	TARGET=$ORIGIN
fi
[ -n "$TARGET" ] || exit 0

CURRENT=$(git -C "$WT" rev-parse HEAD 2>/dev/null)
if [ "$CURRENT" = "$TARGET" ] && [ "${1:-}" != "--force" ]; then
	exit 0
fi

{
	echo "== $(date '+%Y-%m-%d %H:%M:%S') refresh ${CURRENT:-none} -> $TARGET"
	git -C "$WT" -c core.hooksPath=/dev/null checkout -q --detach --force "$TARGET" &&
		(cd "$WT" && graphify update . && graphify check-update .)
	echo "== exit $?"
} >>"$LOG" 2>&1
# Keep the log short.
tail -n 400 "$LOG" >"$LOG.tmp" 2>/dev/null && mv "$LOG.tmp" "$LOG"
exit 0
