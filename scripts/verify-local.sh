#!/bin/sh
# Local gate before every push that opens or updates a PR (owner decision, 10 December 2026).
#
#   bun run verify:local            # parallel, stops at the first failure
#   bun run verify:local --all      # parallel, lets every job finish and reports all failures
#
# Runs the same checks as `bun run verify`, but as four parallel jobs:
#   check  svelte-check and the service-worker tsc
#   lint   Prettier, ESLint and check-sources
#   unit   node --test and Vitest
#   e2e    build, dictionary fixture and all Playwright E2E
# Runs are queued across every worktree of this clone so only one uses the machine at a time
# (the E2E preview server also needs a fixed port), and Playwright is capped at
# PLAYWRIGHT_WORKERS (default 4). CI stays the final gate.
set -u
MODE=fail-fast
[ "${1:-}" = "--all" ] && MODE=all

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

LOGS=$(mktemp -d "${TMPDIR:-/tmp}/verify-local.XXXXXX")
PIDS=""
cleanup() {
	for pid in $PIDS; do
		# Each job runs in its own process group (set -m), so this stops the whole job, including
		# vitest workers, Chromium and the preview server.
		kill -TERM -- "-$pid" 2>/dev/null || kill -TERM "$pid" 2>/dev/null
	done
	rm -rf "$LOCK"
}
trap cleanup EXIT INT TERM

start=$(date +%s)
# Generate SvelteKit types once, before the jobs that read them start.
bunx svelte-kit sync >"$LOGS/sync.log" 2>&1 || {
	cat "$LOGS/sync.log"
	exit 1
}

# Job control gives every background job its own process group, so a failure can stop it all.
set -m
run_job() {
	name=$1
	shift
	(
		job_start=$(date +%s)
		"$@" >"$LOGS/$name.log" 2>&1
		echo "$? $(($(date +%s) - job_start))" >"$LOGS/$name.exit"
	) &
	PIDS="$PIDS $!"
}

run_job check sh -c 'bunx svelte-check --tsconfig ./tsconfig.json && bunx tsc --project src/service-worker/tsconfig.json'
run_job lint bun run lint
run_job unit sh -c 'node --test scripts/build-wiktionary-nonverbs.test.mjs && bunx vitest --run'
run_job e2e env PLAYWRIGHT_WORKERS="${PLAYWRIGHT_WORKERS:-4}" bun run test:e2e

JOBS="check lint unit e2e"
failed=""
while :; do
	done_count=0
	for job in $JOBS; do
		[ -f "$LOGS/$job.exit" ] || continue
		done_count=$((done_count + 1))
		code=$(cut -d' ' -f1 "$LOGS/$job.exit")
		if [ "$code" != 0 ] && ! echo "$failed" | grep -qw "$job"; then
			failed="$failed $job"
			echo "verify:local: $job FAILED after $(cut -d' ' -f2 "$LOGS/$job.exit")s; last lines:" >&2
			tail -n 40 "$LOGS/$job.log" >&2
			[ "$MODE" = fail-fast ] && break 2
		fi
	done
	[ "$done_count" -eq 4 ] && break
	sleep 1
done

echo "verify:local: job times (seconds):"
for job in $JOBS; do
	if [ -f "$LOGS/$job.exit" ]; then
		echo "  $job $(cut -d' ' -f2 "$LOGS/$job.exit") exit $(cut -d' ' -f1 "$LOGS/$job.exit")"
	else
		echo "  $job stopped (another job failed first)"
	fi
done
total=$(($(date +%s) - start))
if [ -n "$failed" ]; then
	echo "verify:local: FAILED ($failed ) after ${total}s (queued ${waited}s). Full logs: $LOGS" >&2
	exit 1
fi
rm -rf "$LOGS"
echo "verify:local: all jobs passed in ${total}s (queued ${waited}s)"
exit 0
