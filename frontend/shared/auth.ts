const TOKEN_STORAGE_KEY = 'koitour.auth.token';

type StorageKind = 'local' | 'session';

function getStorage(kind: StorageKind): Storage | null {
  if (typeof window === 'undefined') return null;
  return kind === 'local' ? window.localStorage : window.sessionStorage;
}

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;

  const local = window.localStorage.getItem(TOKEN_STORAGE_KEY);
  if (local) return local;

  const session = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  if (session) return session;

  return null;
}

export function setAuthToken(token: string, kind: StorageKind): void {
  const storage = getStorage(kind);
  if (!storage) return;

  storage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearAuthToken(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function isAuthenticated(): boolean {
  return Boolean(getAuthToken());
}

