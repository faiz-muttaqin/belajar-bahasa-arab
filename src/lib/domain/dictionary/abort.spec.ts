import { afterEach, describe, expect, it, vi } from 'vitest';
import { signalWithTimeout } from './abort.js';

afterEach(() => vi.useRealTimers());

describe('signalWithTimeout (fallback for AbortSignal.any)', () => {
	it('works when AbortSignal.any does not exist (iOS 16.4, Chrome 111)', () => {
		const original = (AbortSignal as { any?: unknown }).any;
		Object.defineProperty(AbortSignal, 'any', { value: undefined, configurable: true });
		try {
			const parent = new AbortController();
			const { signal, dispose } = signalWithTimeout(parent.signal, 1000);
			expect(signal.aborted).toBe(false);
			parent.abort();
			expect(signal.aborted).toBe(true);
			dispose();
		} finally {
			Object.defineProperty(AbortSignal, 'any', { value: original, configurable: true });
		}
	});

	it('aborts with a TimeoutError after the timeout', () => {
		vi.useFakeTimers();
		const { signal } = signalWithTimeout(undefined, 15_000);
		vi.advanceTimersByTime(14_999);
		expect(signal.aborted).toBe(false);
		vi.advanceTimersByTime(1);
		expect(signal.aborted).toBe(true);
		expect((signal.reason as DOMException).name).toBe('TimeoutError');
	});

	it('forwards the parent abort and its reason', () => {
		const parent = new AbortController();
		const { signal, dispose } = signalWithTimeout(parent.signal, 15_000);
		const reason = new Error('superseded');
		parent.abort(reason);
		expect(signal.aborted).toBe(true);
		expect(signal.reason).toBe(reason);
		dispose();
	});

	it('is already aborted when the parent was aborted before', () => {
		const parent = new AbortController();
		parent.abort();
		const { signal, dispose } = signalWithTimeout(parent.signal, 15_000);
		expect(signal.aborted).toBe(true);
		dispose();
	});

	it('stops the timer and the listener on dispose', () => {
		vi.useFakeTimers();
		const parent = new AbortController();
		const { signal, dispose } = signalWithTimeout(parent.signal, 1000);
		dispose();
		vi.advanceTimersByTime(5000);
		parent.abort();
		expect(signal.aborted).toBe(false);
		expect(vi.getTimerCount()).toBe(0);
	});
});
