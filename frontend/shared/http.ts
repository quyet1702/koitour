import { getAuthToken } from './auth';

export type ApiError = {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
};

export function isApiError(value: unknown): value is ApiError {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return typeof v.status === 'number' && typeof v.message === 'string';
}

function getFrontendOrigin(): string {
  if (typeof window !== 'undefined') return '';
  return process.env.FRONTEND_ORIGIN ?? 'http://localhost:3000';
}

type ApiRequestOptions = Omit<RequestInit, 'body'> & {
  timeoutMs?: number;
  body?: unknown;
  auth?: boolean;
};

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const origin = getFrontendOrigin();
  const url = `${origin}${path}`;

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? (typeof window === 'undefined' ? 5000 : 8000);
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const headers = new Headers(options.headers);
  if (!headers.has('Accept')) headers.set('Accept', 'application/json');

  const token = options.auth === false ? null : getAuthToken();
  if (token && !headers.has('Authorization')) headers.set('Authorization', `Bearer ${token}`);

  let body: BodyInit | undefined = undefined;
  if (options.body !== undefined) {
    if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    body = JSON.stringify(options.body);
  }

  try {
    const res = await fetch(url, {
      ...options,
      headers,
      body,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      if (res.status === 204) return undefined as T;
      return (await res.json()) as T;
    }

    let message = `${res.status} ${res.statusText}`;
    let errors: Record<string, string[]> | undefined = undefined;

    try {
      const json = (await res.json()) as any;
      if (typeof json?.message === 'string') message = json.message;
      if (json?.errors && typeof json.errors === 'object') errors = json.errors as Record<string, string[]>;
    } catch {
      // ignore
    }

    const err: ApiError = { status: res.status, message, errors };
    throw err;
  } catch (err) {
    clearTimeout(timeoutId);
    if (isApiError(err)) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw { status: 0, message: 'Request timeout.' } satisfies ApiError;
    }
    throw { status: 0, message: 'Network error.' } satisfies ApiError;
  }
}

