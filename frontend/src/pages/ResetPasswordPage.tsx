import React, { useEffect, useMemo, useState } from 'react';
import { Input } from 'src/components/ui/Input';
import { Button } from 'src/components/ui/Button';
import { ApiError } from '../../shared/http';
import { resetPassword } from '../../shared/services/auth';
import { isValidEmail, normalizeEmail } from './ForgotPasswordPage';

interface Props {
  initialData?: unknown;
}

type FieldErrors = Partial<Record<'email' | 'token' | 'password' | 'confirmPassword', string>>;

export function isValidPassword(value: string): boolean {
  return value.length >= 8;
}

export const ResetPasswordPage: React.FC<Props> & { pageTitle?: string } = () => {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const e = params.get('email') || '';
    const t = params.get('token') || '';
    setEmail(e);
    setToken(t);
  }, []);

  const normalizedEmail = useMemo(() => normalizeEmail(email), [email]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!normalizedEmail) next.email = 'Thiếu email.';
    if (normalizedEmail && !isValidEmail(normalizedEmail)) next.email = 'Email không hợp lệ.';

    if (!token.trim()) next.token = 'Thiếu mã đặt lại mật khẩu.';

    if (!password) next.password = 'Vui lòng nhập mật khẩu mới.';
    if (password && !isValidPassword(password)) next.password = 'Mật khẩu tối thiểu 8 ký tự.';

    if (!confirmPassword) next.confirmPassword = 'Vui lòng xác nhận mật khẩu.';
    if (confirmPassword && confirmPassword !== password) next.confirmPassword = 'Mật khẩu xác nhận chưa khớp.';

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
      const res = await resetPassword({
        email: normalizedEmail,
        token: token.trim(),
        password,
        password_confirmation: confirmPassword,
      });

      setSuccess((res?.message && String(res.message).trim()) || 'Đặt lại mật khẩu thành công. Đang chuyển về trang đăng nhập...');
      setTimeout(() => {
        window.location.assign('/login');
      }, 700);
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr?.status === 422) {
        setFormError('Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.');
      } else if (apiErr?.status === 429) {
        setFormError('Bạn thao tác quá nhanh. Vui lòng thử lại sau.');
      } else {
        setFormError(apiErr?.message || 'Không thể đặt lại mật khẩu, vui lòng thử lại.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="login__viewport">
      <div className="container-fluid login__container">
        <div className="login__panel" role="region" aria-label="Đặt lại mật khẩu">
          <header className="login__header">
            <div className="login__brand" aria-hidden={true}>
              <div className="login__k">K</div>
            </div>
            <h1 className="login__title">ĐẶT LẠI MẬT KHẨU</h1>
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
              <label className="visually-hidden" htmlFor="token">
                Mã đặt lại mật khẩu
              </label>
              <Input
                id="token"
                name="token"
                type="text"
                autoComplete="one-time-code"
                className={`form-control login__input${errors.token ? ' is-invalid' : ''}`}
                placeholder="Mã đặt lại mật khẩu"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                disabled={isSubmitting}
              />
              <div className="invalid-feedback">{errors.token || ''}</div>
            </div>

            <div className="login__field">
              <label className="visually-hidden" htmlFor="password">
                Mật khẩu mới
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                className={`form-control login__input${errors.password ? ' is-invalid' : ''}`}
                placeholder="Mật khẩu mới"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting}
              />
              <div className="invalid-feedback">{errors.password || 'Mật khẩu tối thiểu 8 ký tự.'}</div>
            </div>

            <div className="login__field">
              <label className="visually-hidden" htmlFor="confirmPassword">
                Xác nhận mật khẩu
              </label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                className={`form-control login__input${errors.confirmPassword ? ' is-invalid' : ''}`}
                placeholder="Xác nhận mật khẩu"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isSubmitting}
              />
              <div className="invalid-feedback">{errors.confirmPassword || 'Mật khẩu xác nhận chưa khớp.'}</div>
            </div>

            <Button type="submit" className="btn login__submit" data-submit="" disabled={isSubmitting}>
              <span className="login__submitText" data-submit-text="">
                {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
              </span>
              <span className={`spinner-border spinner-border-sm login__spinner${isSubmitting ? '' : ' d-none'}`} aria-hidden={true} />
            </Button>

            <p className="login__footer">
              <a className="login__footerLink" href="/login" data-transition-link="">
                Quay lại đăng nhập
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

ResetPasswordPage.pageTitle = 'Đặt lại mật khẩu';

