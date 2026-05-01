import React, { useMemo, useState } from 'react';
import { ApiError } from '../../shared/http';
import { register } from '../../shared/services/auth';

interface Props {
  initialData?: unknown;
}

type FieldErrors = Partial<Record<'fullName' | 'email' | 'phone' | 'password' | 'confirmPassword' | 'terms', string>>;

export const RegisterPage: React.FC<Props> & { pageTitle?: string } = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const normalizedEmail = useMemo(() => email.trim().toLowerCase(), [email]);
  const normalizedPhone = useMemo(() => phone.trim(), [phone]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!fullName.trim()) next.fullName = 'Vui lòng nhập họ tên đầy đủ.';

    const hasEmail = normalizedEmail.length > 0;
    const hasPhone = normalizedPhone.length > 0;
    if (!hasEmail && !hasPhone) {
      next.email = 'Vui lòng nhập email hoặc số điện thoại.';
      next.phone = 'Vui lòng nhập email hoặc số điện thoại.';
    }

    if (hasEmail) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
      if (!ok) next.email = 'Vui lòng nhập email hợp lệ.';
    }

    if (hasPhone) {
      const ok = /^(\+?84|0)\d{9,10}$/.test(normalizedPhone.replace(/\s+/g, ''));
      if (!ok) next.phone = 'Vui lòng nhập số điện thoại hợp lệ.';
    }

    if (!password) {
      next.password = 'Vui lòng nhập mật khẩu.';
    } else if (password.length < 8) {
      next.password = 'Mật khẩu tối thiểu 8 ký tự.';
    }

    if (!confirmPassword) {
      next.confirmPassword = 'Vui lòng xác nhận mật khẩu.';
    } else if (confirmPassword !== password) {
      next.confirmPassword = 'Mật khẩu xác nhận chưa khớp.';
    }

    if (!terms) next.terms = 'Bạn cần đồng ý điều khoản để tiếp tục.';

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
      await register({
        email: normalizedEmail || undefined,
        phone: normalizedPhone || undefined,
        password,
        password_confirmation: confirmPassword,
      });

      setSuccess('Tạo tài khoản thành công. Đang chuyển sang trang đăng nhập...');
      setTimeout(() => {
        window.location.assign('/login');
      }, 700);
    } catch (err) {
      const apiErr = err as ApiError;
      const next: FieldErrors = {};

      if (apiErr?.errors?.email?.[0]) next.email = apiErr.errors.email[0];
      if (apiErr?.errors?.phone?.[0]) next.phone = apiErr.errors.phone[0];
      if (apiErr?.errors?.password?.[0]) next.password = apiErr.errors.password[0];

      setErrors(next);
      setFormError(apiErr?.message || 'Không thể đăng ký, vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="register__viewport">
      <div className="container-fluid register__container">
        <div className="register__panel" role="region" aria-label="Đăng ký">
          <header className="register__header">
            <div className="register__brand" aria-hidden="true">
              <div className="register__k">K</div>
            </div>
            <h1 className="register__title">ĐĂNG KÝ</h1>
            <p className="register__subtitle">Tạo tài khoản để bắt đầu hành trình cùng KoiTour</p>
          </header>

          <form id="register-form" className="register__form needs-validation" noValidate onSubmit={handleSubmit}>
            {formError && (
              <div className="alert alert-danger register__alert" role="alert" aria-live="polite">
                {formError}
              </div>
            )}
            {success && (
              <div className="alert alert-success register__alert register__alert--success" role="status" aria-live="polite">
                {success}
              </div>
            )}

            <div className="register__field">
              <label className="visually-hidden" htmlFor="fullName">Họ tên đầy đủ</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                className={`form-control register__input${errors.fullName ? ' is-invalid' : ''}`}
                placeholder="Họ tên đầy đủ"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={isSubmitting}
              />
              <div className="invalid-feedback">{errors.fullName || 'Vui lòng nhập họ tên đầy đủ.'}</div>
            </div>

            <div className="register__field">
              <label className="visually-hidden" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className={`form-control register__input${errors.email ? ' is-invalid' : ''}`}
                placeholder="Email (tùy chọn)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />
              <div className="invalid-feedback">{errors.email || 'Vui lòng nhập email hợp lệ.'}</div>
            </div>

            <div className="register__field">
              <label className="visually-hidden" htmlFor="phone">Số điện thoại</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className={`form-control register__input${errors.phone ? ' is-invalid' : ''}`}
                placeholder="Số điện thoại (tùy chọn)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isSubmitting}
              />
              <div className="invalid-feedback">{errors.phone || 'Vui lòng nhập số điện thoại hợp lệ.'}</div>
            </div>

            <div className="register__field">
              <label className="visually-hidden" htmlFor="password">Mật khẩu</label>
              <div className="register__control">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  className={`form-control register__input register__input--password${errors.password ? ' is-invalid' : ''}`}
                  placeholder="Mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting}
                />
                <button
                  className="btn register__toggle"
                  type="button"
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((v) => !v)}
                  disabled={isSubmitting}
                >
                  <span className="register__toggleText">
                    {showPassword ? 'Ẩn' : 'Hiện'}
                  </span>
                </button>
                <div className="invalid-feedback">
                  {errors.password || 'Mật khẩu tối thiểu 8 ký tự.'}
                </div>
              </div>
            </div>

            <div className="register__field">
              <label className="visually-hidden" htmlFor="confirmPassword">Xác nhận mật khẩu</label>
              <div className="register__control">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  className={`form-control register__input register__input--password${errors.confirmPassword ? ' is-invalid' : ''}`}
                  placeholder="Xác nhận mật khẩu"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isSubmitting}
                />
                <button
                  className="btn register__toggle"
                  type="button"
                  aria-label={showConfirmPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  aria-pressed={showConfirmPassword}
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  disabled={isSubmitting}
                >
                  <span className="register__toggleText">
                    {showConfirmPassword ? 'Ẩn' : 'Hiện'}
                  </span>
                </button>
                <div className="invalid-feedback">{errors.confirmPassword || 'Mật khẩu xác nhận chưa khớp.'}</div>
              </div>
            </div>

            <div className="form-check register__terms">
              <input
                className={`form-check-input register__check m-0${errors.terms ? ' is-invalid' : ''}`}
                type="checkbox"
                value="1"
                id="terms"
                name="terms"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                disabled={isSubmitting}
              />
              <label className="form-check-label register__checkLabel" htmlFor="terms">
                Tôi đồng ý với <a className="register__termsLink" href="#">điều khoản</a>
              </label>
              <div className="invalid-feedback">{errors.terms || 'Bạn cần đồng ý điều khoản để tiếp tục.'}</div>
            </div>

            <button type="submit" className="btn register__submit" data-submit="" disabled={isSubmitting}>
              <span className="register__submitText" data-submit-text="">
                {isSubmitting ? 'Đang xử lý...' : 'Tạo tài khoản'}
              </span>
              <span
                className={`spinner-border spinner-border-sm register__spinner${isSubmitting ? '' : ' d-none'}`}
                aria-hidden={true}
              />
            </button>

            <p className="register__footer">
              Đã có tài khoản?
              <a className="register__footerLink" href="/login" data-transition-link="">Đăng nhập</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
RegisterPage.pageTitle = 'Đăng ký';
