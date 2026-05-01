// shared/auth.ts
var TOKEN_STORAGE_KEY = "koitour.auth.token";
function getStorage(kind) {
  if (typeof window === "undefined")
    return null;
  return kind === "local" ? window.localStorage : window.sessionStorage;
}
function getAuthToken() {
  if (typeof window === "undefined")
    return null;
  const local = window.localStorage.getItem(TOKEN_STORAGE_KEY);
  if (local)
    return local;
  const session = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  if (session)
    return session;
  return null;
}
function setAuthToken(token, kind) {
  const storage = getStorage(kind);
  if (!storage)
    return;
  storage.setItem(TOKEN_STORAGE_KEY, token);
}
function clearAuthToken() {
  if (typeof window === "undefined")
    return;
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}
function isAuthenticated() {
  return Boolean(getAuthToken());
}

// shared/http.ts
function isApiError(value) {
  if (!value || typeof value !== "object")
    return false;
  const v = value;
  return typeof v.status === "number" && typeof v.message === "string";
}
function getFrontendOrigin() {
  if (typeof window !== "undefined")
    return "";
  return process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";
}
async function apiRequest(path, options = {}) {
  const origin = getFrontendOrigin();
  const url = `${origin}${path}`;
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? (typeof window === "undefined" ? 5e3 : 8e3);
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  const headers = new Headers(options.headers);
  if (!headers.has("Accept"))
    headers.set("Accept", "application/json");
  const token = options.auth === false ? null : getAuthToken();
  if (token && !headers.has("Authorization"))
    headers.set("Authorization", `Bearer ${token}`);
  let body = void 0;
  if (options.body !== void 0) {
    if (!headers.has("Content-Type"))
      headers.set("Content-Type", "application/json");
    body = JSON.stringify(options.body);
  }
  try {
    const res = await fetch(url, {
      ...options,
      headers,
      body,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (res.ok) {
      if (res.status === 204)
        return void 0;
      return await res.json();
    }
    let message = `${res.status} ${res.statusText}`;
    let errors = void 0;
    try {
      const json = await res.json();
      if (typeof json?.message === "string")
        message = json.message;
      if (json?.errors && typeof json.errors === "object")
        errors = json.errors;
    } catch {
    }
    const err = { status: res.status, message, errors };
    throw err;
  } catch (err) {
    clearTimeout(timeoutId);
    if (isApiError(err))
      throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      throw { status: 0, message: "Request timeout." };
    }
    throw { status: 0, message: "Network error." };
  }
}

export {
  setAuthToken,
  clearAuthToken,
  isAuthenticated,
  apiRequest
};
//# sourceMappingURL=chunk-OJS5DHN5.js.map
