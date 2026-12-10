#!/bin/sh
# Local gate before every push that opens or updates a PR (owner decision, 10 December 2026).
#
#   bun run verify:local
#
# Runs `bun run verify` (svelte-check, Prettier, ESLint, check-sources, Vitest, build and all
# Playwright E2E). Runs are queued across every worktree of this clone so only one uses the
# machine at a time (the E2E preview server also needs a fixed port), and Playwright is capped
# at PLAYWRIGHT_WORKERS (default 4). CI stays the final gate.
set -u
COMMON=$(cd "$(git rev-parse --git-common-dir)" && pwd) || exit 1
LOCK="$COMMON/verify-local.lock"

if [ -L node_modules ]; then
	echo "verify:local: node_modules is a symlink. Run 'rm node_modules && bun install' in this worktree;" >&2
	echo "svelte-check cannot read SvelteKit types through a symlinked node_modules." >&2
	exit 2
fi
[ -d node_modules ] || bun install --frozen-lockfile || exit 2

waited=0
until mkdir "$LOCK" 2>/dev/null; do
	if [ -n "$(find "$LOCK" -maxdepth 0 -mmin +30 2>/dev/null)" ]; then
		echo "verify:local: removing a lock older than 30 minutes" >&2
		rm -rf "$LOCK"
		continue
	fi
	if [ "$waited" -eq 0 ]; then
		echo "verify:local: waiting for another run ($(cat "$LOCK/owner" 2>/dev/null || echo unknown))" >&2
	fi
	sleep 10
	waited=$((waited + 10))
	if [ "$waited" -ge 2400 ]; then
		echo "verify:local: gave up after 40 minutes in the queue" >&2
		exit 3
	fi
done
echo "$(pwd) pid $$ since $(date '+%H:%M:%S')" >"$LOCK/owner"
trap 'rm -rf "$LOCK"' EXIT INT TERM

start=$(date +%s)
PLAYWRIGHT_WORKERS="${PLAYWRIGHT_WORKERS:-4}" bun run verify
status=$?
echo "verify:local: finished in $(($(date +%s) - start))s with exit $status (queued ${waited}s)"
exit "$status"
