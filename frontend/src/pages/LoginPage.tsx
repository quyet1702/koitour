import React, { useEffect, useMemo, useState } from 'react';
import { Input } from 'src/components/ui/Input';
import { Button } from 'src/components/ui/Button';
import { ApiError } from '../../shared/http';
import { clearAuthToken, isAuthenticated, setAuthToken } from '../../shared/auth';
import { createToken, login, loginEmail } from '../../shared/services/auth';
import { apiRequest } from '../../shared/http';

interface Props {
  initialData?: unknown;
}

type FieldErrors = Partial<Record<'identifier' | 'password', string>>;

export const LoginPage: React.FC<Props> & { pageTitle?: string } = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);

  const normalizedIdentifier = useMemo(() => identifier.trim(), [identifier]);
  const isEmail = useMemo(() => normalizedIdentifier.includes('@'), [normalizedIdentifier]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = window.location.hash.startsWith('#') ? window.location.hash.slice(1) : window.location.hash;
    if (!raw) return;

    const params = new URLSearchParams(raw);
    const token = params.get('token');
    if (!token) return;

    const redirect = params.get('redirect') || '/dashboard';
    setAuthToken(token, remember ? 'local' : 'session');
    window.history.replaceState({}, '', '/login');
    window.location.assign(redirect);
  }, [remember]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!isAuthenticated()) return;

    let cancelled = false;
    setIsCheckingAuth(true);
    setFormError(null);

    apiRequest('/api/v1/auth/me', { method: 'GET' })
      .then(() => {
        if (cancelled) return;
        window.location.assign('/dashboard');
      })
      .catch((err) => {
        if (cancelled) return;
        const apiErr = err as ApiError;
        if (apiErr?.status === 401) clearAuthToken();
      })
      .finally(() => {
        if (cancelled) return;
        setIsCheckingAuth(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!normalizedIdentifier) next.identifier = 'Vui lòng nhập email hoặc số điện thoại.';
    if (!password) next.password = 'Vui lòng nhập mật khẩu.';

    if (normalizedIdentifier && isEmail) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedIdentifier.toLowerCase());
      if (!ok) next.identifier = 'Vui lòng nhập email hợp lệ.';
    }

    if (normalizedIdentifier && !isEmail) {
      const ok = /^(\+?84|0)\d{9,10}$/.test(normalizedIdentifier.replace(/\s+/g, ''));
      if (!ok) next.identifier = 'Vui lòng nhập số điện thoại hợp lệ.';
    }

    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isCheckingAuth) return;

    setFormError(null);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await apiRequest('/sanctum/csrf-cookie', { method: 'GET', auth: false });

      if (isEmail) {
        await loginEmail({ email: normalizedIdentifier.toLowerCase(), password });
      } else {
        await login({ phone: normalizedIdentifier.replace(/\s+/g, ''), password });
      }

      const deviceName =
        typeof navigator !== 'undefined' && navigator.userAgent
          ? navigator.userAgent.slice(0, 255)
          : 'web';

      const tokenRes = await createToken({
        ...(isEmail
          ? { email: normalizedIdentifier.toLowerCase() }
          : { phone: normalizedIdentifier.replace(/\s+/g, '') }),
        password,
        device_name: deviceName,
      });

      setAuthToken(tokenRes.data.token, remember ? 'local' : 'session');
      window.location.assign('/dashboard');
    } catch (err) {
      const apiErr = err as ApiError;
      setFormError(apiErr?.message || 'Không thể đăng nhập, vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    const redirect = encodeURIComponent('/dashboard');
    window.location.assign(`/oauth/google?redirect=${redirect}`);
  };

  return (
    <section className="login__viewport">
      <div className="container-fluid login__container">
        <div className="login__panel" role="region" aria-label="Đăng nhập">
          <header className="login__header">
            <div className="login__brand" aria-hidden={true}>
              <div className="login__k">K</div>
            </div>
            <h1 className="login__title">ĐĂNG NHẬP</h1>
          </header>

          <form id="login-form" className="login__form needs-validation" method="post" noValidate onSubmit={handleSubmit}>
            {formError && (
              <div className="alert alert-danger login__alert" role="alert" aria-live="polite">
                {formError}
              </div>
            )}

            <div className="login__field">
              <label className="visually-hidden" htmlFor="identifier">
                Email hoặc số điện thoại
              </label>
              <Input
                id="identifier"
                name="identifier"
                type="text"
                inputMode="email"
                autoComplete="username"
                className={`form-control login__input${errors.identifier ? ' is-invalid' : ''}`}
                placeholder="Email hoặc số điện thoại"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                disabled={isSubmitting || isCheckingAuth}
              />
              <div className="invalid-feedback">{errors.identifier || 'Vui lòng nhập email hoặc số điện thoại.'}</div>
            </div>

            <div className="login__field">
              <label className="visually-hidden" htmlFor="password">
                Mật khẩu
              </label>
              <div className="login__control">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className={`form-control login__input login__input--password${errors.password ? ' is-invalid' : ''}`}
                  placeholder="Mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting || isCheckingAuth}
                />
                <Button
                  className="btn login__toggle"
                  type="button"
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((v) => !v)}
                  disabled={isSubmitting || isCheckingAuth}
                >
                  <span className="login__toggleText">
                    {showPassword ? 'Ẩn' : 'Hiện'}
                  </span>
                </Button>
                <div className="invalid-feedback">{errors.password || 'Vui lòng nhập mật khẩu.'}</div>
              </div>
            </div>

            <div className="login__metaRow">
              <div className="form-check login__remember">
                <input
                  className="form-check-input login__check"
                  type="checkbox"
                  value="1"
                  id="remember"
                  name="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  disabled={isSubmitting || isCheckingAuth}
                />
                <label className="form-check-label login__checkLabel" htmlFor="remember">
                  Nhớ mật khẩu
                </label>
              </div>
              <a
                className="login__forgot"
                href="/forgot-password"
                data-transition-link=""
                aria-label="Quên mật khẩu"
              >
                Quên mật khẩu?
              </a>
            </div>

            <div className="login__divider" role="separator" aria-label="Hoặc">
              <span className="login__dividerLine" aria-hidden={true} />
              <span className="login__dividerText">Hoặc</span>
              <span className="login__dividerLine" aria-hidden={true} />
            </div>

            <div className="login__social" role="group" aria-label="Đăng nhập bằng tài khoản khác">
              <Button
                type="button"
                className="login__socialBtn"
                aria-label="Đăng nhập với Google"
                onClick={handleGoogleLogin}
                disabled={isSubmitting || isCheckingAuth}
              >
                <picture>
                  <source type="image/webp" srcSet="/public/assets/images/icon-google.webp" />
                  <img
                    src="/public/assets/images/icon-google.png"
                    width="31"
                    height="31"
                    loading="lazy"
                    alt=""
                  />
                </picture>
              </Button>
              <Button
                type="button"
                className="login__socialBtn"
                aria-label="Đăng nhập với Apple"
                disabled={isSubmitting || isCheckingAuth}
              >
                <picture>
                  <source type="image/webp" srcSet="/public/assets/images/icon-apple.webp" />
                  <img
                    src="/public/assets/images/icon-apple.png"
                    width="29"
                    height="35"
                    loading="lazy"
                    alt=""
                  />
                </picture>
              </Button>
            </div>

            <Button type="submit" className="btn login__submit" data-submit="" disabled={isSubmitting || isCheckingAuth}>
              <span className="login__submitText" data-submit-text="">
                {isSubmitting ? 'Đang đăng nhập...' : isCheckingAuth ? 'Đang kiểm tra đăng nhập...' : 'Đăng nhập'}
              </span>
              <span
                className={`spinner-border spinner-border-sm login__spinner${isSubmitting || isCheckingAuth ? '' : ' d-none'}`}
                aria-hidden={true}
              />
            </Button>

            <p className="login__footer">
              Chưa có tài khoản Focus? {' '}
              <a
                className="login__footerLink"
                href="/register"
                data-transition-link=""
                data-transition-nav-early-ms="500"
              >
                Đăng ký ngay
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
LoginPage.pageTitle = 'Đăng nhập';
