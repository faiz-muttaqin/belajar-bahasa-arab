#!/bin/sh
# Shared by the graphify git hooks: start a background refresh and return at once.
[ -n "${GRAPHIFY_REFRESHING:-}" ] && exit 0
[ "${GRAPHIFY_SKIP_HOOK:-0}" = "1" ] && exit 0
HOOKS_DIR=$(cd "$(dirname "$0")" && pwd)
(
	unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_PREFIX
	nohup sh "$HOOKS_DIR/graphify-refresh.sh" >/dev/null 2>&1 &
)
exit 0
