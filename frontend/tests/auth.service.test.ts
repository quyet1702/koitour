import assert from 'node:assert/strict';
import test from 'node:test';

import { setAuthToken, clearAuthToken } from '../shared/auth';
import { apiRequest, ApiError, isApiError } from '../shared/http';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => void store.set(k, String(v)),
    removeItem: (k: string) => void store.delete(k),
    clear: () => void store.clear(),
  } as unknown as Storage;
}

function setupBrowserStorage() {
  (globalThis as any).window = globalThis as any;
  (globalThis as any).localStorage = createMemoryStorage();
  (globalThis as any).sessionStorage = createMemoryStorage();
}

test('apiRequest gắn Authorization nếu có token', async () => {
  setupBrowserStorage();
  clearAuthToken();
  setAuthToken('abc', 'session');

  let seenAuth: string | null = null;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_input: any, init?: any) => {
    const headers = new Headers(init?.headers);
    seenAuth = headers.get('Authorization');
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as any;

  try {
    const data = await apiRequest<{ ok: boolean }>('/api/test', { method: 'GET' });
    assert.equal(data.ok, true);
    assert.equal(seenAuth, 'Bearer abc');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('apiRequest parse message/errors từ JSON error', async () => {
  setupBrowserStorage();
  clearAuthToken();

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    return new Response(
      JSON.stringify({ message: 'Validation failed.', errors: { email: ['Email invalid.'] } }),
      { status: 422, headers: { 'Content-Type': 'application/json' } }
    );
  }) as any;

  try {
    await assert.rejects(
      () => apiRequest('/api/test', { method: 'POST', body: { a: 1 } }),
      (err: unknown) => {
        assert.equal(isApiError(err), true);
        const e = err as ApiError;
        assert.equal(e.status, 422);
        assert.equal(e.message, 'Validation failed.');
        assert.deepEqual(e.errors, { email: ['Email invalid.'] });
        return true;
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

