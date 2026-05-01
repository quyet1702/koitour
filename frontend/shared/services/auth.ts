import { apiRequest } from '../http';
import { getCookie } from '../cookies';

export type AuthUser = any;

export type RegisterPayload = {
  email?: string;
  phone?: string;
  password: string;
  password_confirmation: string;
};

export type LoginEmailPayload = {
  email: string;
  password: string;
};

export type LoginPayload = {
  email?: string;
  phone?: string;
  password: string;
};

export type TokenPayload = LoginPayload & {
  device_name?: string;
};

export type RegisterResponse = { data: { user: AuthUser } };
export type LoginResponse = { data: { user: AuthUser } };
export type TokenResponse = { data: { token: string; token_type: string; user: AuthUser } };

function csrfHeaders(): Record<string, string> {
  const xsrf = getCookie('XSRF-TOKEN');
  if (!xsrf) return {};
  return { 'X-XSRF-TOKEN': xsrf };
}

export type ForgotPasswordPayload = {
  email: string;
  captcha_token: string;
};

export type ForgotPasswordResponse = { message?: string };

export type ResetPasswordPayload = {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
};

export type ResetPasswordResponse = { message?: string };

export function register(payload: RegisterPayload): Promise<RegisterResponse> {
  return apiRequest('/api/v1/auth/register', { method: 'POST', body: payload, auth: false });
}

export function loginEmail(payload: LoginEmailPayload): Promise<LoginResponse> {
  return apiRequest('/api/v1/auth/login-email', { method: 'POST', body: payload, auth: false, headers: csrfHeaders() });
}

export function login(payload: LoginPayload): Promise<LoginResponse> {
  return apiRequest('/api/v1/auth/login', { method: 'POST', body: payload, auth: false, headers: csrfHeaders() });
}

export function createToken(payload: TokenPayload): Promise<TokenResponse> {
  return apiRequest('/api/v1/auth/token', { method: 'POST', body: payload, auth: false });
}

export function requestPasswordReset(payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> {
  return apiRequest('/api/v1/auth/forgot-password', { method: 'POST', body: payload, auth: false, headers: csrfHeaders() });
}

export function resetPassword(payload: ResetPasswordPayload): Promise<ResetPasswordResponse> {
  return apiRequest('/api/v1/auth/reset-password', { method: 'POST', body: payload, auth: false, headers: csrfHeaders() });
}
