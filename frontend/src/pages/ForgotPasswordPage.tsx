import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Input } from 'src/components/ui/Input';
import { Button } from 'src/components/ui/Button';
import { ApiError } from '../../shared/http';
import { requestPasswordReset } from '../../shared/services/auth';

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

interface Props {
  initialData?: unknown;
}

type FieldErrors = Partial<Record<'email' | 'captcha', string>>;

type InitialDataShape = {
  turnstileSiteKey?: string;
};

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value));
}

function extractTurnstileSiteKey(initialData: unknown): string | null {
  if (!initialData || typeof initialData !== 'object') return null;
  const v = initialData as InitialDataShape;
  if (!v.turnstileSiteKey || typeof v.turnstileSiteKey !== 'string') return null;
  const trimmed = v.turnstileSiteKey.trim();
  return trimmed ? trimmed : null;
}

const DEFAULT_SUCCESS_MESSAGE =
  'Nếu email tồn tại trong hệ thống, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu. Vui lòng kiểm tra hộp thư đến (và thư mục spam).';

export const ForgotPasswordPage: React.FC<Props> & { pageTitle?: string } = ({ initialData }) => {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const captchaContainerRef = useRef<HTMLDivElement | null>(null);
  const captchaWidgetIdRef = useRef<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaLoadError, setCaptchaLoadError] = useState<string | null>(null);

  const normalizedEmail = useMemo(() => normalizeEmail(email), [email]);
  const siteKey = useMemo(() => extractTurnstileSiteKey(initialData), [initialData]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (siteKey) return;
    setCaptchaToken('');
    setCaptchaLoadError('Captcha chưa được cấu hình. Vui lòng liên hệ quản trị viên hoặc thử lại sau.');
  }, [siteKey]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!siteKey) return;
    if (!captchaContainerRef.current) return;

    setCaptchaLoadError(null);

    let cancelled = false;
    let attempts = 0;

    const renderWidget = () => {
      if (cancelled) return;
      attempts += 1;

      if (!captchaContainerRef.current) return;

      const api = window.turnstile;
      if (!api || typeof api.render !== 'function') {
        if (attempts >= 80) {
          setCaptchaLoadError('Không thể tải captcha. Vui lòng thử tải lại trang.');
          return;
        }
        setTimeout(renderWidget, 100);
        return;
      }

      if (captchaWidgetIdRef.current) {
        try {
          api.remove(captchaWidgetIdRef.current);
        } catch {
          //
        }
      }

      const id = api.render(captchaContainerRef.current, {
        sitekey: siteKey,
        size: 'flexible',
        callback: (token: unknown) => {
          if (cancelled) return;
          setCaptchaToken(typeof token === 'string' ? token : '');
          setErrors((prev) => ({ ...prev, captcha: undefined }));
        },
        'expired-callback': () => {
          if (cancelled) return;
          setCaptchaToken('');
        },
        'error-callback': () => {
          if (cancelled) return;
          setCaptchaToken('');
          setCaptchaLoadError('Captcha gặp lỗi. Vui lòng thử lại.');
        },
      });

      captchaWidgetIdRef.current = id;
    };

    renderWidget();

    return () => {
      cancelled = true;
      const api = window.turnstile;
      const widgetId = captchaWidgetIdRef.current;
      captchaWidgetIdRef.current = null;
      if (api && widgetId && typeof api.remove === 'function') {
        try {
          api.remove(widgetId);
        } catch {
          //
        }
      }
    };
  }, [siteKey]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!normalizedEmail) next.email = 'Vui lòng nhập email.';
    if (normalizedEmail && !isValidEmail(normalizedEmail)) next.email = 'Vui lòng nhập email hợp lệ.';

    if (!siteKey) next.captcha = 'Captcha chưa được cấu hình.';
    if (siteKey && !captchaToken) next.captcha = 'Vui lòng xác nhận captcha.';

    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormError(null);
    setSuccess(null);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const res = await requestPasswordReset({ email: normalizedEmail, captcha_token: captchaToken });
      setSuccess((res?.message && String(res.message).trim()) || DEFAULT_SUCCESS_MESSAGE);

      const api = typeof window !== 'undefined' ? window.turnstile : undefined;
      if (api && typeof api.reset === 'function') {
        try {
          api.reset(captchaWidgetIdRef.current ?? undefined);
        } catch {
          //
        }
      }
      setCaptchaToken('');
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr?.status === 422) {
        setFormError('Không thể xác minh captcha. Vui lòng thử lại.');
        setCaptchaToken('');
      } else if (apiErr?.status === 429) {
        setFormError('Bạn thao tác quá nhanh. Vui lòng thử lại sau.');
        setCaptchaToken('');
      } else {
        setFormError(apiErr?.message || 'Không thể gửi yêu cầu, vui lòng thử lại.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="login__viewport">
      <div className="container-fluid login__container">
        <div className="login__panel" role="region" aria-label="Quên mật khẩu">
          <header className="login__header">
            <div className="login__brand" aria-hidden={true}>
              <div className="login__k">K</div>
            </div>
            <h1 className="login__title">QUÊN MẬT KHẨU</h1>
            <p className="login__subtitle">Nhập email để nhận liên kết đặt lại mật khẩu</p>
          </header>

          <form id="login-form" className="login__form needs-validation" method="post" noValidate onSubmit={handleSubmit}>
            {formError && (
              <div className="alert alert-danger login__alert" role="alert" aria-live="polite">
                {formError}
              </div>
            )}
            {success && (
              <div className="alert alert-success login__alert" role="status" aria-live="polite">
                {success}
              </div>
            )}

            <div className="login__field">
              <label className="visually-hidden" htmlFor="email">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className={`form-control login__input${errors.email ? ' is-invalid' : ''}`}
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />
              <div className="invalid-feedback">{errors.email || 'Vui lòng nhập email hợp lệ.'}</div>
            </div>

            <div className="login__field">
              <div aria-live="polite" aria-atomic="true">
                {captchaLoadError && (
                  <div className="alert alert-warning login__alert" role="status">
                    {captchaLoadError}
                  </div>
                )}
              </div>

              <div className={`login__captcha${errors.captcha ? ' is-invalid' : ''}`} ref={captchaContainerRef} />
              <div className="invalid-feedback d-block">{errors.captcha || ''}</div>
            </div>

            <Button type="submit" className="btn login__submit" data-submit="" disabled={isSubmitting}>
              <span className="login__submitText" data-submit-text="">
                {isSubmitting ? 'Đang gửi...' : 'Gửi liên kết đặt lại mật khẩu'}
              </span>
              <span className={`spinner-border spinner-border-sm login__spinner${isSubmitting ? '' : ' d-none'}`} aria-hidden={true} />
            </Button>

            <p className="login__footer">
              Đã nhớ mật khẩu?{' '}
              <a className="login__footerLink" href="/login" data-transition-link="">
                Đăng nhập
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

ForgotPasswordPage.pageTitle = 'Quên mật khẩu';
