/**
 * An abort signal that fires when the parent signal aborts or after `timeoutMs`, whichever comes
 * first. Built by hand instead of `AbortSignal.any`, which needs Safari 17.4 and Chrome 116 while
 * the build targets iOS 16.4 and Chrome 111. Call `dispose` once the request is finished.
 */
export function signalWithTimeout(
	parent: AbortSignal | undefined,
	timeoutMs: number
): { signal: AbortSignal; dispose: () => void } {
	const controller = new AbortController();
	const onParentAbort = () => controller.abort(parent?.reason);
	const timer = setTimeout(
		() => controller.abort(new DOMException('The request timed out', 'TimeoutError')),
		timeoutMs
	);
	if (parent?.aborted) onParentAbort();
	else parent?.addEventListener('abort', onParentAbort, { once: true });
	return {
		signal: controller.signal,
		dispose() {
			clearTimeout(timer);
			parent?.removeEventListener('abort', onParentAbort);
		}
	};
}
