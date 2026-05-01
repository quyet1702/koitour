import {
  apiRequest
} from "./chunk-OJS5DHN5.js";

// shared/cookies.ts
function getCookie(name) {
  if (typeof document === "undefined")
    return null;
  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const raw of cookies) {
    const [k, ...rest] = raw.trim().split("=");
    if (k === name) {
      const value = rest.join("=");
      return decodeURIComponent(value);
    }
  }
  return null;
}

// shared/services/auth.ts
function csrfHeaders() {
  const xsrf = getCookie("XSRF-TOKEN");
  if (!xsrf)
    return {};
  return { "X-XSRF-TOKEN": xsrf };
}
function register(payload) {
  return apiRequest("/api/v1/auth/register", { method: "POST", body: payload, auth: false });
}
function loginEmail(payload) {
  return apiRequest("/api/v1/auth/login-email", { method: "POST", body: payload, auth: false, headers: csrfHeaders() });
}
function login(payload) {
  return apiRequest("/api/v1/auth/login", { method: "POST", body: payload, auth: false, headers: csrfHeaders() });
}
function createToken(payload) {
  return apiRequest("/api/v1/auth/token", { method: "POST", body: payload, auth: false });
}

export {
  register,
  loginEmail,
  login,
  createToken
};
//# sourceMappingURL=chunk-NJXHFM2X.js.map
